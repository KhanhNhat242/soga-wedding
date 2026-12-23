'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import type { Service } from '@/content/home'
import { nb } from '@/lib/text'
import { BookingLink } from '@/components/ui/BookingLink'
import { buttonOutline } from '@/components/ui/button-styles'

type Props = { services: Service[]; title: string; intro: string }

type Box = { x: number; y: number; w: number }
type Geometry = { big: Box; thumb: Box; step: number }

/** Quãng cuộn cho mỗi lần chuyển dịch vụ: dài để ảnh trượt chậm, êm. */
const STEP_SVH = 110
/** Phần quãng cuộn "đứng yên" ở đầu và cuối mỗi bước, để mỗi dịch vụ có điểm dừng. */
const HOLD = 0.08
/** Hằng số thời gian (giây) của quán tính: ảnh đuổi theo vị trí cuộn thay vì nhảy theo từng nấc con lăn. */
const DAMPING_S = 0.22
const IMAGE_SIZES = '(min-width: 1024px) 34vw, 70vw'

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const smooth = (t: number) => t * t * (3 - 2 * t)
const mod = (v: number, n: number) => ((v % n) + n) % n

/**
 * Carousel Dịch vụ ghim theo cuộn (REQUIREMENTS mục 9.1 #3, mục 12).
 * - Ảnh lớn bên trái là dịch vụ đang chọn; dải ảnh nhỏ nằm ngang là các dịch vụ kế tiếp (vòng lại).
 * - Cuộn xuống: dải trượt từ phải sang trái; ảnh nhỏ ngoài cùng bên trái trượt và phóng lên phủ ảnh lớn.
 * - Mỗi ảnh là MỘT phần tử, chỉ đổi transform/opacity theo rAF (không re-render mỗi khung hình).
 * - Ảnh lớn và ảnh nhỏ cùng tỉ lệ 2:3 nên phóng đều, không méo ảnh, giữ nguyên tông màu gốc.
 */
