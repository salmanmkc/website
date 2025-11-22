import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Salman Chishti - Software Engineer & Researcher',
  description: 'Software Engineer at GitHub specializing in AR, AI, and Developer Tools. MSc CS @ Oxford.',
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
