import { testimonials } from '@/content/home'
import { siteConfig } from '@/lib/site-config'
import { nb } from '@/lib/text'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { TestimonialsCarousel } from '@/components/testimonials/TestimonialsCarousel'

/**
 * Section 6 — Feedback dâu rể (F6). Nền cream.
 * Tiêu đề trái, hàng card tràn ngang tự trôi chậm, điều khiển ở dưới (REQUIREMENTS mục 9.1, mục 12).
 * Nhãn "Nội dung mẫu" chỉ hiện khi còn dữ liệu sample: true (RULES R1).
 */
export function Testimonials() {
  const hasSample = testimonials.some((t) => t.sample)

  return (
    <section id="cam-nhan" className="bg-cream py-15 lg:py-24">
      <div className="container-x">
        <SectionHeading
          title="Dâu rể nói về SOGA"
          intro={
            hasSample ? (
              // TODO(content): thay bằng feedback thật của khách trước khi chạy chính thức
              <p className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="border border-ink/60 px-2 py-0.5 text-[0.8rem] text-ink">Nội dung mẫu</span>
                <span>{nb('Các cảm nhận dưới đây chỉ để minh hoạ bố cục bản demo.')}</span>
              </p>
            ) : (
              <p>
                {nb('Những lời đề xuất cô dâu, chú rể để lại trên trang Facebook của SOGA.')}{' '}
                <a
                  href={siteConfig.links.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink underline underline-offset-4"
                >
                  Xem trên Facebook
                </a>
              </p>
            )
          }
        />
      </div>
      <TestimonialsCarousel items={testimonials} />
    </section>
  )
}
