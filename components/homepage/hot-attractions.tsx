'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { AlertCircle, ImageOff } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { mockFetch } from '@/lib/mock-api'

const BLUR_PLACEHOLDER =
  'data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoMAAYAAwAcJQBOgB17AAAD++MswrAAAAA='

interface HotAttraction {
  id: string
  nameEn: string
  city: string
  summary: string
  viewCount: number
  imageUrl: string
}

const MOCK_ATTRACTIONS: HotAttraction[] = [
  {
    id: '1',
    nameEn: 'The Great Wall',
    city: 'Beijing',
    summary: 'One of the Seven Wonders of the World',
    viewCount: 24800,
    imageUrl: '',
  },
  {
    id: '2',
    nameEn: 'Terracotta Warriors',
    city: "Xi'an",
    summary: 'Thousands of life-sized clay soldiers',
    viewCount: 21500,
    imageUrl: '',
  },
  {
    id: '3',
    nameEn: 'Li River Scenic Area',
    city: 'Guilin',
    summary: 'Iconic karst mountain landscapes',
    viewCount: 18900,
    imageUrl: '',
  },
  {
    id: '4',
    nameEn: 'Forbidden City',
    city: 'Beijing',
    summary: 'Imperial palace of the Ming and Qing dynasties',
    viewCount: 17200,
    imageUrl: '',
  },
  {
    id: '5',
    nameEn: 'West Lake',
    city: 'Hangzhou',
    summary: 'UNESCO World Heritage site with scenic beauty',
    viewCount: 15600,
    imageUrl: '',
  },
  {
    id: '6',
    nameEn: 'Bund Waterfront',
    city: 'Shanghai',
    summary: 'Iconic skyline views along the Huangpu River',
    viewCount: 14300,
    imageUrl: '',
  },
  {
    id: '7',
    nameEn: 'Panda Base',
    city: 'Chengdu',
    summary: 'See giant pandas in their natural habitat',
    viewCount: 12800,
    imageUrl: '',
  },
  {
    id: '8',
    nameEn: 'Old Town of Lijiang',
    city: 'Lijiang',
    summary: 'Ancient Naxi culture and architecture',
    viewCount: 11200,
    imageUrl: '',
  },
]

type AsyncState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'empty' }
  | { status: 'error'; error: string }

function useHotAttractions() {
  const [state, setState] = useState<AsyncState<HotAttraction[]>>({ status: 'loading' })
  const abortRef = useRef<AbortController | null>(null)

  const fetch = useCallback(() => {
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    setState({ status: 'loading' })

    mockFetch<HotAttraction[]>(MOCK_ATTRACTIONS, 600, false, controller.signal)
      .then((data) => {
        if (!Array.isArray(data)) {
          throw new Error('Invalid response format')
        }
        const sorted = [...data].sort((a, b) => b.viewCount - a.viewCount)
        setState(sorted.length === 0 ? { status: 'empty' } : { status: 'success', data: sorted })
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        setState({ status: 'error', error: err.message })
      })
  }, [])

  useEffect(() => {
    fetch()
    return () => abortRef.current?.abort()
  }, [fetch])

  return { state, retry: fetch }
}

function AttractionSkeletons() {
  return (
    <>
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="rounded-xl bg-white shadow-sm">
          <Skeleton
            className="aspect-[4/3] w-full rounded-t-xl"
            aria-label="Loading attractions"
            aria-busy="true"
          />
          <div className="p-3">
            <Skeleton className="mb-2 h-4 w-3/4" aria-hidden="true" />
            <Skeleton className="h-3 w-1/2" aria-hidden="true" />
          </div>
        </div>
      ))}
    </>
  )
}

function FallbackImage() {
  return (
    <div className="flex aspect-[4/3] items-center justify-center rounded-t-xl bg-gray-100">
      <ImageOff className="h-8 w-8 text-gray-300" aria-hidden="true" />
    </div>
  )
}

function AttractionImage({
  imageUrl,
  nameEn,
}: {
  imageUrl: string
  nameEn: string
}) {
  const [error, setError] = useState(false)

  if (error || !imageUrl) {
    return <FallbackImage />
  }

  return (
    <div className="relative aspect-[4/3]">
      <Image
        src={imageUrl}
        alt={nameEn}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
        placeholder="blur"
        blurDataURL={BLUR_PLACEHOLDER}
        className="rounded-t-xl object-cover transition-transform duration-200 ease-out group-hover:scale-105"
        onError={() => setError(true)}
      />
    </div>
  )
}

export function HotAttractions() {
  const { state, retry } = useHotAttractions()

  if (state.status === 'loading') {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
        <AttractionSkeletons />
      </div>
    )
  }

  if (state.status === 'empty') {
    return (
      <div className="flex flex-col items-center py-12">
        <ImageOff className="h-12 w-12 text-gray-300" aria-hidden="true" />
        <p className="mt-3 text-sm text-gray-500">No attractions available</p>
      </div>
    )
  }

  if (state.status === 'error') {
    return (
      <div className="flex flex-col items-center py-12">
        <AlertCircle className="h-12 w-12 text-red-400" aria-hidden="true" />
        <p className="mt-3 text-sm text-gray-500">Failed to load attractions</p>
        <Button variant="outline" className="mt-4" onClick={retry}>
          Retry
        </Button>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
      {state.data.map((attraction) => (
        <Link
          key={attraction.id}
          href={`/attractions/${attraction.id}`}
          aria-label={`View attraction: ${attraction.nameEn || 'Unknown Attraction'}`}
          className="group rounded-xl bg-white shadow-md transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="relative overflow-hidden rounded-t-xl">
            <AttractionImage imageUrl={attraction.imageUrl} nameEn={attraction.nameEn} />
            <Badge className="absolute bottom-2 left-2">{attraction.city}</Badge>
          </div>
          <div className="p-3">
            <h3 className="line-clamp-1 text-sm font-semibold text-gray-900">
              {attraction.nameEn || 'Unknown Attraction'}
            </h3>
            <p className="mt-1 line-clamp-1 text-xs text-gray-500">{attraction.summary}</p>
          </div>
        </Link>
      ))}
    </div>
  )
}
