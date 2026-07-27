'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowUp, Inbox, AlertCircle } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { mockFetch } from '@/lib/mock-api'

interface HotPost {
  id: string
  title: string
  summary: string
  authorName?: string
  city: string
  upvoteCount: number
  createdAt: string
}

const MOCK_POSTS: HotPost[] = [
  {
    id: '1',
    title: "Hidden Temples of Xi'an: Beyond the Terracotta Warriors",
    summary:
      'Discover ancient Buddhist temples tucked away in the backstreets of Xi\'an, offering a peaceful escape from the crowds.',
    authorName: 'Wei Zhang',
    city: "Xi'an",
    upvoteCount: 142,
    createdAt: '2026-07-20T08:00:00Z',
  },
  {
    id: '2',
    title: 'The Ultimate 7-Day Sichuan Food Tour Guide',
    summary:
      'From mouth-numbing hotpot to delicate tea ceremonies, here is your complete guide to the flavors of Chengdu.',
    authorName: 'Mei Lin',
    city: 'Chengdu',
    upvoteCount: 98,
    createdAt: '2026-07-21T10:30:00Z',
  },
  {
    id: '3',
    title: 'Shanghai Metro Tips: Navigating Like a Local in 2026',
    summary:
      'Master the Shanghai metro system with these insider tips on transfers, peak hours, and the best exits for top attractions.',
    authorName: 'James Liu',
    city: 'Shanghai',
    upvoteCount: 87,
    createdAt: '2026-07-19T14:15:00Z',
  },
  {
    id: '4',
    title: 'Great Wall Hiking: Which Section Should You Choose?',
    summary:
      'A detailed comparison of Mutianyu, Badaling, Jinshanling, and Simatai — find the perfect Great Wall experience for your fitness level.',
    authorName: 'Sarah Chen',
    city: 'Beijing',
    upvoteCount: 76,
    createdAt: '2026-07-22T06:45:00Z',
  },
  {
    id: '5',
    title: 'Li River Cruise: A Photographer\'s Paradise',
    summary:
      'Capture the iconic karst landscapes along the Li River with these photography tips and the best times of day for shooting.',
    authorName: 'Tom Huang',
    city: 'Guilin',
    upvoteCount: 65,
    createdAt: '2026-07-18T09:20:00Z',
  },
  {
    id: '6',
    title: 'Lijiang Old Town: Preserving Naxi Culture in Modern Times',
    summary:
      'Explore the UNESCO-listed ancient town and learn about the efforts to preserve the unique Naxi Dongba culture.',
    city: 'Lijiang',
    upvoteCount: 54,
    createdAt: '2026-07-23T11:00:00Z',
  },
  {
    id: '7',
    title: 'Canton Tower to Shamian Island: A Guangzhou Weekend Itinerary',
    summary:
      'How to spend 48 hours in Guangzhou blending modern architecture with colonial history and incredible dim sum.',
    authorName: 'Lisa Wong',
    city: 'Guangzhou',
    upvoteCount: 43,
    createdAt: '2026-07-17T16:30:00Z',
  },
  {
    id: '8',
    title: 'West Lake Beyond the Causeways: Hangzhou\'s Hidden Corners',
    summary:
      'Venture beyond the crowded causeways to discover quiet teahouses, bamboo groves, and centuries-old pagodas around West Lake.',
    authorName: 'Chen Yu',
    city: 'Hangzhou',
    upvoteCount: 32,
    createdAt: '2026-07-24T07:15:00Z',
  },
  {
    id: '9',
    title: 'Budget Travel in China: How to Save Without Missing Out',
    summary:
      'Practical tips on affordable accommodation, transportation hacks, and eating well on a budget while traveling through China.',
    authorName: 'Alex Wang',
    city: 'Shanghai',
    upvoteCount: 21,
    createdAt: '2026-07-16T12:45:00Z',
  },
  {
    id: '10',
    title: 'Yunnan Beyond Kunming: Dali, Shangri-La, and the Tea Horse Road',
    summary:
      'An epic two-week journey through Yunnan province following the ancient Tea Horse Road through diverse landscapes and cultures.',
    authorName: 'Maria Torres',
    city: 'Lijiang',
    upvoteCount: 15,
    createdAt: '2026-07-25T05:30:00Z',
  },
]

