import { services } from '@/content/home'
import { ServicesCarousel } from './ServicesCarousel'

/**
 * Section 3 — 5 dịch vụ chính (REQUIREMENTS mục 6). Nền cream.
 * Carousel ghim theo cuộn kiểu dàn trang tạp chí (REQUIREMENTS mục 9.1, nhật ký mục 12).
 */
export function Services() {
  return (
    <ServicesCarousel
      services={services}
      title="Dịch vụ tại SOGA"
      intro=""
    />
  )
}
