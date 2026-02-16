import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'People Brand Promise 2026 | Lantmännen',
  description: 'Make it matter - Lantmännen People Brand Promise 2026.',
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
