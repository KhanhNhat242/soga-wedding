'use client'

import { useEffect, useState } from 'react'
import { Logo } from '@/components/ui/Logo'
import { BookingLink } from '@/components/ui/BookingLink'
import { buttonPrimary } from '@/components/ui/button-styles'
import { navItems } from '@/content/home'
import { siteConfig } from '@/lib/site-config'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color] duration-500 ${
        scrolled || open ? 'glass-panel border-cement-light' : 'border-transparent bg-ivory'
      }`}
    >
      <div className="container-x flex h-18 items-center justify-between gap-6 lg:h-20">
        <a href="#top" aria-label="SOGA Wedding — về đầu trang" onClick={close} className="shrink-0">
          <Logo />
        </a>

        <nav aria-label="Điều hướng chính" className="hidden lg:block">
          <ul className="flex items-center gap-7 xl:gap-10">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-[0.8rem] tracking-[0.06em] text-ink/80 transition-colors hover:text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <BookingLink className={`${buttonPrimary} h-11 px-6 max-sm:hidden`}>Đặt lịch</BookingLink>
          <button
            type="button"
            className="relative -mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
            aria-label={open ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`absolute h-px w-6 bg-ink transition-transform duration-500 ${open ? 'rotate-45' : '-translate-y-1'}`}
            />
            <span
              className={`absolute h-px w-6 bg-ink transition-transform duration-500 ${open ? '-rotate-45' : 'translate-y-1'}`}
            />
          </button>
        </div>
      </div>

      {/* Menu mobile toàn màn hình */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-18 bottom-0 z-40 flex flex-col bg-ivory transition-[opacity,visibility] duration-500 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <nav aria-label="Điều hướng di động" className="container-x flex flex-1 flex-col justify-center">
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.href} className="border-b border-cement-light first:border-t">
                <a
                  href={item.href}
                  onClick={close}
                  className="block py-4 font-serif text-[2rem] leading-tight font-light"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="container-x flex flex-col gap-4 pb-10">
          <BookingLink className={`${buttonPrimary} w-full`} onNavigate={close}>
            Đặt lịch tư vấn
          </BookingLink>
          <a href={siteConfig.phone.tel} className="text-center text-sm text-cement-deep">
            Hotline / Zalo {siteConfig.phone.display}
          </a>
        </div>
      </div>
    </header>
  )
}
