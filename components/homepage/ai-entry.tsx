'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import { Bot, X, Send } from 'lucide-react'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

function useAiChatPanel() {
  const [isOpen, setIsOpen] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const lastToggleRef = useRef(0)

  const toggle = useCallback(() => {
    const now = Date.now()
    if (now - lastToggleRef.current < 350) return
    lastToggleRef.current = now
    setIsOpen((prev) => !prev)
  }, [])

  const close = useCallback(() => {
    setIsOpen(false)
    setInputValue('')
  }, [])

  const handleSend = useCallback(() => {
    const value = inputValue.trim()
    if (!value) return
    toast('AI Assistant is coming soon! Browse attraction guides in the meantime.', {
      position: 'top-center',
      duration: 3000,
    })
    setInputValue('')
    inputRef.current?.focus()
  }, [inputValue])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setIsOpen(false)
        setInputValue('')
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  return { isOpen, inputValue, setInputValue, toggle, close, handleSend, inputRef }
}

export function AiAssistantEntry() {
  const { isOpen, inputValue, setInputValue, toggle, close, handleSend, inputRef } =
    useAiChatPanel()

  return (
    <>
      {/* Floating button */}
      <button
        className={cn(
          'fixed bottom-4 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full',
          'bg-blue-500 text-white shadow-lg transition-colors duration-200 hover:bg-blue-600',
          'md:bottom-6 md:right-6 md:h-14 md:w-14',
        )}
        aria-label={isOpen ? 'Close AI Assistant chat' : 'Open AI Assistant chat'}
        aria-expanded={isOpen}
        onClick={toggle}
      >
        <Bot className="h-6 w-6" aria-hidden="true" />
      </button>

      {/* Mobile overlay — z-40, between button and panel */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 md:hidden"
          onClick={close}
          aria-hidden="true"
        />
      )}

      {/* Panel container */}
      <div
        className={cn(
          'fixed z-50 transition-all duration-300',
          isOpen ? 'ease-out' : 'ease-in',
          isOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-4 opacity-0',
          'bottom-20 right-4 md:right-6',
          'flex w-[calc(100vw-32px)] flex-col rounded-2xl bg-white shadow-2xl',
          'h-[60vh] md:w-[380px] md:h-[480px]',
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b px-4 py-3">
          <h2 className="text-base font-semibold text-gray-900">AI Assistant</h2>
          <button
            onClick={close}
            aria-label="Close chat panel"
            className="rounded-full p-1 transition-colors hover:bg-gray-100"
          >
            <X className="h-5 w-5 text-gray-400" />
          </button>
        </div>

        {/* Body */}
        <div className="flex flex-1 items-center justify-center px-4">
          <p className="text-sm text-gray-400">How can I help you today?</p>
        </div>

        {/* Footer */}
        <div className="border-t px-4 py-3">
          <div className="flex items-center gap-2">
            <Input
              ref={inputRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && inputValue.trim()) handleSend()
              }}
              maxLength={500}
              autoFocus={isOpen}
              placeholder="Ask me anything..."
              aria-label="Chat input"
              className="h-10 flex-1 rounded-lg text-sm"
            />
            <Button
              onClick={handleSend}
              disabled={!inputValue.trim()}
              className="h-10 shrink-0 rounded-lg px-3"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
