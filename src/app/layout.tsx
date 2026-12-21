import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Paw Memorials - Honoring Our Beloved Pets',
  description: 'Create beautiful memorial pages to honor and remember your beloved pets. Share stories, photos, and celebrate the love they brought into our lives.',
  keywords: ['pet memorial', 'pet remembrance', 'dog memorial', 'cat memorial', 'pet tribute', 'pet loss'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  )
}
