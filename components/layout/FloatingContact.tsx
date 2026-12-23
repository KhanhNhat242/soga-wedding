'use client'

import { useEffect, useState } from 'react'
import { siteConfig } from '@/lib/site-config'
import { BOOKING_ANCHOR } from '@/lib/booking'
import { MessengerIcon, PhoneIcon, ZaloIcon } from '@/components/ui/icons'

const items = [
  { label: `Gọi hotline ${siteConfig.phone.display}`, href: siteConfig.phone.tel, Icon: PhoneIcon, external: false },
  { label: 'Nhắn Zalo cho SOGA', href: siteConfig.links.zalo, Icon: ZaloIcon, external: true },
  { label: 'Nhắn Messenger cho SOGA', href: siteConfig.links.messenger, Icon: MessengerIcon, external: true },
]

/**
 * F2 — cụm nút liên hệ nổi. Trên mobile/tablet tự ẩn khi hero (đã có CTA riêng), carousel Dịch vụ
 * (ghim cả màn hình, có nút "Nhận tư vấn" riêng) hoặc form đặt lịch đang hiển thị,
 * để không che chữ và nút gửi form (RULES R6).
 */
export function FloatingContact() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('top')
    const form = document.getElementById(BOOKING_ANCHOR)
    const services = document.getElementById('dich-vu')
    const mq = window.matchMedia('(min-width: 64rem)')
    const visible = new Map<Element, boolean>()
    const update = () => setHidden(!mq.matches && [...visible.values()].some(Boolean))
    const heroIo = new IntersectionObserver(([e]) => (visible.set(e.target, e.intersectionRatio > 0.4), update()), {
      threshold: [0, 0.4, 1],
    })
    const formIo = new IntersectionObserver(([e]) => (visible.set(e.target, e.isIntersecting), update()), {
      threshold: 0.15,
    })
    // Carousel Dịch vụ: chỉ tính khi section phủ dải giữa màn hình (đang ghim).
    const servicesIo = new IntersectionObserver(([e]) => (visible.set(e.target, e.isIntersecting), update()), {
      rootMargin: '-45% 0px -45% 0px',
    })
    if (hero) heroIo.observe(hero)
    if (form) formIo.observe(form)
    if (services) servicesIo.observe(services)
    mq.addEventListener('change', update)
    return () => {
      heroIo.disconnect()
      formIo.disconnect()
      servicesIo.disconnect()
      mq.removeEventListener('change', update)
    }
  }, [])

  return (
    <div
      className={`fixed right-4 z-40 flex flex-col gap-2.5 transition-[opacity,transform] duration-500 sm:right-6 lg:right-8 ${
        hidden ? 'pointer-events-none translate-y-4 opacity-0' : 'opacity-100'
      }`}
      style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom))' }}
    >
      {items.map(({ label, href, Icon, external }, i) => (
        <a
          key={href}
          href={href}
          aria-label={label}
          title={label}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className={`flex h-12 w-12 items-center justify-center rounded-full border transition-colors duration-300 ${
            i === 0
              ? 'border-ivory/35 bg-ink text-ivory hover:bg-[#2a2a2a]' // viền ngà mảnh để vẫn thấy nút khi nằm trên khối ink (Suit Lounge, footer)
              : 'border-cement-light bg-paper/95 text-ink backdrop-blur hover:border-ink'
          }`}
        >
          <Icon className="h-5 w-5" />
        </a>
      ))}
    </div>
  )
}
