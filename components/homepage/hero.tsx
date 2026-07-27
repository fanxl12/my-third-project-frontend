'use client'

import { useRef, useState, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import heroBg from '@/public/images/hero-bg.jpg'

const QUICK_CITIES = [
  { id: 'beijing', label: 'Beijing' },
  { id: 'shanghai', label: 'Shanghai' },
  { id: 'xian', label: "Xi'an" },
  { id: 'chengdu', label: 'Chengdu' },
  { id: 'guilin', label: 'Guilin' },
  { id: 'hangzhou', label: 'Hangzhou' },
] as const

export function HeroSection() {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [imgError, setImgError] = useState(false)

  const handleSearch = useCallback(() => {
    const value = inputRef.current?.value.trim()
    if (!value) return

    inputRef.current!.value = ''
    setIsSubmitting(true)
    toast('Search is coming soon!', {
      id: 'search-toast',
      position: 'top-center',
      duration: 3000,
    })

    setTimeout(() => {
      setIsSubmitting(false)
      inputRef.current?.focus()
    }, 300)
  }, [])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' && !isSubmitting) {
        handleSearch()
      }
    },
    [handleSearch, isSubmitting],
  )

  const handleAskAi = useCallback(() => {
    toast('AI Assistant is coming soon!', {
      duration: 3000,
    })
  }, [])

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-slate-900">
      {/* Background image */}
      {!imgError && (
        <div className="absolute inset-0 animate-breathing">
          <Image
            src={heroBg}
            alt=""
            fill
            priority
            placeholder="blur"
            className="object-cover"
            sizes="100vw"
            onError={() => setImgError(true)}
          />
        </div>
      )}

      {/* Fallback gradient when image fails */}
      {imgError && (
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-700" />
      )}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20" />

      {/* Foreground content */}
      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center px-4 pb-8 md:px-8">
        {/* Headline */}
        <h1
          className="animate-fade-in-up text-center text-3xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl"
          style={{ animationDelay: '0ms' }}
        >
          China, Simplified.
        </h1>

        {/* Subtitle */}
        <p
          className="animate-fade-in-up mt-4 max-w-2xl text-center text-base leading-relaxed text-white/80 md:text-lg lg:text-xl"
          style={{ animationDelay: '100ms' }}
        >
          Verified guides, real traveler tips, and instant AI help — so you
          always know what to do next.
        </p>

        {/* Search bar */}
        <div
          className="animate-fade-in-up mt-8 flex w-full max-w-[min(90vw,420px)] items-center gap-2 sm:max-w-xl lg:max-w-2xl"
          style={{ animationDelay: '200ms' }}
        >
          <Input
            ref={inputRef}
            maxLength={200}
            placeholder="Where are you headed?"
            aria-label="Search destinations and guides"
            className="h-12 rounded-full border-0 bg-white/10 text-white backdrop-blur-xl placeholder:text-white/50 focus-visible:ring-2 focus-visible:ring-blue-500"
            onKeyDown={handleKeyDown}
            disabled={isSubmitting}
          />
          <Button
            onClick={handleSearch}
            disabled={isSubmitting}
            size="icon"
            className="h-12 w-12 shrink-0 rounded-full"
            aria-label="Search"
          >
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Button>
        </div>

        {/* City quick tags */}
        <div
          className="animate-fade-in-up mt-6 flex flex-wrap justify-center gap-2 md:gap-3"
          style={{ animationDelay: '300ms' }}
        >
          {QUICK_CITIES.map((city) => (
            <Link
              key={city.id}
              href={`/city/${city.id}`}
              aria-label={`Explore ${city.label}`}
              className="rounded-full bg-white/10 px-4 py-1.5 text-sm text-white/80 backdrop-blur-sm transition-colors hover:bg-white/20 hover:text-white"
            >
              {city.label}
            </Link>
          ))}
        </div>

        {/* CTA buttons */}
        <div
          className="animate-fade-in-up mt-8 flex w-full max-w-sm flex-col gap-3 sm:flex-row sm:gap-4"
          style={{ animationDelay: '400ms' }}
        >
          <Link
            href="/attractions"
            className="inline-flex h-12 flex-1 items-center justify-center rounded-full border border-white/30 bg-transparent text-sm font-medium text-white transition-colors hover:bg-white/10"
          >
            Explore Destinations
          </Link>
          <Button
            onClick={handleAskAi}
            className="h-12 flex-1 rounded-full bg-orange-500 text-white hover:bg-orange-600"
          >
            Ask AI
          </Button>
        </div>
      </div>

      {/* Scroll-down indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <ChevronDown
          className="animate-bounce-slow h-8 w-8 text-white/50"
          aria-hidden="true"
        />
      </div>
    </section>
  )
}
