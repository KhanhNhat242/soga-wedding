import type { CSSProperties } from 'react'

/** Độ trễ cho hiệu ứng data-reveal / hero (dùng biến CSS). */
export const revealDelay = (ms: number): CSSProperties => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties
export const heroDelay = (ms: number): CSSProperties => ({ '--d': `${ms}ms` }) as CSSProperties