type AsyncState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'empty' }
  | { status: 'error'; error: string }

function useHotPosts() {
  const [state, setState] = useState<AsyncState<HotPost[]>>({ status: 'loading' })
  const abortRef = useRef<AbortController | null>(null)

  const fetch = useCallback(() => {
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    setState({ status: 'loading' })

    mockFetch(MOCK_POSTS, 800, false, controller.signal)
      .then((data) => {
        if (!Array.isArray(data)) {
          throw new Error('Invalid response format')
        }
        const sorted = [...data].sort((a, b) => b.upvoteCount - a.upvoteCount)
        setState(sorted.length === 0 ? { status: 'empty' } : { status: 'success', data: sorted })
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        if (process.env.NODE_ENV === 'development') {
          console.error('[HotPosts] Failed to fetch posts:', err)
        }
        setState({ status: 'error', error: err.message })
      })
  }, [])

  useEffect(() => {
    fetch()
    return () => abortRef.current?.abort()
  }, [fetch])

  return { state, retry: fetch }
}

function timeAgo(dateStr: string): string {
  const now = Date.now()
  const then = new Date(dateStr).getTime()
  const diffMs = now - then
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })
  return rtf.format(-diffDays, 'day')
}

function PostSkeletons() {
  return (
    <>
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="rounded-xl border border-gray-100 bg-white p-5" role="status" aria-label="Loading posts" aria-busy="true">
          <Skeleton className="mb-2 h-5 w-3/4" />
          <Skeleton className="mb-3 h-4 w-full" />
          <Skeleton className="mb-3 h-4 w-2/3" />
          <div className="flex items-center gap-3">
            <Skeleton className="h-4 w-12" />
            <Skeleton className="h-5 w-16 rounded-full" />
            <Skeleton className="h-4 w-16" />
          </div>
        </div>
      ))}
    </>
  )
}

export function HotPosts() {
  const { state, retry } = useHotPosts()

  if (state.status === 'loading') {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <PostSkeletons />
      </div>
    )
  }

  if (state.status === 'empty') {
    return (
      <div className="flex flex-col items-center py-12">
        <Inbox className="h-12 w-12 text-gray-300" aria-hidden="true" />
        <p className="mt-3 text-sm text-gray-500">No hot posts this week. Check back later!</p>
      </div>
    )
  }

  if (state.status === 'error') {
    return (
      <div className="flex flex-col items-center py-12">
        <AlertCircle className="h-12 w-12 text-red-400" aria-hidden="true" />
        <p className="mt-3 text-sm text-gray-500">Failed to load posts</p>
        <Button variant="outline" className="mt-4" onClick={retry}>
          Retry
        </Button>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {state.data.map((post) => (
        <Link
          key={post.id}
          href={`/post/${post.id}`}
          aria-label={`Read post: ${post.title}`}
          className="group rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition-shadow duration-200 hover:shadow-md"
        >
          <h3 className="line-clamp-2 text-base font-semibold text-gray-900">{post.title}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-gray-600">{post.summary}</p>
          <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
            <span>{post.authorName ?? 'Anonymous'}</span>
            <span>·</span>
            <Badge variant="secondary" className="text-xs">
              {post.city}
            </Badge>
            <span>·</span>
            <span>{timeAgo(post.createdAt)}</span>
          </div>
          <div className="mt-2 flex items-center gap-1 text-orange-500">
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            <span className="text-sm font-medium">{post.upvoteCount}</span>
          </div>
        </Link>
      ))}
    </div>
  )
}
