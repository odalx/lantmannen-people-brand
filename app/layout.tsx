import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'People Brand Promise 2026 | Lantmännen',
  description: 'Make it matter - Lantmännen\'s People Brand Promise for sustainable agriculture and innovation.',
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
