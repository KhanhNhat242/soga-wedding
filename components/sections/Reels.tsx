import { reels } from '@/content/home'
import { siteConfig } from '@/lib/site-config'
import { nb } from '@/lib/text'
import { revealDelay } from '@/lib/motion'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ReelsGallery } from '@/components/reels/ReelsGallery'
import { buttonGhost } from '@/components/ui/button-styles'

/** Section 5 — Gallery video ngắn (F5). Nền paper. Tiêu đề trái, 3 reel 9:16 bên phải. */
export function Reels() {
  return (
    <section id="video" className="bg-paper py-16 lg:py-26">
      <div className="lg:container-x lg:grid lg:grid-cols-12 lg:gap-8">
        <div className="container-x lg:col-span-4 lg:flex lg:flex-col lg:justify-between lg:px-0 lg:pb-10">
          <SectionHeading
            layout="stack"
            title="Video ngắn từ studio"
            intro={<p>{nb('Vài thước phim dọc ghi lại buổi chụp, để bạn thấy nhịp làm việc và ánh sáng của từng concept.')}</p>}
          />
          <a
            data-reveal="up"
            style={revealDelay(200)}
            href={siteConfig.links.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonGhost} mb-8 lg:self-start max-lg:hidden`}
          >
            Xem thêm trên Facebook
          </a>
        </div>
        <div className="lg:col-span-8">
          <ReelsGallery reels={reels} />
        </div>
      </div>
    </section>
  )
}
