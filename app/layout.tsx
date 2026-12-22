import type { Metadata, Viewport } from 'next'
import { Be_Vietnam_Pro, Cormorant_Garamond } from 'next/font/google'
import { AntdRegistry } from '@ant-design/nextjs-registry'
import { Suspense } from 'react'
import './globals.css'
import { siteConfig } from '@/lib/site-config'
import { AntdProvider } from '@/components/providers/AntdProvider'
import { RevealObserver } from '@/components/ui/RevealObserver'

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin', 'vietnamese'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const beVietnam = Be_Vietnam_Pro({
  variable: '--font-be-vietnam',
  subsets: ['latin', 'vietnamese'],
  weight: ['300', '400', '500'],
  display: 'swap',
})

const description =
  'SOGA Wedding — studio chụp ảnh cưới phong cách Quiet Luxury & Korean Editorial tại 142 Núi Thành, Đà Nẵng. Bộ sưu tập The Indoor Sanctuary FW26/27, cho thuê váy cưới, Tuxedo & Suit Lounge, makeup cô dâu.'

export const metadata: Metadata = {
  // TODO(content): đặt NEXT_PUBLIC_SITE_URL = domain thật khi deploy
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: {
    default: `${siteConfig.name} | Chụp ảnh cưới Đà Nẵng — ${siteConfig.slogan}`,
    template: `%s | ${siteConfig.name}`,
  },
  description,
  applicationName: siteConfig.name,
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.slogan}`,
    description,
    images: [{ url: '/images/hero/hero-concrete-silence.jpg', width: 1638, height: 2048, alt: 'SOGA Wedding — Concrete Silence' }],
  },
}

export const viewport: Viewport = {
  themeColor: '#faf8f3',
  colorScheme: 'light',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="vi" className={`${cormorant.variable} ${beVietnam.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Suspense fallback={null}>
          <AntdRegistry>
            <AntdProvider>{children}</AntdProvider>
          </AntdRegistry>
        </Suspense>
        <RevealObserver />
      </body>
    </html>
  )
}