export function ServicesCarousel({ services, title, intro }: Props) {
  const n = services.length
  const sectionRef = useRef<HTMLElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const bigRef = useRef<HTMLDivElement>(null)
  const slotRefs = useRef<(HTMLDivElement | null)[]>([])
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])
  const geo = useRef<Geometry | null>(null)
  const reduced = useRef(false)
  const [active, setActive] = useState(0)
  const [ready, setReady] = useState(false)

  /** Đặt vị trí mọi ảnh theo tiến độ p (0 … n-1, số thực). */
  const paint = useCallback(
    (p: number) => {
      const g = geo.current
      if (!g) return
      const s = g.thumb.w / g.big.w
      itemRefs.current.forEach((el, i) => {
        if (!el) return
        // d: khoảng cách (tính theo ô) từ dịch vụ i tới vị trí ảnh lớn, vòng theo n.
        const d = mod(i - p, n)
        let x = g.big.x
        let y = g.big.y
        let sc = 1
        let op = 1
        let z = 2
        if (d > n - 1) {
          // Ảnh lớn cũ: đứng yên để ảnh mới phủ lên, rồi về cuối dải khi đã bị che hết.
          z = 1
        } else if (d < 1) {
          // Ảnh đang chọn / ảnh nhỏ đầu dải đang trượt sang và phóng lên.
          x = lerp(g.big.x, g.thumb.x, d)
          y = lerp(g.big.y, g.thumb.y, d)
          sc = lerp(1, s, d)
          z = 3
        } else {
          x = g.thumb.x + (d - 1) * g.step
          y = g.thumb.y
          sc = s
          // Ô cuối dải (ngoài cùng bên phải) hiện dần khi trượt vào.
          if (d > n - 2) op = n - 1 - d
        }
        el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${sc})`
        el.style.opacity = String(op)
        el.style.zIndex = String(z)
      })
    },
    [n],
  )

  /** Tiến độ cuộn thô trong section: 0 … n-1, tuyến tính theo vị trí cuộn. */
  const rawProgress = useCallback(() => {
    const section = sectionRef.current
    const sticky = stickyRef.current
    if (!section || !sticky) return 0
    const top = parseFloat(getComputedStyle(sticky).top) || 0
    const rect = section.getBoundingClientRect()
    const range = rect.height - sticky.offsetHeight
    return range > 0 ? clamp01((top - rect.top) / range) * (n - 1) : 0
  }, [n])

  /** Tiến độ thô → p, có điểm dừng ở mỗi dịch vụ. */
  const ease = useCallback(
    (raw: number) => {
      if (reduced.current) return Math.round(raw)
      const a = Math.floor(raw)
      const f = raw - a
      return Math.min(n - 1, a + smooth(clamp01((f - HOLD) / (1 - 2 * HOLD))))
    },
    [n],
  )

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    reduced.current = mq.matches

    const measure = () => {
      const big = bigRef.current
      const [s0, s1] = slotRefs.current
      if (!big || !s0 || !s1) return
      const o = stage.getBoundingClientRect()
      const b = big.getBoundingClientRect()
      const t0 = s0.getBoundingClientRect()
      const t1 = s1.getBoundingClientRect()
      geo.current = {
        big: { x: b.left - o.left, y: b.top - o.top, w: b.width },
        thumb: { x: t0.left - o.left, y: t0.top - o.top, w: t0.width },
        step: t1.left - t0.left,
      }
      itemRefs.current.forEach((el) => {
        if (!el) return
        el.style.width = `${b.width}px`
        el.style.height = `${b.height}px`
      })
    }

    let frame = 0
    let last = -1
    let shown = rawProgress()
    let prevTime = 0

    const render = () => {
      const p = ease(shown)
      paint(p)
      const next = Math.round(p) % n
      if (next !== last) {
        last = next
        setActive(next)
      }
    }

    // Vòng rAF chỉ chạy khi còn khoảng cách giữa vị trí hiển thị và vị trí cuộn, rồi tự dừng.
    const tick = (time: number) => {
      const target = rawProgress()
      const dt = prevTime ? Math.min(0.1, (time - prevTime) / 1000) : 1 / 60
      prevTime = time
      if (reduced.current) {
        shown = target
      } else {
        shown += (target - shown) * (1 - Math.exp(-dt / DAMPING_S))
        if (Math.abs(target - shown) < 0.0005) shown = target
      }
      render()
      if (shown !== target) {
        frame = requestAnimationFrame(tick)
      } else {
        frame = 0
        prevTime = 0
      }
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }
    const onResize = () => {
      measure()
      render()
      schedule()
    }
    const onMotion = () => {
      reduced.current = mq.matches
      schedule()
    }

    measure()
    render()
    setReady(true)

    const ro = new ResizeObserver(onResize)
    ro.observe(stage)
    window.addEventListener('scroll', schedule, { passive: true })
    mq.addEventListener('change', onMotion)
    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
      window.removeEventListener('scroll', schedule)
      mq.removeEventListener('change', onMotion)
    }
  }, [n, paint, rawProgress, ease])

  /** Cuộn tới điểm dừng của dịch vụ i. */
  const goTo = (i: number) => {
    const section = sectionRef.current
    const sticky = stickyRef.current
    if (!section || !sticky) return
    const top = parseFloat(getComputedStyle(sticky).top) || 0
    const range = section.offsetHeight - sticky.offsetHeight
    const sectionTop = section.getBoundingClientRect().top + window.scrollY
    window.scrollTo({
      top: sectionTop - top + (range * i) / (n - 1),
      behavior: reduced.current ? 'auto' : 'smooth',
    })
  }

  const current = services[active]

  return (
    <section
      id="dich-vu"
      ref={sectionRef}
      aria-label={title}
      className="relative bg-cream"
      style={{ height: `calc(100svh + ${(n - 1) * STEP_SVH}svh)` }}
    >
      <div
        ref={stickyRef}
        className="sticky top-18 h-[calc(100svh-4.5rem)] overflow-clip lg:top-20 lg:h-[calc(100svh-5rem)]"
      >
        <div
          ref={stageRef}
          className="container-x relative flex h-full flex-col gap-4 py-6 sm:gap-5 lg:grid lg:grid-cols-12 lg:grid-rows-[auto_1fr_auto] lg:gap-x-10 lg:gap-y-0 lg:py-12 xl:gap-x-14"
        >
          {/* Tiêu đề: desktop ở góc trên phải */}
          <header
            data-reveal="up"
            className="flex items-end justify-between gap-6 max-lg:justify-center max-lg:text-center lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:block"
          >
            <h2 className="font-serif text-[2rem] leading-[1.06] font-light sm:text-[2.6rem] lg:text-[min(3.5rem,4vw)]">
              {nb(title)}
            </h2>
            <p className="mt-4 hidden max-w-[30rem] text-[0.92rem] leading-[1.75] text-cement-deep lg:block">
              {nb(intro)}
            </p>
          </header>

          {/* Khung ảnh lớn (giữ chỗ để đo). Ảnh bên trong chỉ để hiện khi chưa có JS. */}
          <div className="min-h-0 flex-1 [container-type:size] lg:col-span-5 lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:h-full">
            <div
              ref={bigRef}
              className="relative aspect-[2/3] w-[min(100cqw,66.667cqh)] overflow-hidden bg-cement-light/40 max-lg:mx-auto"
            >
              {!ready ? <FallbackImage service={services[0]} /> : null}
            </div>
          </div>

          {/* Dải ảnh nhỏ (giữ chỗ để đo). Desktop: tràn ra mép phải màn hình.
              Mobile/tablet: căn giữa cùng ảnh lớn; ô cuối (ảnh đang hiện dần, opacity 0 khi đứng yên)
              không chiếm chỗ, vì chỉ ô 0 và ô 1 được đo. */}
          <div className="flex gap-3 max-lg:justify-center sm:gap-5 lg:col-span-7 lg:col-start-6 lg:row-start-2 lg:self-center lg:gap-6">
            {Array.from({ length: n - 1 }, (_, k) => (
              <div
                key={k}
                ref={(el) => {
                  slotRefs.current[k] = el
                }}
                className={`relative aspect-[2/3] w-[min(22vw,10svh)] shrink-0 overflow-hidden lg:w-[min(13vw,20svh)] ${
                  k === n - 2 ? 'max-lg:hidden' : ''
                }`}
              >
                {!ready && k < n - 2 ? <FallbackImage service={services[k + 1]} /> : null}
              </div>
            ))}
          </div>

          {/* Lớp ảnh chuyển động: mỗi dịch vụ một phần tử, đặt bằng transform */}
          <div className={`pointer-events-none absolute inset-0 ${ready ? '' : 'hidden'}`}>
            {services.map((s, i) => (
              <div
                key={s.name}
                ref={(el) => {
                  itemRefs.current[i] = el
                }}
                aria-hidden={i !== active}
                onClick={() => goTo(i)}
                className={`absolute top-0 left-0 origin-top-left overflow-hidden bg-cement-light/40 will-change-transform ${
                  i === active ? '' : 'pointer-events-auto cursor-pointer'
                }`}
              >
                <Image
                  src={s.image.src}
                  alt={s.image.alt}
                  fill
                  sizes={IMAGE_SIZES}
                  className="object-cover"
                  style={{ objectPosition: s.image.position }}
                />
              </div>
            ))}
          </div>

          {/* Nội dung dịch vụ đang chọn: góc dưới phải */}
          <div className="relative z-10 grid gap-3 sm:gap-4 lg:col-span-7 lg:col-start-6 lg:row-start-3 lg:grid-cols-7 lg:items-end lg:gap-x-10 lg:self-end lg:pr-8 xl:pr-4">
            <h3
              key={`t-${active}`}
              className="svc-text-in font-serif text-[1.75rem] leading-[1.08] font-light max-lg:text-center sm:text-[2.2rem] lg:col-span-4 lg:text-[min(3.25rem,3.6vw)]"
            >
              {nb(current.name)}
            </h3>
            <div className="lg:col-span-3">
              <p
                key={`d-${active}`}
                className="svc-text-in min-h-[3.4em] text-[0.9rem] max-lg:text-center max-lg:[@media(max-height:44rem)]:hidden leading-[1.7] text-cement-deep lg:text-[0.95rem]"
                style={{ '--d': '80ms' } as CSSProperties}
              >
                {nb(current.description)}
              </p>
              <div className="mt-3 flex items-center justify-between gap-4 sm:mt-5">
                <span className="text-[0.75rem] tracking-[0.08em] whitespace-nowrap text-cement-deep tabular-nums" aria-hidden>
                  {active + 1} / {n}
                </span>
              </div>
            </div>

            {/* Chỉ báo vị trí: mỗi vạch là một nút để chuyển nhanh (bàn phím dùng được) */}
            <ol className="-mb-3 flex lg:col-span-7" aria-label="Chọn dịch vụ">
              {services.map((s, i) => (
                <li key={s.name} className="flex-1">
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Xem dịch vụ ${s.name}`}
                    aria-current={i === active ? 'true' : undefined}
                    className="group flex h-11 w-full items-center px-0.5"
                  >
                    <span
                      className={`block h-px w-full transition-colors duration-300 ${
                        i === active ? 'bg-ink' : 'bg-ink/20 group-hover:bg-ink/50'
                      }`}
                    />
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

function FallbackImage({ service }: { service: Service }) {
  return (
    <Image
      src={service.image.src}
      alt={service.image.alt}
      fill
      sizes={IMAGE_SIZES}
      className="object-cover"
      style={{ objectPosition: service.image.position }}
    />
  )
}
