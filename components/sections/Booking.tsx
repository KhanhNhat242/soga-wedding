import Image from 'next/image'
import { booking } from '@/content/home'
import { siteConfig } from '@/lib/site-config'
import { BOOKING_ANCHOR } from '@/lib/booking'
import { nb } from '@/lib/text'
import { revealDelay } from '@/lib/motion'
import { BookingForm } from '@/components/booking/BookingForm'

/** Section 8 — Form đặt lịch rút gọn (F1). Nền paper. */
export function Booking() {
  return (
    <section id={BOOKING_ANCHOR} className="border-t border-cement-light/60 bg-paper py-18 lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Ảnh — desktop */}
        <div data-reveal="up" className="relative hidden lg:col-span-5 lg:block">
          <div className="relative h-full min-h-[36rem] overflow-hidden">
            <div className="reveal-zoom absolute inset-0">
              <Image
                src={booking.image.src}
                alt={booking.image.alt}
                fill
                sizes="40vw"
                className="object-cover"
                style={{ objectPosition: booking.image.position }}
              />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 bg-paper py-6 pr-8 pl-0">
            <p className="eyebrow">Cần tư vấn nhanh?</p>
            <a href={siteConfig.phone.tel} className="mt-2 block font-serif text-[1.9rem] leading-none font-light">
              {siteConfig.phone.display}
            </a>
          </div>
        </div>

        {/* Nội dung + form */}
        <div className="lg:col-span-6 lg:col-start-7">
          
          <h2
            data-reveal="blur"
            style={revealDelay(80)}
            className="font-serif text-[2.35rem] leading-[1.06] font-light sm:text-5xl lg:text-[3.5rem]"
          >
            {nb('Đặt lịch tư vấn')}
          </h2>
          <p
            data-reveal="up"
            style={revealDelay(140)}
            className="mt-5 mb-8 max-w-[34rem] text-[0.95rem] leading-[1.75] text-cement-deep lg:mb-12 lg:text-base"
          >
            {nb('Hẹn buổi tư vấn hoặc thử váy tại showroom. SOGA khuyến khích các cặp đôi đặt lịch sớm và sẽ liên hệ lại với hai bạn.')}
          </p>
          <div data-reveal="up" style={revealDelay(200)} className="relative">
            <BookingForm />
          </div>
        </div>
      </div>
    </section>
  )
}
