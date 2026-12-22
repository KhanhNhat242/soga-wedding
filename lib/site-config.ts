/**
 * Nguồn dữ liệu duy nhất cho thông tin doanh nghiệp (RULES R2).
 * Mọi số điện thoại, link liên hệ, địa chỉ phải lấy từ đây, không gõ cứng trong component.
 */
export const siteConfig = {
  name: 'SOGA Wedding',
  legalName: 'SOGA Wedding - Chụp Ảnh Cưới Đà Nẵng',
  slogan: 'Điểm chạm của sự tinh tế',
  positioning: 'Quiet Luxury & Korean Editorial',
  city: 'Đà Nẵng',
  address: {
    street: '142 Núi Thành',
    city: 'Đà Nẵng',
    full: '142 Núi Thành, Đà Nẵng',
    // TODO(content): bổ sung phường theo Google Maps (REQUIREMENTS mục 2, mục 11)
  },
  phone: {
    raw: '0705050108',
    display: '0705 050 108',
    tel: 'tel:0705050108',
  },
  links: {
    zalo: 'https://zalo.me/0705050108',
    messenger: 'https://m.me/sogawedding.danang',
    facebook: 'https://www.facebook.com/sogawedding.danang',
    maps: 'https://maps.app.goo.gl/mWXfjQ46XZS3GcdT9',
    mapsEmbed:
      'https://www.google.com/maps?q=142%20N%C3%BAi%20Th%C3%A0nh%2C%20%C4%90%C3%A0%20N%E1%BA%B5ng&z=17&output=embed',
  },
  collection: {
    name: 'The Indoor Sanctuary',
    season: 'FW26/27',
  },
  copyrightYear: 2026,
  // TODO(content): giờ mở cửa, bảng giá chưa có (REQUIREMENTS mục 6, mục 11) — không hiển thị.
} as const

export type SiteConfig = typeof siteConfig
