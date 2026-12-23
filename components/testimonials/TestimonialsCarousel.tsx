'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { Testimonial } from '@/content/home'
import { nb } from '@/lib/text'
import { ChevronIcon, PauseIcon, PlayIcon } from '@/components/ui/icons'

/** Tốc độ trôi (px/giây). 11 card ≈ 4.000px → một vòng hơn 2 phút, đúng mức "chậm" của RULES R4. */
const SPEED = 28
/** Bề rộng con trượt của thanh tiến trình (tỉ lệ), ngắn như ảnh mẫu. */
const THUMB = 0.14
/** Sau khi người dùng bấm mũi tên / vuốt / cuộn, chờ bấy lâu rồi mới trôi tiếp. */
const RESUME_AFTER = 3500

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'
const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia(REDUCED_QUERY)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

/** Khoảng cách từ card đầu tới bản sao của nó = độ dài một vòng. */
function loopLength(list: HTMLElement, n: number) {
  const first = list.children[0] as HTMLElement | undefined
  const clone = list.children[n] as HTMLElement | undefined
  return first && clone ? clone.offsetLeft - first.offsetLeft : 0
}

/** Dấu ngoặc kép vẽ bằng SVG để chủ động kích thước (glyph của font serif quá nhỏ so với ảnh mẫu). */
function QuoteMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 48" fill="currentColor" className={className} aria-hidden>
      <path d="M0 48V28C0 12 8 3 24 0l3 6C17 9 13 15 13 22h11v26H0Zm36 0V28C36 12 44 3 60 0l3 6c-10 3-14 9-14 16h11v26H36Z" />
    </svg>
  )
}

function formatMonth(date: string) {
  const [y, m] = date.split('-')
  return `tháng ${Number(m)}/${y}`
}

/**
 * Carousel feedback (F6, REQUIREMENTS mục 12 / RULES R4).
 * Hàng card trôi chậm từ phải sang trái bằng scrollLeft (không dùng animation CSS) để vuốt tay,
 * mũi tên và thanh tiến trình dùng chung một vị trí. Danh sách nhân đôi để vòng lặp liền mạch;
 * bản sao ẩn với trình đọc màn hình.
 * Dừng khi: hover / focus vào hàng card, bấm nút tạm dừng, ra khỏi khung nhìn, prefers-reduced-motion.
 */
