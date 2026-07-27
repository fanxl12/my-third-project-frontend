import type { Metadata } from 'next'
import { HeroSection } from '@/components/homepage/hero'
import { NavCards } from '@/components/homepage/nav-cards'
import { HotPosts } from '@/components/homepage/hot-posts'
import { HotAttractions } from '@/components/homepage/hot-attractions'
import { CityGrid } from '@/components/homepage/city-grid'
import { AiAssistantEntry } from '@/components/homepage/ai-entry'

export const metadata: Metadata = {
  title: {
    absolute: 'WanderChina — Explore China, One City at a Time',
  },
  description:
    'WanderChina helps foreign travelers navigate China with verified attraction guides, a community of real travelers, and instant AI assistance.',
  openGraph: {
    title: 'WanderChina — Explore China, One City at a Time',
    description:
      'Verified attraction guides, a community of real travelers, and instant AI assistance for your China adventure.',
    images: ['/images/og-homepage.jpg'],
    type: 'website',
  },
}

const SECTION_GAP = 'py-20 md:py-12'

export default function HomePage() {
  return (
    <>
    <main>
      <section id="hero">
        <HeroSection />
      </section>
      <div className="mx-auto max-w-7xl px-4">
        <section id="nav-cards" className={SECTION_GAP}>
          <NavCards />
        </section>
        <section id="hot-posts" className={SECTION_GAP}>
          <HotPosts />
        </section>
        <section id="hot-attractions" className={SECTION_GAP}>
          <HotAttractions />
        </section>
        <section id="city-grid" className={SECTION_GAP}>
          <CityGrid />
        </section>
      </div>
      <AiAssistantEntry />
    </main>
    </>
  )
}
