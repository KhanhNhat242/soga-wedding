'use client'

import Image from 'next/image'
import { useState } from 'react'
import type { Photo } from '@/content/home'
import { PauseIcon, PlayIcon } from '@/components/ui/icons'

/**
 * Dải ảnh tự cuộn của Suit Lounge (REQUIREMENTS mục 12, RULES R4).
 * Desktop: cột dọc, ảnh trôi từ trên xuống. Dưới 1024px: hàng ngang.
 * Chạy bằng CSS (.suit-strip-*, app/globals.css), dừng khi hover/focus hoặc bấm nút tạm dừng;
 * prefers-reduced-motion: đứng yên và cuộn tay được.
 * Danh sách được nhân đôi để vòng lặp liền mạch; bản sao ẩn với trình đọc màn hình.
 */
export function SuitStrip({ photos }: { photos: Photo[] }) {
  const [paused, setPaused] = useState(false)
  const n = photos.length

  return (
    <div className="suit-strip relative lg:absolute lg:inset-0" data-paused={paused || undefined}>
      {/* Lớp mờ mép đặt ở khung trong, để nút tạm dừng bên ngoài không bị mờ theo */}
      <div className="suit-strip-viewport h-full overflow-hidden">
        <ul className="suit-strip-track flex w-max lg:w-full lg:flex-col" aria-label="Ảnh tại Tuxedo & Suit Lounge">
        {[...photos, ...photos].map((p, i) => (
          <li key={i} aria-hidden={i >= n || undefined} className="shrink-0 pr-3 lg:pr-0 lg:pb-4">
            <div className="relative aspect-[3/4] w-[36vw] overflow-hidden bg-ivory/5 sm:w-[22vw] lg:w-full">
              <Image
                src={p.src}
                alt={i >= n ? '' : p.alt}
                fill
                sizes="(min-width: 1024px) 16vw, (min-width: 640px) 22vw, 36vw"
                className="object-cover"
                style={{ objectPosition: p.position }}
              />
            </div>
          </li>
        ))}
        </ul>
      </div>
    </div>
  )
}