export function TestimonialsCarousel({ items }: { items: Testimonial[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const thumbRef = useRef<HTMLSpanElement>(null)
  const hoverRef = useRef(false)
  const holdUntilRef = useRef(0)
  const [paused, setPaused] = useState(false)
  const reduced = useSyncExternalStore(subscribeReduced, () => window.matchMedia(REDUCED_QUERY).matches, () => false)
  const n = items.length

  useEffect(() => {
    const el = scrollerRef.current
    const list = listRef.current
    if (!el || !list) return

    let half = loopLength(list, n)
    let visible = true
    let pos = el.scrollLeft
    let last = pos
    let prev = 0
    let raf = 0

    const sizeThumb = () => {
      half = loopLength(list, n)
      if (thumbRef.current && half > 0) {
        thumbRef.current.style.width = `${THUMB * 100}%`
      }
    }
    sizeThumb()
    const ro = new ResizeObserver(sizeThumb)
    ro.observe(el)

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    io.observe(el)

    const tick = (t: number) => {
      const dt = prev ? Math.min(t - prev, 64) : 0
      prev = t
      // Người dùng (hoặc mũi tên) vừa cuộn: lấy vị trí thật làm mốc
      if (Math.abs(el.scrollLeft - last) > 1) pos = el.scrollLeft

      if (half > 0 && t > holdUntilRef.current) {
        if (!paused && !reduced && visible && !hoverRef.current) pos += (SPEED * dt) / 1000
        // Qua hết một vòng thì lùi về bản gốc, nội dung giống hệt nên không thấy giật
        if (pos >= half) pos -= half
        if (Math.abs(el.scrollLeft - pos) >= 0.5) el.scrollLeft = pos
      }
      last = el.scrollLeft

      if (thumbRef.current && half > 0) {
        const w = THUMB
        const p = (((pos % half) + half) % half) / half
        thumbRef.current.style.transform = `translateX(${(p * (1 - w) * 100) / w}%)`
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const hold = () => {
      holdUntilRef.current = performance.now() + RESUME_AFTER
    }
    el.addEventListener('wheel', hold, { passive: true })
    el.addEventListener('touchstart', hold, { passive: true })
    el.addEventListener('touchmove', hold, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      el.removeEventListener('wheel', hold)
      el.removeEventListener('touchstart', hold)
      el.removeEventListener('touchmove', hold)
    }
  }, [n, paused, reduced])

  const step = (dir: 1 | -1) => {
    const el = scrollerRef.current
    const list = listRef.current
    const card = list?.children[0] as HTMLElement | undefined
    if (!el || !list || !card) return
    const half = loopLength(list, n)
    const dist = card.offsetWidth
    // Nhảy sang bản sao tương ứng trước khi cuộn để hai chiều đều không chạm mép
    if (dir < 0 && el.scrollLeft < dist) el.scrollLeft += half
    if (dir > 0 && el.scrollLeft >= half) el.scrollLeft -= half
    holdUntilRef.current = performance.now() + RESUME_AFTER
    el.scrollBy({ left: dir * dist, behavior: reduced ? 'auto' : 'smooth' })
  }

  const controlBtn =
    'flex h-11 w-11 shrink-0 items-center justify-center text-ink transition-colors duration-300 hover:bg-ink hover:text-ivory'

  return (
    <div data-reveal="up">
      <div
        ref={scrollerRef}
        role="region"
        aria-label="Cảm nhận của dâu rể, cuộn ngang để xem thêm"
        tabIndex={0}
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') hoverRef.current = true
        }}
        onPointerLeave={() => {
          hoverRef.current = false
        }}
        onFocus={(e) => {
          // Chỉ dừng khi focus bằng bàn phím; bấm chuột vào hàng card không làm kẹt trạng thái dừng
          if (e.currentTarget.matches(':focus-visible')) hoverRef.current = true
        }}
        onBlur={() => {
          hoverRef.current = false
        }}
        className="no-scrollbar overflow-x-auto overflow-y-hidden py-4 focus-visible:outline-offset-[-2px]"
      >
        <ul ref={listRef} className="relative flex w-max items-stretch">
          {[...items, ...items].map((t, i) => (
            <li
              key={i}
              aria-hidden={i >= n || undefined}
              className="flex w-[82vw] shrink-0 pr-4 sm:w-[23rem] sm:pr-6 lg:w-[25rem] lg:pr-7 xl:w-[27rem] xl:pr-8"
            >
              {/* Card theo ảnh mẫu (REQUIREMENTS mục 12): bo 20px, ngoặc kép trái, avatar tròn phải, tên ở cuối */}
              <figure className="relative flex w-full flex-col rounded-[1.25rem] bg-ivory p-6 transition-transform duration-500 ease-[var(--ease-soft)] hover:z-10 hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100 lg:p-7">
                <div className="flex items-start justify-between gap-4">
                  <span aria-hidden className="relative block h-[4.5rem] w-28">
                    <QuoteMark className="absolute top-3 left-4 w-24 text-cement-light/80" />
                    <QuoteMark className="absolute top-0 left-0 w-8 text-ink" />
                  </span>
                  <span
                    aria-hidden
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-cream font-serif text-[1.6rem] text-ink"
                  >
                    {t.name.charAt(0)}
                  </span>
                </div>
                <blockquote className="mt-5 text-[0.92rem] leading-[1.75] text-ink/85">{nb(t.quote)}</blockquote>
                <figcaption className="mt-auto pt-6">
                  <p className="font-serif text-[1.2rem] leading-tight font-normal">{nb(t.name)}</p>
                  <p className="mt-1 text-[0.78rem] text-cement-deep">Facebook · {formatMonth(t.date)}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <div className="container-x mt-6 flex items-center gap-2 lg:mt-8">
        <button type="button" onClick={() => step(-1)} aria-label="Xem cảm nhận trước" className={controlBtn}>
          <ChevronIcon dir="left" className="h-5 w-5" />
        </button>
        {/* Thanh tiến trình kiểu mẫu: đường kẻ mảnh, con trượt dày bo tròn */}
        <div aria-hidden className="relative mx-2 h-[3px] flex-1 overflow-hidden">
          <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-ink/15" />
          <span ref={thumbRef} className="absolute inset-y-0 left-0 w-1/4 rounded-full bg-ink" />
        </div>
        <button type="button" onClick={() => step(1)} aria-label="Xem cảm nhận tiếp theo" className={controlBtn}>
          <ChevronIcon className="h-5 w-5" />
        </button>
        {reduced ? null : (
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            aria-pressed={paused}
            aria-label={paused ? 'Cho cảm nhận chạy tiếp' : 'Tạm dừng cảm nhận'}
            className={`${controlBtn} ml-2 border border-ink/25`}
          >
            {paused ? <PlayIcon className="h-3.5 w-3.5" /> : <PauseIcon className="h-3.5 w-3.5" />}
          </button>
        )}
      </div>
    </div>
  )
}
