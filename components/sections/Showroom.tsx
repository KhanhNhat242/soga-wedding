import Image from 'next/image'
import { showroom } from '@/content/home'
import { siteConfig } from '@/lib/site-config'
import { nb } from '@/lib/text'
import { revealDelay } from '@/lib/motion'
import { buttonGhost } from '@/components/ui/button-styles'
import { ArrowRight } from '@/components/ui/icons'

/** Section 7 — Showroom & bản đồ (F7). Nền ivory. */
export function Showroom() {
  const rows = [
    { label: 'Địa chỉ', value: siteConfig.address.full, href: siteConfig.links.maps, external: true },
    { label: 'Hotline / Zalo', value: siteConfig.phone.display, href: siteConfig.phone.tel, external: false },
    { label: 'Facebook', value: 'sogawedding.danang', href: siteConfig.links.facebook, external: true },
  ]

  return (
    <section id="showroom" className="bg-ivory py-15 lg:py-24">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Ảnh mặt tiền */}
        <figure data-reveal="up" className="lg:col-span-7">
          <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[32rem]">
            <div className="reveal-zoom absolute inset-0">
              <Image
                src={showroom.image.src}
                alt={showroom.image.alt}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
                style={{ objectPosition: showroom.image.position }}
              />
            </div>
            <figcaption className="absolute bottom-4 left-4 bg-ivory/90 px-3 py-1.5 text-[0.8rem] sm:bottom-6 sm:left-6">
              Phối cảnh mặt tiền · {siteConfig.address.street}
            </figcaption>
          </div>
        </figure>

        {/* Thông tin + bản đồ */}
        <div className="flex flex-col lg:col-span-5">
          
          <h2
            data-reveal="blur"
            style={revealDelay(80)}
            className="font-serif text-[2.35rem] leading-[1.06] font-light sm:text-5xl lg:text-[3.2rem]"
          >
            {nb('Showroom 142 Núi Thành')}
          </h2>
          <p data-reveal="up" style={revealDelay(140)} className="mt-5 max-w-[30rem] text-[0.95rem] leading-[1.75] text-cement-deep">
            {nb('Showroom mặt tiền tại Núi Thành, nơi bạn thử váy, thử suit và gặp ekip SOGA trước ngày chụp.')}
          </p>

          <dl data-reveal="up" style={revealDelay(200)} className="mt-8 border-t border-ink/15 lg:mt-10">
            {rows.map((r) => (
              <div key={r.label} className="flex items-baseline justify-between gap-6 border-b border-ink/15 py-3.5">
                <dt className="eyebrow shrink-0">{r.label}</dt>
                <dd className="text-right text-[0.95rem]">
                  <a
                    href={r.href}
                    {...(r.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="hover:text-cement-deep"
                  >
                    {nb(r.value)}
                  </a>
                </dd>
              </div>
            ))}
          </dl>

          <div data-reveal="up" style={revealDelay(260)} className="relative mt-8 h-64 overflow-hidden bg-cream lg:h-auto lg:min-h-64 lg:flex-1">
            <iframe
              src={siteConfig.links.mapsEmbed}
              title="Bản đồ showroom SOGA Wedding — 142 Núi Thành, Đà Nẵng"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0 grayscale-[0.85] contrast-[1.05]"
            />
          </div>
          <a
            href={siteConfig.links.maps}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonGhost} mt-5 self-start`}
          >
            Chỉ đường trên Google Maps <ArrowRight className="h-3 w-3" />
          </a>
        </div>
      </div>
    </section>
  )
}
