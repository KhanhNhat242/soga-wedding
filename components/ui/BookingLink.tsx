'use client'

import type { ReactNode } from 'react'
import { BOOKING_ANCHOR, BOOKING_EVENT, type BookingPrefill } from '@/lib/booking'

type Props = BookingPrefill & {
  children: ReactNode
  className?: string
  onNavigate?: () => void
}

/**
 * Link tới form đặt lịch. Có JS: điền sẵn nhu cầu/concept vào form rồi cuộn tới.
 * Không có JS: vẫn là anchor #dat-lich bình thường.
 */
export function BookingLink({ need, concept, children, className, onNavigate }: Props) {
  return (
    <a
      href={`#${BOOKING_ANCHOR}`}
      className={className}
      onClick={() => {
        onNavigate?.()
        if (need || concept) {
          window.dispatchEvent(new CustomEvent<BookingPrefill>(BOOKING_EVENT, { detail: { need, concept } }))
        }
      }}
    >
      {children}
    </a>
  )
}
