import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'NEOBRUTALISM EXTREME',
  description: 'Push the limits of neobrutalist design',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-brutal-black">{children}</body>
    </html>
  )
}
