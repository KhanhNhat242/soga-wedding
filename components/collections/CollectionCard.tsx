'use client'

import Image from 'next/image'
import { useState } from 'react'
import type { Collection } from '@/content/home'
import { nb } from '@/lib/text'
import { revealDelay } from '@/lib/motion'
import { BookingLink } from '@/components/ui/BookingLink'
import { buttonGhost } from '@/components/ui/button-styles'
import { ArrowRight } from '@/components/ui/icons'
import { LookbookDialog } from './LookbookDialog'

type Props = { collection: Collection; index: number; className?: string }

export function CollectionCard({ collection, index, className = '' }: Props) {
  const [open, setOpen] = useState(false)
  const accent = collection.accent === 'lilac' ? 'bg-lilac' : 'bg-cream'

  return (
    <article data-reveal="up" style={revealDelay(index * 140)} className={className}>
      <div className={`${accent} p-3 sm:p-5 lg:p-7`}>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Xem lookbook ${collection.name}`}
          className="group relative block aspect-[4/5] w-full overflow-hidden"
        >
          <span className="reveal-zoom absolute inset-0 block">
            <Image
              src={collection.cover.src}
              alt={collection.cover.alt}
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-soft)] group-hover:scale-[1.04]"
              style={{ objectPosition: collection.cover.position }}
            />
          </span>
          <span
            aria-hidden
            className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-linear-to-t from-ink/50 to-transparent px-5 pt-16 pb-5 text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <span className="text-[0.9rem]">Xem lookbook</span>
            <span className="text-[0.9rem] tabular-nums">{collection.gallery.length} ảnh</span>
          </span>
        </button>
      </div>

      <div className="mt-6 lg:mt-8">
        <h3 className="font-serif text-[2.5rem] leading-[1.02] font-light sm:text-[2.9rem] md:text-[min(3.6rem,5.2vw)]">
          {collection.name}
        </h3>
        {/* Mood của concept: một dòng chú thích, không làm thành thẻ tag */}
        <p className="mt-2 font-serif text-[1.1rem] text-cement-deep italic first-letter:uppercase">{nb(collection.mood.join(', '))}</p>
        <p className="mt-4 max-w-[28rem] text-[0.95rem] leading-[1.75] text-cement-deep">{nb(collection.description)}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
          <button type="button" onClick={() => setOpen(true)} className={buttonGhost}>
            Xem lookbook <ArrowRight />
          </button>
          <BookingLink concept={collection.concept} need="Chụp ảnh cưới" className={`${buttonGhost} text-cement-deep`}>
            Đặt lịch concept này
          </BookingLink>
        </div>
      </div>

      <LookbookDialog collection={collection} open={open} onClose={() => setOpen(false)} />
    </article>
  )
}
