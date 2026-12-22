import Image from 'next/image'
import { suitLounge } from '@/content/home'
import { nb } from '@/lib/text'
import { revealDelay } from '@/lib/motion'
import { BookingLink } from '@/components/ui/BookingLink'
import { buttonInverse } from '@/components/ui/button-styles'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { ArrowRight } from '@/components/ui/icons'

/**
 * Section 4 — Tuxedo & Suit Lounge (F4, USP khu riêng cho chú rể).
 * Khối nền ink, chữ ngà: cảm giác nam tính, tách biệt phần cô dâu (REQUIREMENTS mục 7).
 * Chữ phụ dùng cement-light (12.6:1), caption dùng cement (5.6:1), focus ring màu ngà.
 */
export function SuitLounge() {
  return (
    <section id="suit-lounge" className="bg-ink py-18 text-ivory lg:py-28 [&_:focus-visible]:outline-ivory">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Cụm ảnh lồng nhau */}
        <div className="relative lg:col-span-6">
          <div data-reveal="up" className="relative mr-[18%] aspect-[4/5] overflow-hidden">
            <div className="reveal-zoom absolute inset-0">
              <Image
                src={suitLounge.main.src}
                alt={suitLounge.main.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 82vw"
                className="object-cover"
                style={{ objectPosition: suitLounge.main.position }}
              />
            </div>
          </div>
          <figure
            data-reveal="up"
            style={revealDelay(220)}
            className="absolute right-0 bottom-[-6%] w-[42%] border-[6px] border-ink bg-ink sm:border-8"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={suitLounge.detail.src}
                alt={suitLounge.detail.alt}
                fill
                sizes="(min-width: 1024px) 18vw, 40vw"
                className="object-cover"
                style={{ objectPosition: suitLounge.detail.position }}
              />
            </div>
          </figure>
        </div>

        {/* Nội dung */}
        <div className="mt-10 lg:col-span-5 lg:col-start-8 lg:mt-0">
          <Eyebrow tone="light">
            {suitLounge.eyebrow}
          </Eyebrow>
          <h2
            data-reveal="blur"
            style={revealDelay(80)}
            className="font-serif text-[2.6rem] leading-[1.02] font-light sm:text-[3.4rem] lg:text-[min(4.2rem,5vw)]"
          >
            Tuxedo <em className="italic">&amp;</em> Suit&nbsp;Lounge
          </h2>
          <p
            data-reveal="up"
            style={revealDelay(160)}
            className="mt-8 max-w-[34rem] text-[0.95rem] leading-[1.8] text-cement-light lg:mt-10 lg:text-base"
          >
            {nb(suitLounge.body)}
          </p>

          <ul className="mt-8 grid grid-cols-4 gap-3 sm:gap-4 lg:mt-10">
            {suitLounge.categories.map((c, i) => (
              <li key={c.name} data-reveal="up" style={revealDelay(220 + i * 80)}>
                <div className="relative aspect-[3/4] overflow-hidden bg-ivory/5">
                  <Image
                    src={c.image.src}
                    alt={c.image.alt}
                    fill
                    sizes="(min-width: 1024px) 9vw, 22vw"
                    className="object-cover"
                    style={{ objectPosition: c.image.position }}
                  />
                </div>
                <p className="mt-2.5 text-[0.85rem] text-ivory/90">{c.name}</p>
              </li>
            ))}
          </ul>

          <div data-reveal="up" style={revealDelay(300)} className="mt-10 lg:mt-12">
            <BookingLink need="Tuxedo & Suit" className={`${buttonInverse} w-full sm:w-auto`}>
              Đặt lịch thử đồ cho chú rể
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />
            </BookingLink>
          </div>
        </div>
      </div>
    </section>
  )
}
