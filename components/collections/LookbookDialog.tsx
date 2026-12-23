'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { Collection } from '@/content/home'
import { siteConfig } from '@/lib/site-config'
import { BookingLink } from '@/components/ui/BookingLink'
import { buttonPrimary } from '@/components/ui/button-styles'
import { ChevronIcon, CloseIcon } from '@/components/ui/icons'

type Props = { collection: Collection; open: boolean; onClose: () => void; /** Ảnh hiện đầu tiên khi mở. */ startIndex?: number }

/** Lookbook toàn màn hình cho 1 concept (F3). Native <dialog>: Esc để đóng, focus nằm trong dialog. */
export function LookbookDialog({ collection, open, onClose, startIndex = 0 }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(startIndex)
  const total = collection.gallery.length

  // Mỗi lần mở: bắt đầu từ ảnh được chọn (điều chỉnh state ngay trong render, không cần effect).
  const [wasOpen, setWasOpen] = useState(open)
  if (open !== wasOpen) {
    setWasOpen(open)
    if (open) setIndex(startIndex)
  }

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      document.documentElement.style.overflow = 'hidden'
    }
    if (!open && dialog.open) dialog.close()
  }, [open])

  const go = useCallback((step: number) => setIndex((i) => (i + step + total) % total), [total])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, go])

  const photo = collection.gallery[index]
  const isLilac = collection.accent === 'lilac'

  return (
    <dialog
      ref={ref}
      className="soga-dialog"
      aria-label={`Lookbook ${collection.name}`}
      onClose={() => {
        document.documentElement.style.overflow = ''
        onClose()
      }}
    >
      {open ? (
        // Mood theo concept: nền ngà pha tím nhạt (Lilac) hoặc be kem (Concrete)
        <div className={`flex h-full flex-col ${isLilac ? 'bg-lilac/25' : 'bg-cream/70'}`}>
          {/* Thanh trên */}
          <div className="container-x flex h-16 shrink-0 items-center justify-between gap-4 border-b border-ink/10 lg:h-20">
            <div className="min-w-0">
              <p className="eyebrow truncate">
                {siteConfig.collection.name} · {siteConfig.collection.season}
              </p>
              <p className="truncate font-serif text-[1.4rem] leading-tight font-light lg:text-[2rem]">{collection.name}</p>
            </div>
            <div className="flex items-center gap-5">
              <span className="eyebrow tabular-nums">
                {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => ref.current?.close()}
                aria-label="Đóng lookbook"
                className="-mr-2 flex h-11 w-11 items-center justify-center"
              >
                <CloseIcon />
              </button>
            </div>
          </div>

          {/* Ảnh lớn */}
          <div className={`relative min-h-0 flex-1 ${isLilac ? 'bg-lilac/30' : 'bg-cream'}`}>
            <div key={photo.src} className="lightbox-fade absolute inset-4 sm:inset-8 lg:inset-10">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                loading="eager"
                className="object-contain"
              />
            </div>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Ảnh trước"
              className="absolute top-1/2 left-2 flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-ivory/85 sm:left-6"
            >
              <ChevronIcon dir="left" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Ảnh tiếp theo"
              className="absolute top-1/2 right-2 flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-ivory/85 sm:right-6"
            >
              <ChevronIcon />
            </button>
          </div>

          {/* Thumbnail + CTA */}
          <div className="container-x flex shrink-0 flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between lg:py-5">
            <ul className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1">
              {collection.gallery.map((p, i) => (
                <li key={p.src} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Xem ảnh ${i + 1}`}
                    aria-current={i === index}
                    className={`relative block h-16 w-12 overflow-hidden transition-opacity lg:h-20 lg:w-16 ${
                      i === index ? 'opacity-100 outline outline-1 outline-offset-2 outline-ink' : 'opacity-55 hover:opacity-100'
                    }`}
                  >
                    <Image src={p.src} alt="" fill sizes="4rem" className="object-cover" />
                  </button>
                </li>
              ))}
            </ul>
            <BookingLink
              concept={collection.concept}
              need="Chụp ảnh cưới"
              onNavigate={() => ref.current?.close()}
              className={`${buttonPrimary} w-full lg:w-auto`}
            >
              Đặt lịch chụp concept này
            </BookingLink>
          </div>
        </div>
      ) : null}
    </dialog>
  )
}
