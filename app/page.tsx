import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { FloatingContact } from '@/components/layout/FloatingContact'
import { Hero } from '@/components/sections/Hero'
import { Collections } from '@/components/sections/Collections'
import { Services } from '@/components/sections/Services'
import { SuitLounge } from '@/components/sections/SuitLounge'
import { Reels } from '@/components/sections/Reels'
import { Testimonials } from '@/components/sections/Testimonials'
import { Showroom } from '@/components/sections/Showroom'
import { Booking } from '@/components/sections/Booking'
import { siteConfig } from '@/lib/site-config'

/** JSON-LD LocalBusiness — chỉ dữ liệu thật trong site-config (RULES R5). */
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: siteConfig.legalName,
  slogan: siteConfig.slogan,
  telephone: siteConfig.phone.raw,
  image: '/images/showroom/showroom-142-nui-thanh.jpg',
  address: {
    '@type': 'PostalAddress',
    streetAddress: siteConfig.address.street,
    addressLocality: siteConfig.address.city,
    addressCountry: 'VN',
  },
  hasMap: siteConfig.links.maps,
  sameAs: [siteConfig.links.facebook],
}

/** Landing page — 9 section trên cùng một trang (REQUIREMENTS mục 9). */
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Header />
      <main className="flex-1">
        <Hero />
        <Collections />
        <Services />
        <SuitLounge />
        <Reels />
        <Testimonials />
        <Showroom />
        <Booking />
      </main>
      <Footer />
      <FloatingContact />
    </>
  )
}
