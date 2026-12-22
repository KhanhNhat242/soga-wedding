import Image from 'next/image'
import { hero } from '@/content/home'
import { siteConfig } from '@/lib/site-config'
import { heroDelay } from '@/lib/motion'
import { nb } from '@/lib/text'
import { BookingLink } from '@/components/ui/BookingLink'
import { buttonGhost, buttonOutline, buttonPrimary } from '@/components/ui/button-styles'
import { ArrowRight } from '@/components/ui/icons'

/**
 * Section 1 — Hero: vừa khít 1 màn hình (trừ header), bố cục bất đối xứng 45% chữ / 55% ảnh.
 * Một ảnh lớn, một slogan, hai nút. Không trang trí thêm (REQUIREMENTS mục 7, chống AI slop).
 * Mobile & tablet: ảnh trên (co giãn theo chiều cao còn lại), chữ dưới.
 */
export function Hero() {
  return (
    <section
      id="top"
      aria-label="Giới thiệu SOGA Wedding"
      className="relative flex h-[calc(100svh-4.5rem)] min-h-[36rem] flex-col bg-ivory lg:grid lg:h-[calc(100svh-5rem)] lg:min-h-[38rem] lg:grid-cols-2 xl:grid-cols-[45fr_55fr]"
    >
      {/* ---------- Ảnh ---------- */}
      <div className="relative min-h-[14rem] flex-1 overflow-hidden lg:order-2 lg:h-full">
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          preload
          fetchPriority="high"
          quality={85}
          sizes="(min-width: 1280px) 55vw, (min-width: 1024px) 50vw, 100vw"
          className="hero-settle object-cover"
          style={{ objectPosition: hero.image.position }}
        />
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/45 via-ink/0 to-ink/0" />

        {/* Chú thích ảnh: tên concept thật của ảnh */}
        <p
          className="hero-fade absolute bottom-5 left-5 text-[0.8rem] text-ivory sm:bottom-8 sm:left-8 lg:bottom-10 lg:left-10"
          style={heroDelay(700)}
        >
          <span className="font-serif text-[1.15rem] italic">Concrete Silence</span>
          <span className="opacity-85">
            {' '}
            — {siteConfig.collection.name} {siteConfig.collection.season}
          </span>
        </p>


      </div>

      {/* ---------- Chữ ---------- */}
      <div className="relative flex flex-col justify-center px-5 pt-7 pb-9 sm:px-8 sm:pt-9 sm:pb-12 lg:order-1 lg:justify-between lg:py-[5.5rem] lg:pr-12 lg:pl-[max(3rem,calc((100vw-var(--container-max))/2+3rem))] xl:pr-16 xl:pl-[max(4rem,calc((100vw-var(--container-max))/2+4rem))]">
        <p className="hero-rise eyebrow" style={heroDelay(100)}>
          {nb(hero.eyebrow)}
        </p>

        <div className="mt-4 lg:mt-0">
          <h1
            className="hero-rise font-serif text-[2.9rem] leading-[0.98] font-light sm:text-[4.2rem] lg:text-[min(5.4rem,10.5vh,6.4vw)] xl:text-[min(6.2rem,11vh,6.4vw)]"
            style={heroDelay(220)}
          >
            <span className="block">Điểm chạm</span>
            <span className="block">
              của sự <em className="font-light italic">tinh&nbsp;tế</em>
            </span>
          </h1>

          <p
            className="hero-rise mt-4 max-w-[26rem] text-[0.92rem] leading-[1.7] text-cement-deep sm:text-base lg:mt-7"
            style={heroDelay(360)}
          >
            {nb(hero.lead)}
          </p>

          <div className="hero-rise mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-10 lg:gap-x-4 xl:gap-x-6" style={heroDelay(480)}>
            <BookingLink className={`${buttonPrimary} px-6 sm:px-7 lg:px-5 xl:px-7`}>
              Đặt lịch tư vấn
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />
            </BookingLink>
            <a href="#bo-suu-tap" className={`${buttonOutline} lg:px-5 xl:px-7 max-sm:hidden`}>
              Xem bộ sưu tập
            </a>
            <a href="#bo-suu-tap" className={`${buttonGhost} sm:hidden`}>
              Xem bộ sưu tập
            </a>
          </div>
        </div>

        {/* Thông tin nhanh — desktop */}
        <div className="hero-fade hidden lg:block" style={heroDelay(700)}>
          <dl className="flex gap-8 text-[0.8rem] whitespace-nowrap xl:gap-10">
            <div className="flex flex-col gap-1.5">
              <dt className="eyebrow">Showroom</dt>
              <dd className="text-ink/85">{siteConfig.address.full}</dd>
            </div>
            <div className="flex flex-col gap-1.5">
              <dt className="eyebrow">Hotline / Zalo</dt>
              <dd>
                <a href={siteConfig.phone.tel} className="text-ink/85 hover:text-ink">
                  {siteConfig.phone.display}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
