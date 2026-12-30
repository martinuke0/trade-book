import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TradeBook | Book Skilled Trades Fast in High-Demand Markets',
  description: 'On-demand plumbing, HVAC, and electrical booking for shortage areas like Michigan, Arizona, Pennsylvania, and Texas.',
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
