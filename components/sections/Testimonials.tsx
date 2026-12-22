import { testimonials } from '@/content/home'
import { nb } from '@/lib/text'
import { revealDelay } from '@/lib/motion'
import { SectionHeading } from '@/components/ui/SectionHeading'

/**
 * Section 6 — Feedback dâu rể (F6). Nền cream.
 * Trích dẫn kiểu tạp chí: 1 trích dẫn lớn + 2 trích dẫn phụ, chỉ dùng chữ, không trang trí thêm.
 * Dữ liệu demo gắn sample: true → hiện nhãn "Nội dung mẫu"; tự biến mất khi thay feedback thật (RULES R1).
 */
export function Testimonials() {
  const hasSample = testimonials.some((t) => t.sample)
  const [feature, ...rest] = testimonials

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
            ) : undefined
          }
        />

        <div className="grid border-t border-ink/20 lg:grid-cols-12">
          {feature ? (
            <figure data-reveal="up" className="border-b border-ink/20 py-10 lg:col-span-7 lg:border-b-0 lg:py-14 lg:pr-14 xl:pr-20">
              <blockquote className="font-serif text-[1.75rem] leading-[1.3] font-light sm:text-[2.1rem] lg:text-[min(2.6rem,3vw)]">
                &ldquo;{nb(feature.quote)}&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-[0.88rem] text-cement-deep">{nb(`${feature.role}, ${feature.context}`)}</figcaption>
            </figure>
          ) : null}

          <div className="lg:col-span-5 lg:border-l lg:border-ink/20">
            {rest.map((t, i) => (
              <figure
                key={t.quote}
                data-reveal="up"
                style={revealDelay(100 + i * 100)}
                className="border-b border-ink/20 py-8 sm:py-10 lg:py-12 lg:pl-12 lg:last:border-b-0 xl:pl-16"
              >
                <blockquote className="font-serif text-[1.35rem] leading-[1.4] font-light lg:text-[1.5rem]">
                  &ldquo;{nb(t.quote)}&rdquo;
                </blockquote>
                <figcaption className="mt-5 text-[0.88rem] text-cement-deep">{nb(`${t.role}, ${t.context}`)}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
