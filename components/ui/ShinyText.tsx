'use client'

import { useEffect, useRef } from 'react'

/**
 * Vệt sáng lướt qua chữ — port từ ShinyText (React Bits, bản JS-CSS), rút gọn còn chế độ loop.
 * Ngoại lệ chuyển động đã chốt: REQUIREMENTS mục 12, RULES R4. Chỉ dùng cho câu dẫn hero.
 * Chữ không di chuyển, chỉ màu nền (background-clip: text) đổi. Màu lấy từ token trong @theme.
 * Dừng khi ra khỏi khung nhìn; prefers-reduced-motion: giữ màu gốc, không chạy.
 */

type Token = 'ink' | 'ivory' | 'paper' | 'cream' | 'cement' | 'cement-light' | 'cement-deep'
type Rgba = [number, number, number, number]

type Props = {
  text: string
  /** Màu chữ gốc (token). */
  color?: Token
  /** Màu vệt sáng (token). */
  shineColor?: Token
  /** Thời gian một lượt lướt (giây). */
  speed?: number
  /** Nghỉ giữa các lượt (giây). */
  delay?: number
  angle?: number
  /** Bề rộng vệt sáng (% chiều ngang chữ). */
  shineWidth?: number
  /** 0 = viền cứng, 1 = rất mềm. */
  softness?: number
  className?: string
}

const FALLOFF = [0, 0.2, 0.4, 0.6, 0.8, 1]
const ease = (t: number) => 0.5 - Math.cos(Math.PI * t) / 2

function parseHex(value: string): Rgba | null {
  const hex = value.trim().replace('#', '')
  const full = hex.length === 3 ? [...hex].map((c) => c + c).join('') : hex
  if (!/^[0-9a-f]{6}$/i.test(full)) return null
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16)).concat(1) as Rgba
}

/** Trộn màu trong không gian tuyến tính (gamma 2.2) để vệt sáng không bị xỉn. */
function blend(from: Rgba, to: Rgba, amount: number) {
  const ch = (a: number, b: number) =>
    Math.round(Math.pow(Math.pow(a / 255, 2.2) * (1 - amount) + Math.pow(b / 255, 2.2) * amount, 1 / 2.2) * 255)
  return `rgb(${ch(from[0], to[0])}, ${ch(from[1], to[1])}, ${ch(from[2], to[2])})`
}

export function ShinyText({
  text,
  color = 'cement-light',
  shineColor = 'ivory',
  speed = 4,
  delay = 3,
  angle = 120,
  shineWidth = 40,
  softness = 0.8,
  className = '',
}: Props) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const css = getComputedStyle(document.documentElement)
    const base = parseHex(css.getPropertyValue(`--color-${color}`))
    const shine = parseHex(css.getPropertyValue(`--color-${shineColor}`))
    if (!base || !shine) return

    const half = shineWidth / 2
    const core = half * (1 - softness)
    const fade = half - core
    const from = 100 + half + 2
    const to = -half - 2

    const gradient = (pos: number) => {
      const stops: [number, number][] = []
      for (const side of [-1, 1]) {
        for (const f of FALLOFF) stops.push([pos + side * (core + fade * (1 - f)), f * f * (3 - 2 * f)])
      }
      stops.sort((a, b) => a[0] - b[0])
      const list = stops.map(([at, amount]) => `${blend(base, shine, amount)} ${at.toFixed(2)}%`).join(', ')
      const edge = blend(base, shine, 0)
      return `linear-gradient(${angle}deg, ${edge} 0%, ${list}, ${edge} 100%)`
    }

    let visible = true
    let raf = 0
    let start = 0
    const cycle = (speed + delay) * 1000

    const tick = (now: number) => {
      raf = 0
      if (!visible) return
      if (!start) start = now
      const t = ((now - start) % cycle) / (speed * 1000)
      // Trong lúc nghỉ, vệt sáng nằm ngoài chữ nên chữ giữ màu gốc
      el.style.backgroundImage = t < 1 ? gradient(from + (to - from) * ease(t)) : gradient(to)
      raf = requestAnimationFrame(tick)
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !raf) {
        start = 0
        raf = requestAnimationFrame(tick)
      }
    })
    io.observe(el)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      el.style.backgroundImage = `linear-gradient(var(--color-${color}), var(--color-${color}))`
    }
  }, [color, shineColor, speed, delay, angle, shineWidth, softness])

  return (
    <span
      ref={ref}
      className={`shiny-text ${className}`}
      style={{ backgroundImage: `linear-gradient(var(--color-${color}), var(--color-${color}))` }}
    >
      {text}
    </span>
  )
}
