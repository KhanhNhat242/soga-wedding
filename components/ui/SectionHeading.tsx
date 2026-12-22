import type { ReactNode } from 'react'
import { nb } from '@/lib/text'
import { revealDelay } from '@/lib/motion'
import { Eyebrow } from './Eyebrow'

type Props = {
  /** Chỉ truyền khi nhãn mang thông tin mà tiêu đề không có. */
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  /** split: tiêu đề trái – đoạn dẫn phải (desktop). stack: xếp dọc. */
  layout?: 'split' | 'stack'
  tone?: 'dark' | 'light'
  className?: string
}

/**
 * Tiêu đề section thống nhất: khoảng cách tới nội dung 48px desktop / 32px mobile (mb-8 lg:mb-12).
 */
export function SectionHeading({ eyebrow, title, intro, layout = 'split', tone = 'dark', className = '' }: Props) {
  const muted = tone === 'dark' ? 'text-cement-deep' : 'text-cement-light'
  return (
    <header
      className={`mb-8 lg:mb-12 ${
        layout === 'split' ? 'grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8' : 'flex flex-col gap-5'
      } ${className}`}
    >
      <div className={layout === 'split' ? 'lg:col-span-7' : ''}>
        {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
        <h2 data-reveal="up" style={revealDelay(60)} className="font-serif text-[2.35rem] leading-[1.06] font-light sm:text-5xl lg:text-[3.5rem]">
          {typeof title === 'string' ? nb(title) : title}
        </h2>
      </div>
      {intro ? (
        <div
          data-reveal="up"
          style={revealDelay(120)}
          className={`max-w-[35rem] text-[0.95rem] leading-[1.75] lg:text-base ${muted} ${
            layout === 'split' ? 'lg:col-span-5 lg:justify-self-end lg:pb-2' : ''
          }`}
        >
          {intro}
        </div>
      ) : null}
    </header>
  )
}
