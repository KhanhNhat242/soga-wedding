import Image from 'next/image'
import { navItems } from '@/content/home'
import { siteConfig } from '@/lib/site-config'
import { nb } from '@/lib/text'
import { BookingLink } from '@/components/ui/BookingLink'
import { buttonOutlineLight } from '@/components/ui/button-styles'

/** Section 9 — Footer nền ink, logo bản chữ sáng. */
export function Footer() {
  return (
    <footer className="bg-ink py-12 text-ivory lg:py-16">
      <div className="container-x">
        <div className="grid gap-10 border-b border-ivory/15 pb-10 lg:grid-cols-12 lg:gap-8 lg:pb-14">
          <div className="lg:col-span-5">
            <Image
              src="/images/brand/logo-full-light.png"
              alt="SOGA Wedding"
              width={1215}
              height={1571}
              className="h-24 w-auto lg:h-28"
            />
            <p className="mt-7 max-w-[26rem] text-[0.92rem] leading-[1.8] text-ivory/70">
              {nb(
                `${siteConfig.name}, studio ảnh cưới tại ${siteConfig.address.full}. Chụp ảnh cưới theo bộ sưu tập, váy cưới, tuxedo cho chú rể và makeup ngày cưới.`,
              )}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="text-[0.65rem] tracking-[0.28em] text-ivory/50 uppercase">Khám phá</p>
              <ul className="mt-4 flex flex-col gap-2.5 text-[0.9rem]">
                {navItems.map((n) => (
                  <li key={n.href}>
                    <a href={n.href} className="text-ivory/80 transition-colors hover:text-ivory">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[0.65rem] tracking-[0.28em] text-ivory/50 uppercase">Liên hệ</p>
              <ul className="mt-4 flex flex-col gap-2.5 text-[0.9rem]">
                <li>
                  <a href={siteConfig.phone.tel} className="text-ivory/80 hover:text-ivory">
                    Hotline {siteConfig.phone.display}
                  </a>
                </li>
                <li>
                  <a href={siteConfig.links.zalo} target="_blank" rel="noopener noreferrer" className="text-ivory/80 hover:text-ivory">
                    Zalo
                  </a>
                </li>
                <li>
                  <a href={siteConfig.links.messenger} target="_blank" rel="noopener noreferrer" className="text-ivory/80 hover:text-ivory">
                    Messenger
                  </a>
                </li>
                <li>
                  <a href={siteConfig.links.facebook} target="_blank" rel="noopener noreferrer" className="text-ivory/80 hover:text-ivory">
                    Facebook
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="text-[0.65rem] tracking-[0.28em] text-ivory/50 uppercase">Showroom</p>
              <address className="mt-4 text-[0.9rem] leading-[1.7] text-ivory/80 not-italic">
                <a href={siteConfig.links.maps} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">
                  {nb(siteConfig.address.full)}
                </a>
              </address>
              <BookingLink className={`${buttonOutlineLight} mt-6 h-11 px-5`}>Đặt lịch</BookingLink>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-6 text-[0.75rem] text-ivory/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.legalName}
          </p>
          <p className="tracking-[0.2em] uppercase">
            {siteConfig.collection.name} · {siteConfig.collection.season}
          </p>
        </div>
      </div>
    </footer>
  )
}
