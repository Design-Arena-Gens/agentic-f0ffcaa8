import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Business Agent',
  description: 'Professional AI assistant for your business',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
