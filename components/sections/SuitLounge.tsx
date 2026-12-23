import Image from 'next/image'
import { suitLounge } from '@/content/home'
import { nb } from '@/lib/text'
import { revealDelay } from '@/lib/motion'
import { BookingLink } from '@/components/ui/BookingLink'
import { buttonInverse } from '@/components/ui/button-styles'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { ArrowRight } from '@/components/ui/icons'
import { SuitStrip } from './SuitStrip'

/**
 * Section 4 — Tuxedo & Suit Lounge (F4, USP khu riêng cho chú rể). Khối nền ink, chữ ngà (REQUIREMENTS mục 7).
 * Bố cục (mục 9.1, nhật ký mục 12): dải ảnh dọc tự cuộn bên trái; bên phải là tiêu đề, đoạn dẫn, nút đặt lịch
 * và hàng 3 thẻ ảnh lớn — thẻ được hover giãn ngang và hiện mô tả (CSS .suit-card-*, app/globals.css).
 * Chữ phụ dùng cement-light, focus ring màu ngà.
 */
export function SuitLounge() {
  return (
    <section id="suit-lounge" className="bg-ink py-18 text-ivory lg:py-28 [&_:focus-visible]:outline-ivory">
      <div className="container-x grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,4.4fr)] lg:gap-10 xl:gap-12">
        {/* Dải ảnh tự cuộn: desktop là cột trái cao bằng phần nội dung */}
        <div data-reveal="up" className="relative order-last min-w-0 lg:order-none">
          <SuitStrip photos={suitLounge.strip} />
        </div>

        <div className="min-w-0">
          <header className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-7">
              <h2
                data-reveal="up"
                style={revealDelay(80)}
                className="font-serif text-[2.6rem] leading-[1.02] font-light sm:text-[3.4rem] lg:text-[min(4.2rem,4.6vw)]"
              >
                Tuxedo <em className="italic">&amp;</em> Suit&nbsp;Lounge
              </h2>
            </div>
            <div data-reveal="up" style={revealDelay(160)} className="lg:col-span-5 lg:pb-2">
              <p className="max-w-[30rem] text-[0.95rem] leading-[1.8] text-cement-light">{nb(suitLounge.body)}</p>
              <BookingLink need="Tuxedo & Suit" className={`${buttonInverse} mt-6 w-full sm:w-auto`}>
                Đặt lịch thử đồ cho chú rể
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />
              </BookingLink>
            </div>
          </header>

          {/* Hàng 3 thẻ: mobile vuốt ngang; từ 768px thẻ được hover giãn rộng */}
          <ul
            data-reveal="up"
            style={revealDelay(220)}
            className="suit-cards no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 sm:-mx-8 sm:px-8 md:mx-0 md:h-[clamp(26rem,60svh,40rem)] md:snap-none md:gap-4 md:overflow-visible md:px-0 lg:mt-12"
          >
            {suitLounge.features.map((f) => (
              <li
                key={f.name}
                className="suit-card relative aspect-[3/4] w-[78%] shrink-0 snap-start overflow-hidden bg-ivory/5 md:aspect-auto md:w-auto"
              >
                <Image
                  src={f.image.src}
                  alt={f.image.alt}
                  fill
                  sizes="(min-width: 1024px) 45vw, (min-width: 768px) 55vw, 78vw"
                  className="suit-card-img object-cover"
                  style={{ objectPosition: f.image.position }}
                />
                {/* Lớp phủ ink phía dưới để chữ ngà đạt tương phản AA */}
                <div aria-hidden className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-ink/90 via-ink/45 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 lg:p-7">
                  <h3 className="font-serif text-[1.7rem] leading-[1.1] font-light lg:text-[2rem]">{nb(f.name)}</h3>
                  <div className="suit-card-desc grid">
                    <div className="overflow-hidden">
                      <p className="mt-2 w-[min(24rem,64vw)] text-[0.9rem] leading-[1.7] text-cement-light md:w-[min(24rem,30vw)]">
                        {nb(f.description)}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
