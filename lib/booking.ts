/** Danh mục dùng chung cho form đặt lịch (REQUIREMENTS mục 8.1). */
export const NEEDS = [
  'Chụp ảnh cưới',
  'Thử váy cưới',
  'Tuxedo & Suit',
  'Makeup & tóc',
  'Dịch vụ ngày cưới',
  'Khác',
] as const

export const CONCEPTS = ['Lilac In Dreams', 'Concrete Silence', 'Chưa chọn'] as const

export type Need = (typeof NEEDS)[number]
export type Concept = (typeof CONCEPTS)[number]

/** Câu đồng ý liên hệ, bắt buộc tick trước khi gửi (REQUIREMENTS mục 8.1). */
export const CONSENT_LABEL = 'Tôi đồng ý để SOGA liên hệ xác nhận lịch; thông tin được bảo mật.'
export const CONSENT_ERROR = 'Vui lòng đồng ý để SOGA liên hệ xác nhận lịch.'

export type BookingPrefill = { need?: Need; concept?: Concept }

export const BOOKING_EVENT = 'soga:booking-prefill'
export const BOOKING_ANCHOR = 'dat-lich'

/** Chuẩn hoá & kiểm tra SĐT Việt Nam: 10 số, bắt đầu bằng 0 (RULES R5). */
export function normalizePhone(value: string): string {
  return value.replace(/[\s.\-()]/g, '')
}

export function isValidVnPhone(value: string): boolean {
  return /^0\d{9}$/.test(normalizePhone(value))
}
