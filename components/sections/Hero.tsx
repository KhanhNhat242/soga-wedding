import type { CSSProperties } from 'react'
import Image from 'next/image'
import { hero } from '@/content/home'
import { siteConfig } from '@/lib/site-config'
import { heroDelay } from '@/lib/motion'
import { nb } from '@/lib/text'
import { BookingLink } from '@/components/ui/BookingLink'
import { buttonInverse, buttonOutlineLight } from '@/components/ui/button-styles'
import { ArrowRight } from '@/components/ui/icons'
import { ShinyText } from '@/components/ui/ShinyText'
import { EchoText } from '@/components/ui/EchoText'

/** Cấu hình gốc EchoText (React Bits) cho slogan; tint lấy token `echo` = #7DD3FC. */
const sloganEcho = {
  echoes: 12,
  lag: 0.24,
  offset: 36,
  direction: 'right',
  fade: 0.72,
  blur: 3,
  tint: 'var(--color-echo)',
  echoStyle: 'solid',
  echoScale: 1,
  mode: 'both',
  trail: 'pointer',
  clickBurst: true,
  cursorRadius: 320,
  duration: 900,
  ease: 'ease-out',
  fontSize: 'clamp(3rem, 9vw, 7rem)',
  fontWeight: 800,
} as const

/**
 * Section 1 — Hero: vừa khít 1 màn hình, desktop tối đa 58rem (màn lớn co theo tỉ lệ như các section khác,
 * vì rem phóng theo chiều rộng từ 1920px). Kéo lên nằm dưới header trong suốt (REQUIREMENTS mục 12).
 * Ảnh cầu thang làm nền toàn khung; cặp đôi trong ảnh nằm giữa đóng vai nhân vật chính.
 * Desktop: chữ bên trái · khoảng trống giữa cho cặp đôi · 2 ảnh khung trắng so le bên phải.
 * Mobile & tablet: ảnh nền phủ kín, chữ nằm dưới trên lớp phủ ink; ảnh khung ẩn.
 * Chữ trên nền tối dùng màu ngà, chữ phụ cement-light, focus ring ngà (RULES R6).
 */
export function Hero() {
  return (
    <section
      id="top"
      aria-label="Giới thiệu SOGA Wedding"
      className="relative isolate -mt-18 h-svh min-h-[40.5rem] overflow-hidden bg-ink text-ivory lg:-mt-20 lg:h-[min(100svh,58rem)] lg:min-h-[43rem] [&_:focus-visible]:outline-ivory"
    >
      {/* ---------- Ảnh nền ---------- */}
      <Image
        src={hero.background.src}
        alt={hero.background.alt}
        fill
        preload
        fetchPriority="high"
        quality={85}
        sizes="100vw"
        // Desktop dùng vị trí riêng để cặp đôi rơi vào cột giữa, không bị chữ đè
        className="hero-settle -z-10 object-cover object-(--pos) lg:object-(--pos-lg)"
        style={
          {
            '--pos': hero.background.position,
            '--pos-lg': hero.background.positionLg,
          } as CSSProperties
        }
      />
      {/* Lớp phủ: giữ tông gốc ở cặp đôi, tối nhẹ dần sang hai bên (xem .hero-vignette) */}
      <div aria-hidden className="hero-vignette absolute inset-0 -z-10" />
      {/* Dải tối phía trên: để logo và menu chữ ngà của header trong suốt đạt tương phản */}
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-44 bg-linear-to-b from-ink/70 via-ink/35 to-transparent lg:h-52" />

      <div className="container-x grid h-full grid-cols-1 pt-18 lg:pt-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,3fr)_minmax(0,4fr)] lg:gap-8">
        {/* ---------- Chữ ---------- */}
        <div className="flex flex-col justify-end pb-10 sm:pb-14 lg:justify-between lg:py-[5.5rem]">
          <p className="hero-rise eyebrow text-cement-light! max-lg:hidden" style={heroDelay(100)}>
            {nb(hero.eyebrow)}
          </p>

          <div>
            <p className="hero-rise eyebrow text-cement-light! lg:hidden" style={heroDelay(100)}>
              {nb(hero.eyebrow)}
            </p>
            <h1
              className="hero-rise mt-4 font-serif text-[2.9rem] leading-[0.98] font-light sm:text-[4.2rem] lg:mt-0 lg:text-[min(5.4rem,10.5vh,5.6vw)] xl:text-[min(6rem,11vh,5.4vw)]"
              style={heroDelay(220)}
            >
              {/* EchoText đúng cấu hình gốc React Bits, mỗi dòng một bản vì CSS gốc không xuống dòng (REQUIREMENTS mục 12) */}
              <span className="block">
                <EchoText text="Điểm chạm" {...sloganEcho} />
              </span>
              <span className="block">
                <EchoText text="của sự tinh tế" {...sloganEcho} />
              </span>
            </h1>

            <p
              className="hero-rise mt-4 max-w-[26rem] text-[0.92rem] leading-[1.7] text-cement-light sm:text-base lg:mt-7"
              style={heroDelay(360)}
            >
              <ShinyText text={nb(hero.lead)} />
            </p>

            <div
              className="hero-rise mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 lg:mt-10 xl:gap-x-5"
              style={heroDelay(480)}
            >
              <BookingLink className={`${buttonInverse} px-6 sm:px-7 lg:px-5 xl:px-7`}>
                Đặt lịch tư vấn
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />
              </BookingLink>
              <a href="#bo-suu-tap" className={`${buttonOutlineLight} lg:px-5 xl:px-7`}>
                Xem bộ sưu tập
              </a>
            </div>
          </div>
        </div>

        {/* Cột giữa để trống: cặp đôi trong ảnh nền */}
        <div aria-hidden className="hidden lg:block" />

        {/* ---------- 2 ảnh khung trắng so le (desktop) ---------- */}
        <div className="hidden items-center lg:flex">
          <div className="grid w-full grid-cols-2 items-start gap-4 xl:gap-6">
            {hero.frames.map((frame, i) => (
              <a
                key={frame.concept}
                href="#bo-suu-tap"
                aria-label={`Xem concept ${frame.concept}`}
                className={`hero-rise group block ${i === 0 ? 'mt-[min(7rem,12vh)]' : ''}`}
                style={heroDelay(560 + i * 140)}
              >
                {/* Trôi bồng bềnh: đặt ở figure để không đè transform của .hero-rise trên thẻ a */}
                <figure
                  className="hero-float"
                  style={
                    {
                      '--float-dur': i === 0 ? '6.5s' : '7.4s',
                      '--float-delay': i === 0 ? '1.6s' : '2.4s',
                    } as CSSProperties
                  }
                >
                  <div className="relative aspect-[3/4] overflow-hidden border-[5px] border-paper bg-paper xl:border-[6px]">
                    <Image
                      src={frame.photo.src}
                      alt={frame.photo.alt}
                      fill
                      sizes="(min-width: 1280px) 16vw, 18vw"
                      className="object-cover transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.03]"
                      style={{ objectPosition: frame.photo.position }}
                    />
                  </div>
                  <figcaption className="mt-3 font-serif text-[1.05rem] text-ivory italic xl:text-[1.2rem]">
                    {frame.concept}
                  </figcaption>
                </figure>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
