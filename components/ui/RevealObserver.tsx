'use client'

import { useEffect } from 'react'

const SELECTOR = '[data-reveal]:not(.is-revealed)'

/**
 * Gắn class `is-revealed` cho phần tử [data-reveal] khi lọt vào khung nhìn (hiện 1 lần, nhẹ nhàng).
 * Dùng thêm MutationObserver vì nội dung trang có thể được gắn vào DOM sau (Suspense / streaming).
 */
export function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            io.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )

    const observed = new WeakSet<Element>()
    const scan = () => {
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (observed.has(el)) return
        observed.add(el)
        io.observe(el)
      })
    }

    scan()
    const mo = new MutationObserver(scan)
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      mo.disconnect()
      io.disconnect()
    }
  }, [])

  return null
}
