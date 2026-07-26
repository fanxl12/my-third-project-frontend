'use client'

import Link from 'next/link'

interface City {
  id: string
  nameEn: string
}

const CITIES: City[] = [
  { id: 'beijing', nameEn: 'Beijing' },
  { id: 'shanghai', nameEn: 'Shanghai' },
  { id: 'xian', nameEn: "Xi'an" },
  { id: 'chengdu', nameEn: 'Chengdu' },
  { id: 'guangzhou', nameEn: 'Guangzhou' },
  { id: 'guilin', nameEn: 'Guilin' },
  { id: 'lijiang', nameEn: 'Lijiang' },
  { id: 'hangzhou', nameEn: 'Hangzhou' },
]

function CityItem({ city }: { city: City }) {
  const initial = city.nameEn.charAt(0)

  return (
    <Link
      href={`/city/${city.id}`}
      aria-label={`Explore ${city.nameEn} city guide`}
      className="group flex flex-col items-center gap-2 transition-all duration-200 ease-out hover:scale-105"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 transition-colors duration-200 ease-out group-hover:bg-blue-50">
        <span
          aria-label={`${city.nameEn} icon`}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 text-sm font-bold text-white"
        >
          {initial}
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
      <h2 className="mb-8 text-2xl font-bold">Explore by City</h2>
      <div className="grid grid-cols-3 gap-6 md:grid-cols-4">
        {CITIES.map((city) => (
          <CityItem key={city.id} city={city} />
        ))}
      </div>
    </div>
  )
}
