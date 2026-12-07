import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // /brand.html нь нүүр хуудастай ижил агуулгатай тул хайлтын системд нэг л хаягийг үндсэн гэж заана.
  alternates: { canonical: '/' },
  title: 'Сургалтууд | Хүний Нөөцийн Судалгааны Үндэсний Хүрээлэн',
  description:
    'Хүний нөөцийн мэргэжилтнүүд болон байгууллагуудад зориулсан HR Master Class, HR College, Global HR, байгууллагын сургалтууд.',
  generator: 'inhr.mn',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f8f7f3',
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="mn">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
