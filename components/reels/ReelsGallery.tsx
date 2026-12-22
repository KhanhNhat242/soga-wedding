'use client'

import Image from 'next/image'
import { useEffect, useState, type CSSProperties } from 'react'
import type { Reel } from '@/content/home'
import { revealDelay } from '@/lib/motion'
import { nb } from '@/lib/text'
import { CloseIcon, PlayIcon } from '@/components/ui/icons'

const FRAME_MS = 3000

/**
 * F5 — gallery video ngắn dạng reel 9:16. Chỉ tải nội dung khi người dùng bấm (lazy, RULES R5).
 * Có videoSrc → phát video (không tiếng). Chưa có → trình chiếu ảnh kiểu story.
 */
export function ReelsGallery({ reels }: { reels: Reel[] }) {
  const [active, setActive] = useState<number | null>(null)

  return (
    <ul className="no-scrollbar flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 sm:scroll-px-8 sm:gap-6 sm:px-8 lg:grid lg:grid-cols-3 lg:gap-7 lg:overflow-visible lg:px-0 lg:pb-0 xl:gap-8">
      {reels.map((reel, i) => (
        <li
          key={reel.title}
          data-reveal="up"
          style={revealDelay(i * 120)}
          className={`w-[68%] shrink-0 snap-start sm:w-[44%] md:w-[36%] lg:w-auto ${i === 1 ? 'lg:translate-y-10' : ''}`}
        >
          <ReelCard
            reel={reel}
            playing={active === i}
            onPlay={() => setActive(i)}
            onStop={() => setActive((cur) => (cur === i ? null : cur))}
          />
        </li>
      ))}
    </ul>
  )
}

type CardProps = { reel: Reel; playing: boolean; onPlay: () => void; onStop: () => void }

function ReelCard({ reel, playing, onPlay, onStop }: CardProps) {
  return (
    <figure>
      <div className="relative aspect-[9/16] overflow-hidden bg-ink">
        {playing ? (
          reel.videoSrc ? (
            <video
              src={reel.videoSrc}
              poster={reel.poster.src}
              className="absolute inset-0 h-full w-full object-cover"
              autoPlay
              muted
              playsInline
              controls
              onEnded={onStop}
            />
          ) : (
            <Slideshow reel={reel} onDone={onStop} />
          )
        ) : (
          <button
            type="button"
            onClick={onPlay}
            aria-label={`Xem reel ${reel.title}`}
            className="group absolute inset-0 block text-left"
          >
            <Image
              src={reel.poster.src}
              alt={reel.poster.alt}
              fill
              sizes="(min-width: 1024px) 22vw, 68vw"
              className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-soft)] group-hover:scale-[1.04]"
              style={{ objectPosition: reel.poster.position }}
            />
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-ink/55 to-transparent" />
            <span aria-hidden className="absolute bottom-4 left-4 flex items-center gap-2 text-[0.85rem] text-ivory">
              <PlayIcon className="h-3 w-3" />
              Xem video
            </span>
          </button>
        )}

        {playing ? (
          <button
            type="button"
            onClick={onStop}
            aria-label="Dừng xem"
            className="absolute top-5 right-3 z-10 flex h-10 w-10 items-center justify-center text-ivory"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        ) : null}
      </div>
      <figcaption className="mt-4">
        <p className="font-serif text-[1.35rem] leading-tight font-normal">{nb(reel.title)}</p>
        <p className="mt-1 text-[0.85rem] text-cement-deep">{nb(reel.caption)}</p>
      </figcaption>
    </figure>
  )
}

function Slideshow({ reel, onDone }: { reel: Reel; onDone: () => void }) {
  const [frame, setFrame] = useState(0)
  const count = reel.frames.length

  useEffect(() => {
    const t = window.setTimeout(() => {
      if (frame + 1 >= count) onDone()
      else setFrame(frame + 1)
    }, FRAME_MS)
    return () => window.clearTimeout(t)
  }, [frame, count, onDone])

  return (
    <div className="absolute inset-0" aria-live="polite">
      {reel.frames.map((f, i) => (
        <div
          key={f.src}
          className={`absolute inset-0 transition-opacity duration-700 ${i === frame ? 'opacity-100' : 'opacity-0'}`}
          aria-hidden={i !== frame}
        >
          <Image
            src={f.src}
            alt={f.alt || `${reel.title} — khung hình ${i + 1}`}
            fill
            sizes="(min-width: 1024px) 22vw, 68vw"
            className={`object-cover ${i === frame ? 'ken-burns' : ''}`}
            style={{ objectPosition: f.position }}
          />
        </div>
      ))}
      <span aria-hidden className="absolute inset-x-0 top-0 h-24 bg-linear-to-b from-ink/45 to-transparent" />
      <div className="absolute inset-x-3 top-3 flex gap-1.5" aria-hidden>
        {reel.frames.map((f, i) => (
          <span key={f.src} className="h-0.5 flex-1 overflow-hidden bg-ivory/35">
            {i < frame ? <span className="block h-full w-full bg-ivory" /> : null}
            {i === frame ? (
              <span
                className="reel-progress block h-full w-full bg-ivory"
                style={{ '--dur': `${FRAME_MS}ms` } as CSSProperties}
              />
            ) : null}
          </span>
        ))}
      </div>
    </div>
  )
}
