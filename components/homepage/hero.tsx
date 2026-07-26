'use client'

import { useRef, useState, useCallback } from 'react'
import { Search } from 'lucide-react'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSearch = useCallback(() => {
    const value = inputRef.current?.value.trim()
    if (!value) return

    inputRef.current!.value = ''
    setIsSubmitting(true)
    toast('Search is coming soon!', {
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

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-blue-900 to-blue-700">
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />

      <div className="relative z-10 flex flex-col items-center px-4 pb-8">
        <h1 className="text-center text-3xl font-bold text-white md:text-5xl lg:text-6xl">
          WanderChina
        </h1>
        <p className="mt-4 max-w-2xl text-center text-lg text-white/80 lg:text-xl">
          Explore China, One City at a Time
        </p>

        <div className="mt-8 flex w-full max-w-[90vw] items-center gap-2 sm:max-w-xl lg:max-w-2xl">
          <Input
            ref={inputRef}
            maxLength={200}
            placeholder="Search destinations and guides..."
            aria-label="Search destinations and guides"
            className="h-12 rounded-full bg-white/10 text-white placeholder:text-white/50 focus-visible:ring-2 focus-visible:ring-blue-500"
            onKeyDown={handleKeyDown}
            disabled={isSubmitting}
          />
          <Button
            onClick={handleSearch}
            disabled={isSubmitting}
            className="h-12 shrink-0 rounded-full px-6"
            aria-label="Search"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            Search
          </Button>
        </div>
      </div>
    </section>
  )
}
