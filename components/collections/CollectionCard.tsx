'use client'

import { useState } from 'react'
import type { Collection } from '@/content/home'
import { siteConfig } from '@/lib/site-config'
import { nb } from '@/lib/text'
import { revealDelay } from '@/lib/motion'
import { BookingLink } from '@/components/ui/BookingLink'
import { buttonGhost } from '@/components/ui/button-styles'
import { ArrowRight } from '@/components/ui/icons'
import { FrostedFolderLookbook } from '@/components/ui/frosted-folder-lookbook'
import { LookbookDialog } from './LookbookDialog'

type Props = { collection: Collection; index: number; className?: string }

/** 4 ảnh trải ra khi mở bìa: lấy cách quãng trong gallery để các ảnh khác nhau rõ (ảnh kề nhau thường cùng bố cục). */
const SPREAD = [0, 2, 4, 6]

/**
 * Thẻ concept của BST (F3): bìa hồ sơ nhựa mờ trên nền mood của concept.
 * Mở bìa → 4 ảnh đầu trượt ra; bấm một ảnh → lightbox lookbook mở đúng ảnh đó.
 */
export function CollectionCard({ collection, index, className = '' }: Props) {
  const [open, setOpen] = useState(false)
  const [start, setStart] = useState(0)
  const isLilac = collection.accent === 'lilac'
  const picks = SPREAD.filter((i) => i < collection.gallery.length)

  const openLookbook = (i: number) => {
    setStart(i)
    setOpen(true)
  }

  return (
    <article data-reveal="up" style={revealDelay(index * 140)} className={`lg:h-full ${className}`}>
      <FrostedFolderLookbook
        // Desktop: lấp chiều cao ô lưới = 1 màn hình dưới header (Collections.tsx)
        className="aspect-[4/5] lg:aspect-auto lg:h-full"
        title={collection.name}
        subtitle={siteConfig.collection.name}
        line={siteConfig.collection.season}
        footer={siteConfig.name}
        sheets={picks.map((i) => collection.gallery[i])}
        background={isLilac ? 'var(--color-lilac)' : 'var(--color-cream)'}
        tint={isLilac ? 'var(--color-lilac)' : 'var(--color-cement-light)'}
        onSheetClick={(i) => openLookbook(picks[i])}
      />

      <LookbookDialog collection={collection} open={open} startIndex={start} onClose={() => setOpen(false)} />
    </article>
  )
}
