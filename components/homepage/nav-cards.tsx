import Link from 'next/link'
import { MessageCircle, MapPin, Bot, type LucideIcon } from 'lucide-react'

interface NavItem {
  icon: LucideIcon
  title: string
  description: string
  href: string
  ariaLabel: string
}

const NAV_ITEMS: NavItem[] = [
  {
    icon: MessageCircle,
    title: 'Travel Community',
    description:
      "Connect with fellow travelers and share your China experiences.",
    href: '/community',
    ariaLabel: 'Navigate to Travel Community',
  },
  {
    icon: MapPin,
    title: 'Attraction Guides',
    description:
      "Expert-curated guides to China's most iconic destinations.",
    href: '/attractions',
    ariaLabel: 'Navigate to Attraction Guides',
  },
  {
    icon: Bot,
    title: 'AI Assistant',
    description:
      'Your intelligent travel companion for planning your trip.',
    href: '/ai-assistant',
    ariaLabel: 'Navigate to AI Assistant',
  },
]

function NavCard({ icon: Icon, title, description, href, ariaLabel }: NavItem) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className="rounded-xl bg-white p-8 shadow-md transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      <Icon className="mb-4 h-7 w-7 text-blue-500 sm:h-8 sm:w-8" aria-hidden="true" />
      <h3 className="mb-1 text-lg font-semibold text-gray-900">{title}</h3>
      <p className="text-sm text-gray-500">{description}</p>
    </Link>
  )
}

export function NavCards() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
      {NAV_ITEMS.map((item) => (
        <NavCard key={item.href} {...item} />
      ))}
    </div>
  )
}
