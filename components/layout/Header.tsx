'use client'

import { useEffect, useRef, useState } from 'react'
import { Logo } from '@/components/ui/Logo'
import { BookingLink } from '@/components/ui/BookingLink'
import { buttonInverse, buttonPrimary } from '@/components/ui/button-styles'
import { navItems } from '@/content/home'
import { siteConfig } from '@/lib/site-config'

/**
 * Header dính trên cùng (REQUIREMENTS mục 9.2, mục 12).
 * Trong phạm vi hero: logo sáng, chữ ngà, focus ring ngà (RULES R6). Ở đầu trang thì trong suốt hẳn;
 * đã cuộn mà còn trong hero thì kính tối mờ (ink/55 + blur) để nội dung hero không lẫn vào header.
 * Qua hết hero: nền ngà mờ kính, chữ ink. Đổi bằng chuyển màu mờ dần, logo hai bản chuyển mờ qua lại.
 */
export function Header() {
  const headerRef = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)
  // Mặc định true: trang luôn tải ở đầu (hero), tránh nháy nền ngà trước khi đo
  const [overHero, setOverHero] = useState(true)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('top')
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      const header = headerRef.current
      setOverHero(Boolean(hero && header && hero.getBoundingClientRect().bottom > header.offsetHeight))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)
  const light = overHero && !open

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-700 ease-[var(--ease-soft)] ${
        light
          ? // Đầu trang: trong suốt hẳn. Đã cuộn nhưng còn trong hero: kính tối mờ để nội dung hero
            // trôi bên dưới không lẫn vào logo/menu, vẫn hoà tông tối của hero.
            `[&_:focus-visible]:outline-ivory ${
              scrolled ? 'border-ivory/10 bg-ink/55 backdrop-blur-md' : 'border-transparent bg-transparent'
            }`
          : scrolled || open
            ? 'glass-panel border-cement-light'
            : 'border-transparent bg-ivory'
      }`}
    >
      <div className="container-x flex h-18 items-center justify-between gap-6 lg:h-20">
        <a href="#top" aria-label="SOGA Wedding — về đầu trang" onClick={close} className="shrink-0">
          <span className="relative block">
            <Logo className={`transition-opacity duration-700 ease-[var(--ease-soft)] ${light ? 'opacity-0' : 'opacity-100'}`} />
            <Logo
              tone="light"
              className={`absolute inset-0 transition-opacity duration-700 ease-[var(--ease-soft)] ${light ? 'opacity-100' : 'opacity-0'}`}
            />
          </span>
        </a>

        <nav aria-label="Điều hướng chính" className="hidden lg:block">
          <ul className="flex items-center gap-7 xl:gap-10">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`text-[0.8rem] tracking-[0.06em] transition-colors duration-700 ease-[var(--ease-soft)] ${
                    light ? 'text-ivory/90 hover:text-ivory' : 'text-ink/80 hover:text-ink'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <BookingLink className={`${light ? buttonInverse : buttonPrimary} h-11 px-6 duration-700! max-sm:hidden`}>
            Đặt lịch
          </BookingLink>
          <button
            type="button"
            className="relative -mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
            aria-label={open ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`absolute h-px w-6 transition-[transform,background-color] duration-500 ${open ? 'rotate-45' : '-translate-y-1'} ${light ? 'bg-ivory' : 'bg-ink'}`}
            />
            <span
              className={`absolute h-px w-6 transition-[transform,background-color] duration-500 ${open ? '-rotate-45' : 'translate-y-1'} ${light ? 'bg-ivory' : 'bg-ink'}`}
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
