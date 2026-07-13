import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import React from 'react'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'VenueSync AI - Smart Stadium Hub',
  description: 'An AI-powered smart stadium management and fan experience platform. Built for the FIFA World Cup 2026.',
  keywords: ['GenAI', 'FIFA World Cup 2026', 'Smart Stadium', 'Operations', 'Accessibility'],
  authors: [{ name: 'VenueSync Team' }],
  openGraph: {
    title: 'VenueSync AI - World Cup 2026',
    description: 'Transforming stadium operations with real-time GenAI decision support.',
    type: 'website',
  },
}

import { Toaster } from 'sonner'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        {children}
        <Toaster theme="dark" position="top-right" toastOptions={{ style: { borderRadius: '0', border: '1px solid #FF4500', background: '#0a0a0a', color: '#f5f5f5' } }} />
      </body>
    </html>
  )
}
