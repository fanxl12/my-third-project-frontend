import Link from 'next/link'
import { Building2, Landmark, Mountain, Waves, Home, TreePine } from 'lucide-react'

interface City {
  id: string
  nameEn: string
  icon: React.ComponentType<{ className?: string }>
}

const CITIES: City[] = [
  { id: 'beijing', nameEn: 'Beijing', icon: Landmark },
  { id: 'shanghai', nameEn: 'Shanghai', icon: Building2 },
  { id: 'xian', nameEn: "Xi'an", icon: Landmark },
  { id: 'chengdu', nameEn: 'Chengdu', icon: TreePine },
  { id: 'guangzhou', nameEn: 'Guangzhou', icon: Building2 },
  { id: 'guilin', nameEn: 'Guilin', icon: Mountain },
  { id: 'lijiang', nameEn: 'Lijiang', icon: Home },
  { id: 'hangzhou', nameEn: 'Hangzhou', icon: Waves },
]

function CityItem({ city }: { city: City }) {
  const Icon = city.icon

  return (
    <Link
      href={`/city/${city.id}`}
      aria-label={`Explore ${city.nameEn} city guide`}
      className="group flex flex-col items-center gap-2 transition-all duration-200 ease-out hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 transition-colors duration-200 ease-out group-hover:bg-blue-50">
        <span role="img" aria-label={`${city.nameEn} icon`}>
          <Icon className="h-8 w-8 text-gray-600" aria-hidden="true" />
        </span>
      </div>
      <span className="text-sm font-medium text-gray-700 transition-colors duration-200 ease-out group-hover:text-blue-600">
        {city.nameEn}
      </span>
    </Link>
  )
}

export function CityGrid() {
  return (
    <div>
      <h2 className="mb-8 text-2xl font-bold">🌆 Explore by City</h2>
      <div className="grid grid-cols-3 gap-6 md:grid-cols-4">
        {CITIES.map((city) => (
          <CityItem key={city.id} city={city} />
        ))}
      </div>
    </div>
  )
}
