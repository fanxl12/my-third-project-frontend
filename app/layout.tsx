import type { Metadata } from 'next'
import './globals.css'
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { Toaster } from "sonner";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: {
    template: '%s | WanderChina',
    default: 'WanderChina',
  },
  description:
    'WanderChina helps foreign travelers explore China with curated attraction guides, real traveler tips, and instant AI assistance.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN" className={cn("font-sans", geist.variable)}>
      <body>{children}<Toaster position="top-center" richColors style={{ zIndex: 60 }} /></body>
    </html>
  )
}
