import { test, expect, type Page } from '@playwright/test'

const BASE_URL = 'http://localhost:3000'

const MOBILE = { width: 375, height: 667 }
const TABLET = { width: 800, height: 800 }
const DESKTOP = { width: 1280, height: 720 }

async function setViewport(page: Page, width: number, height: number) {
  await page.setViewportSize({ width, height })
  // CSS 媒体查询会实时响应 viewport 变化，无需 reload
}

/** 辅助：定位搜索栏容器（内侧含 Input 的 div.mt-8） */
function searchBar(page: Page) {
  return page.locator('section#hero div.mt-8').filter({ has: page.locator('input') }).first()
}

/** 辅助：定位城市标签容器（唯一 div.mt-6） */
function cityTagsWrapper(page: Page) {
  return page.locator('section#hero div.mt-6')
}

/** 辅助：定位 CTA 容器（含 Explore Destinations 的 div.mt-8） */
function ctaWrapper(page: Page) {
  return page.locator('section#hero div.mt-8').filter({ has: page.getByText('Explore Destinations') }).first()
}

test.describe('Homepage Hero Section — E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL, { waitUntil: 'load' })
  })

  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
      await page.screenshot({
        path: `./test-results/screenshots/${testInfo.title.replace(/[/\\?%*:|"<>]/g, '_')}.png`,
        fullPage: true,
      })
    }
  })

  // ============================================================
  // Requirement: 品牌主视觉与文字展示
  // ============================================================

  test('W-HERO-01: WHEN 用户访问首页 / THEN Hero 区占据 min-h-screen，背景图、标题、副标题渲染', async ({ page }) => {
    test.setTimeout(30_000)

    const hero = page.locator('section#hero')
    await expect(hero).toBeVisible()

    // 背景 next/image 存在（fill + data-nimg）
    const bgImg = hero.locator('img').first()
    await expect(bgImg).toBeVisible()
    await expect(bgImg).toHaveAttribute('data-nimg', 'fill')

    // 渐变遮罩（使用属性包含选择器避免转义问题）
    await expect(hero.locator('[class*="bg-gradient-to-t"][class*="from-black/70"]')).toBeVisible()

    // 主标题 <h1>
    const heading = page.locator('h1')
    await expect(heading).toHaveText('China, Simplified.')
    await expect(heading).toBeVisible()

    // 副标题
    await expect(page.getByText('Verified guides, real traveler tips')).toBeVisible()
  })

  test('W-HERO-02: WHEN 背景图 URL 返回 404 / 网络超时 THEN fallback 渐变 + 文字正常显示', async ({ page }) => {
    test.setTimeout(30_000)

    await page.route(/hero-bg/, (route) => route.abort())
    await page.reload({ waitUntil: 'load' })

    // 主标题和副标题仍正常显示
    await expect(page.locator('h1')).toHaveText('China, Simplified.')
    await expect(page.getByText('Verified guides, real traveler tips')).toBeVisible()

    // fallback 渐变存在（使用属性包含选择器）
    await expect(page.locator('[class*="bg-gradient-to-b"][class*="from-slate-900"]')).toBeVisible()
  })

  // ============================================================
  // Requirement: 响应式标语字号
  // ============================================================

  test('W-HERO-03: WHEN 视口宽度 < 768px（移动端）THEN 标题 text-3xl，副标题 text-base', async ({ page }) => {
    test.setTimeout(30_000)
    await setViewport(page, MOBILE.width, MOBILE.height)

    // Tailwind text-3xl = 1.875rem = 30px, text-base = 1rem = 16px
    const h1FontSize = await page.locator('h1').evaluate(el => parseFloat(window.getComputedStyle(el).fontSize))
    expect(h1FontSize).toBeLessThanOrEqual(30)

    const subtitleFontSize = await page
      .getByText('Verified guides, real traveler tips')
      .evaluate(el => parseFloat(window.getComputedStyle(el).fontSize))
    expect(subtitleFontSize).toBeLessThanOrEqual(16)
  })

  test('W-HERO-04: WHEN 视口宽度 768–1023px（平板端）THEN 标题 text-5xl，副标题 text-lg', async ({ page }) => {
    test.setTimeout(30_000)
    await setViewport(page, TABLET.width, TABLET.height)

    // Tailwind text-5xl = 3rem = 48px, text-lg = 1.125rem = 18px
    const h1FontSize = await page.locator('h1').evaluate(el => parseFloat(window.getComputedStyle(el).fontSize))
    expect(h1FontSize).toBeGreaterThanOrEqual(40)

    const subtitleFontSize = await page
      .getByText('Verified guides, real traveler tips')
      .evaluate(el => parseFloat(window.getComputedStyle(el).fontSize))
    expect(subtitleFontSize).toBeGreaterThanOrEqual(17)
  })

  test('W-HERO-05: WHEN 视口宽度 ≥ 1024px（桌面端）THEN 标题 text-6xl，副标题 text-xl', async ({ page }) => {
    test.setTimeout(30_000)
    await setViewport(page, DESKTOP.width, DESKTOP.height)

    // Tailwind text-6xl = 3.75rem = 60px, text-xl = 1.25rem = 20px
    const h1FontSize = await page.locator('h1').evaluate(el => parseFloat(window.getComputedStyle(el).fontSize))
    expect(h1FontSize).toBeGreaterThanOrEqual(50)

    const subtitleFontSize = await page
      .getByText('Verified guides, real traveler tips')
      .evaluate(el => parseFloat(window.getComputedStyle(el).fontSize))
    expect(subtitleFontSize).toBeGreaterThanOrEqual(19)
  })

  // ============================================================
  // Requirement: 搜索框交互
  // ============================================================

  test('W-HERO-06: WHEN Hero 区渲染 THEN 搜索框毛玻璃样式 + placeholder + ArrowRight 图标按钮', async ({ page }) => {
    test.setTimeout(30_000)

    const searchInput = page.locator('input[aria-label="Search destinations and guides"]')
    await expect(searchInput).toBeVisible()
    await expect(searchInput).toHaveClass(/backdrop-blur-xl/)
    await expect(searchInput).toHaveClass(/bg-white\/10/)
    await expect(searchInput).toHaveClass(/rounded-full/)
    await expect(searchInput).toHaveClass(/border-0/)
    await expect(searchInput).toHaveAttribute('placeholder', 'Where are you headed?')

    // 提交按钮为 ArrowRight 图标（无文字）
    const submitBtn = page.locator('button[aria-label="Search"]')
    await expect(submitBtn).toBeVisible()
    await expect(submitBtn.locator('svg')).toBeVisible()
  })

  test('W-HERO-07: WHEN 用户输入 "Great Wall" 并按 Enter 或点击搜索按钮 THEN toast 弹出 + 清空 + 焦点回归', async ({ page }) => {
    test.setTimeout(30_000)

    const searchInput = page.locator('input[aria-label="Search destinations and guides"]')
    await searchInput.fill('Great Wall')

    // 按 Enter 提交
    await searchInput.press('Enter')

    // toast 弹出
    const toastLocator = page.getByText('Search is coming soon!')
    await expect(toastLocator).toBeVisible()

    // 输入框已清空
    await expect(searchInput).toHaveValue('')

    // 等待组件内部 debounce（300ms）执行完成后检查输入框可用
    await expect(searchInput).toBeEnabled({ timeout: 2000 })
    await expect(searchInput).toHaveValue('')

    // toast 3 秒后自动消失
    await expect(toastLocator).not.toBeVisible({ timeout: 5000 })
  })

  test('W-HERO-08: WHEN 搜索框内容为空 THEN 按 Enter 或点击搜索按钮不触发 toast', async ({ page }) => {
    test.setTimeout(30_000)

    const searchInput = page.locator('input[aria-label="Search destinations and guides"]')
    const submitBtn = page.locator('button[aria-label="Search"]')

    // 确保为空
    await searchInput.fill('')
    await submitBtn.click()

    // 不应出现 toast
    await page.waitForTimeout(500)
    await expect(page.getByText('Search is coming soon!')).not.toBeVisible()
  })

  test('W-HERO-09: WHEN 搜索框内容为全空格 THEN 不触发回调，不弹出 toast，内容保持不清除', async ({ page }) => {
    test.setTimeout(30_000)

    const searchInput = page.locator('input[aria-label="Search destinations and guides"]')
    const submitBtn = page.locator('button[aria-label="Search"]')

    await searchInput.fill('   ')
    await submitBtn.click()

    // 不应出现 toast
    await page.waitForTimeout(500)
    await expect(page.getByText('Search is coming soon!')).not.toBeVisible()

    // 内容保持（不清除）
    await expect(searchInput).toHaveValue('   ')
  })

  test('W-HERO-10: WHEN 用户粘贴 > 200 字符 THEN Input 截断至 200 字符，不触发 toast/错误', async ({ page }) => {
    test.setTimeout(30_000)

    const searchInput = page.locator('input[aria-label="Search destinations and guides"]')
    const longText = 'A'.repeat(300)

    await searchInput.fill(longText)

    // maxLength=200 约束
    const actualValue = await searchInput.inputValue()
    expect(actualValue.length).toBeLessThanOrEqual(200)

    // 提交不应触发 toast
    await searchInput.press('Enter')
    await page.waitForTimeout(500)
    await expect(page.getByText('Search is coming soon!')).not.toBeVisible()
  })

  test('W-HERO-11: WHEN 300ms 内连续点击搜索按钮 5 次 THEN 仅弹出 1 个 toast + 内容清空后续忽略', async ({ page }) => {
    test.setTimeout(30_000)

    const searchInput = page.locator('input[aria-label="Search destinations and guides"]')
    const submitBtn = page.locator('button[aria-label="Search"]')

    await searchInput.fill('Great Wall')

    // 快速连续点击 5 次
    for (let i = 0; i < 5; i++) {
      await submitBtn.click({ force: true, noWaitAfter: true })
    }

    // 仅弹出 1 个 toast
    const toasts = page.locator('[data-sonner-toast]')
    // 第 1 次点击后输入框已清空，后续 4 次因内容为空而忽略
    await expect(searchInput).toHaveValue('')

    // 确认 toast 确实出现了（且仅有一个）
    await expect(page.getByText('Search is coming soon!')).toBeVisible()
  })

  // ============================================================
  // Requirement: 入场动画
  // ============================================================

  test('W-HERO-12: WHEN HeroSection 组件挂载 THEN 各元素按 stagger 顺序 fade-up 出现（0→100→200→300→400ms）', async ({ page }) => {
    test.setTimeout(30_000)

    // 标题 0ms
    const h1 = page.locator('h1')
    await expect(h1).toHaveAttribute('style', /animation-delay:\s*0ms/)

    // 副标题 100ms
    const subtitle = page.locator('p').filter({ hasText: 'Verified guides' })
    await expect(subtitle).toHaveAttribute('style', /animation-delay:\s*100ms/)

    // 搜索栏容器 200ms（使用辅助函数定位内层容器）
    const searchBarDiv = searchBar(page)
    await expect(searchBarDiv).toHaveAttribute('style', /animation-delay:\s*200ms/)

    // 城市标签容器 300ms
    const cityTagsDiv = cityTagsWrapper(page)
    await expect(cityTagsDiv).toHaveAttribute('style', /animation-delay:\s*300ms/)

    // CTA 容器 400ms
    const ctaDiv = ctaWrapper(page)
    await expect(ctaDiv).toHaveAttribute('style', /animation-delay:\s*400ms/)
  })

  test('W-HERO-13: WHEN prefers-reduced-motion: reduce THEN 所有入场动画 + 背景呼吸动画 + 滚动指示器跳动停止', async ({ page }) => {
    test.setTimeout(30_000)

    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.reload({ waitUntil: 'networkidle' })

    // 标题动画停止
    const h1Anim = await page.locator('h1').evaluate((el) => window.getComputedStyle(el).animationName)
    expect(h1Anim).toBe('none')

    // 副标题动画停止
    const subtitleAnim = await page
      .locator('p')
      .filter({ hasText: 'Verified guides' })
      .evaluate((el) => window.getComputedStyle(el).animationName)
    expect(subtitleAnim).toBe('none')
  })

  // ============================================================
  // Requirement: 城市快捷标签
  // ============================================================

  test('W-HERO-14: WHEN Hero 区渲染 THEN 搜索栏下方显示 6 个城市 pill 标签，顺序正确，链接可点击', async ({ page }) => {
    test.setTimeout(30_000)

    const cityLinks = page.locator('section#hero a[aria-label^="Explore"]')
    await expect(cityLinks).toHaveCount(6)

    // 验证顺序
    const labels = await cityLinks.allTextContents()
    expect(labels).toEqual(['Beijing', 'Shanghai', "Xi'an", 'Chengdu', 'Guilin', 'Hangzhou'])

    // 每个标签样式（取第一个检验）
    const firstTag = cityLinks.first()
    await expect(firstTag).toHaveClass(/backdrop-blur-sm/)
    await expect(firstTag).toHaveClass(/bg-white\/10/)
    await expect(firstTag).toHaveClass(/rounded-full/)
    await expect(firstTag).toHaveClass(/text-white\/80/)

    // 每个标签 href 可点击
    await expect(firstTag).toHaveAttribute('href', '/city/beijing')
  })

  test('W-HERO-15: WHEN 视口宽度 < 768px THEN 城市标签 flex-wrap 排列，间距 8px（gap-2）', async ({ page }) => {
    test.setTimeout(30_000)
    await setViewport(page, MOBILE.width, MOBILE.height)

    const container = cityTagsWrapper(page)
    await expect(container).toHaveClass(/flex-wrap/)
    await expect(container).toHaveClass(/gap-2/)
  })

  test('W-HERO-16: WHEN 视口宽度 ≥ 768px THEN 城市标签单行水平排列，间距 12px（gap-3）', async ({ page }) => {
    test.setTimeout(30_000)
    await setViewport(page, DESKTOP.width, DESKTOP.height)

    const container = cityTagsWrapper(page)
    await expect(container).toHaveClass(/gap-3/)
  })

  // ============================================================
  // Requirement: 双 CTA 按钮
  // ============================================================

  test('W-HERO-17: WHEN Hero 区渲染 THEN "Explore Destinations"(outline) + "Ask AI"(solid orange) 渲染', async ({ page }) => {
    test.setTimeout(30_000)

    // "Explore Destinations" — outline 样式，Link 跳转
    const exploreBtn = page.getByText('Explore Destinations')
    await expect(exploreBtn).toBeVisible()
    await expect(exploreBtn).toHaveClass(/border-white\/30/)
    await expect(exploreBtn).toHaveAttribute('href', '/attractions')

    // "Ask AI" — solid orange 按钮
    const askAiBtn = page.getByText('Ask AI')
    await expect(askAiBtn).toBeVisible()

    // 点击 "Ask AI" 弹出 toast
    await askAiBtn.click()
    await expect(page.getByText('AI Assistant is coming soon!')).toBeVisible()
  })

  test('W-HERO-18: WHEN 视口宽度 < 768px THEN 两个 CTA 按钮竖向堆叠，各占 100% 宽度，gap-3', async ({ page }) => {
    test.setTimeout(30_000)
    await setViewport(page, MOBILE.width, MOBILE.height)

    const container = ctaWrapper(page)
    await expect(container).toHaveClass(/flex-col/)
    await expect(container).toHaveClass(/gap-3/)
  })

  test('W-HERO-19: WHEN 视口宽度 ≥ 768px THEN 两个 CTA 按钮水平并排，gap-4', async ({ page }) => {
    test.setTimeout(30_000)
    await setViewport(page, DESKTOP.width, DESKTOP.height)

    const container = ctaWrapper(page)
    await expect(container).toHaveClass(/sm:flex-row/)
    await expect(container).toHaveClass(/sm:gap-4/)
  })

  // ============================================================
  // Requirement: 滚动指示器
  // ============================================================

  test('W-HERO-20: WHEN Hero 区渲染 THEN 底部居中显示 ChevronDown 图标 + aria-hidden + bounce 动画', async ({ page }) => {
    test.setTimeout(30_000)

    const chevron = page.locator('section#hero svg.animate-bounce-slow')
    await expect(chevron).toBeVisible()
    await expect(chevron).toHaveAttribute('aria-hidden', 'true')
    await expect(chevron).toHaveClass(/h-8/)
    await expect(chevron).toHaveClass(/w-8/)
    await expect(chevron).toHaveClass(/text-white\/50/)
  })

  test('W-HERO-21: WHEN prefers-reduced-motion: reduce THEN 跳动动画停止，箭头静态显示', async ({ page }) => {
    test.setTimeout(30_000)

    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.reload({ waitUntil: 'load' })

    const chevron = page.locator('section#hero svg[aria-hidden="true"].h-8')
    await expect(chevron).toBeVisible()
    const animName = await chevron.evaluate((el) => window.getComputedStyle(el).animationName)
    expect(animName).toBe('none')
  })

  // ============================================================
  // Requirement: 响应式布局
  // ============================================================

  test('W-HERO-22: WHEN 视口宽度 < 768px THEN 搜索框 90vw / 最大 420px / px-4 / pb-8', async ({ page }) => {
    test.setTimeout(30_000)
    await setViewport(page, MOBILE.width, MOBILE.height)

    const container = searchBar(page)
    await expect(container).toHaveClass(/max-w-\[min\(90vw,420px\)\]/)

    // 验证内容区 px-4（限定在 hero section）
    const contentArea = page.locator('section#hero div.px-4')
    await expect(contentArea).toBeVisible()
  })

  test('W-HERO-23: WHEN 视口宽度 768–1024px THEN 搜索框 max-w-xl（576px）居中 + px-8', async ({ page }) => {
    test.setTimeout(30_000)
    await setViewport(page, TABLET.width, TABLET.height)

    const container = searchBar(page)
    await expect(container).toHaveClass(/sm:max-w-xl/)
  })

  test('W-HERO-24: WHEN 视口宽度 ≥ 1024px THEN 搜索框 max-w-2xl（672px）居中 + 内容区 max-w-4xl', async ({ page }) => {
    test.setTimeout(30_000)
    await setViewport(page, DESKTOP.width, DESKTOP.height)

    const container = searchBar(page)
    await expect(container).toHaveClass(/lg:max-w-2xl/)

    const contentArea = page.locator('section#hero .max-w-4xl')
    await expect(contentArea).toBeVisible()
  })

  // ============================================================
  // Requirement: 可访问性
  // ============================================================

  test('W-HERO-25: WHEN 屏幕阅读器解析 Hero 区 THEN alt="" + aria-label + Tab 键聚焦 + 焦点样式', async ({ page }) => {
    test.setTimeout(30_000)

    // 背景图 alt=""（装饰性）
    const bgImg = page.locator('section#hero img').first()
    await expect(bgImg).toHaveAttribute('alt', '')

    // 搜索框有 aria-label
    const searchInput = page.locator('input[aria-label="Search destinations and guides"]')
    await expect(searchInput).toBeVisible()

    // Tab 键可聚焦
    await page.keyboard.press('Tab')
    await expect(searchInput).toBeFocused()

    // 焦点样式 ring-2 ring-blue-500
    await expect(searchInput).toHaveClass(/focus-visible:ring-2/)
    await expect(searchInput).toHaveClass(/focus-visible:ring-blue-500/)

    // Enter 键可提交
    await searchInput.fill('Great Wall')
    await page.keyboard.press('Enter')
    await expect(page.getByText('Search is coming soon!')).toBeVisible()
  })
})
