import Image from 'next/image'
import { services } from '@/content/home'
import { nb } from '@/lib/text'
import { revealDelay } from '@/lib/motion'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { BookingLink } from '@/components/ui/BookingLink'
import { buttonGhost } from '@/components/ui/button-styles'

/**
 * Section 3 — 5 dịch vụ chính (REQUIREMENTS mục 6). Nền cream.
 * Trình bày như mục lục tạp chí: mỗi dịch vụ một hàng, ngăn bằng đường kẻ mảnh.
 * Không dùng lưới thẻ giống hệt nhau (REQUIREMENTS mục 7, chống AI slop).
 */
export function Services() {
  return (
    <section id="dich-vu" className="bg-cream py-16 lg:py-26">
      <div className="container-x">
        <SectionHeading
          title="Dịch vụ tại SOGA"
          intro={<p>{nb('Báo giá được SOGA tư vấn riêng theo nhu cầu và ngày cưới của từng cặp đôi.')}</p>}
        />

        <ol className="border-t border-ink/20">
          {services.map((s, i) => (
            <li
              key={s.name}
              data-reveal="up"
              style={revealDelay(i * 60)}
              className="grid grid-cols-[5.5rem_1fr] gap-x-5 gap-y-3 border-b border-ink/20 py-6 sm:grid-cols-[7rem_1fr] sm:gap-x-8 lg:grid-cols-12 lg:items-center lg:gap-x-8 lg:py-7"
            >
              <div className="relative row-span-3 aspect-[3/4] overflow-hidden bg-cement-light/40 lg:col-span-2 lg:row-span-1">
                <Image
                  src={s.image.src}
                  alt={s.image.alt}
                  fill
                  sizes="(min-width: 1024px) 12vw, 7rem"
                  className="object-cover"
                  style={{ objectPosition: s.image.position }}
                />
              </div>
              <h3 className="self-end font-serif text-[1.6rem] leading-[1.1] font-light sm:text-[2rem] lg:col-span-4 lg:self-center lg:text-[min(2.5rem,2.9vw)]">
                {nb(s.name)}
              </h3>
              <p className="text-[0.92rem] leading-[1.7] text-cement-deep lg:col-span-4">{nb(s.description)}</p>
              <BookingLink need={s.need} className={`${buttonGhost} self-start lg:col-span-2 lg:justify-self-end lg:self-center`}>
                Nhận tư vấn
              </BookingLink>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
