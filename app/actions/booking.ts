'use server'

import { CONCEPTS, CONSENT_ERROR, NEEDS, isValidVnPhone, normalizePhone, type Concept, type Need } from '@/lib/booking'

export type BookingInput = {
  name: string
  phone: string
  need: string
  concept?: string
  appointmentDate?: string // YYYY-MM-DD
  weddingDate?: string // YYYY-MM-DD
  note?: string
  consent: boolean // bắt buộc true
  website?: string // honeypot — người thật để trống
}

export type BookingResult =
  | { ok: true }
  | { ok: false; message: string; fieldErrors?: Partial<Record<keyof BookingInput, string>> }

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/

/** Ngày hôm nay theo giờ Việt Nam, dạng YYYY-MM-DD. */
function todayInVietnam(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date())
}

/**
 * F1 — nhận yêu cầu đặt lịch. Kiểm tra lại toàn bộ ở server (RULES R5).
 * TODO(integration): chưa có nơi nhận dữ liệu thật (email / Google Sheet / Zalo OA) — REQUIREMENTS mục 8.1, 11.
 * Không gửi dữ liệu khách ra dịch vụ ngoài khi chưa cấu hình trong .env.
 */
export async function submitBooking(input: BookingInput): Promise<BookingResult> {
  // Bot điền honeypot: trả về như thành công, không xử lý.
  if (input.website) return { ok: true }

  const fieldErrors: Partial<Record<keyof BookingInput, string>> = {}
  const name = (input.name ?? '').trim()
  const phone = normalizePhone(input.phone ?? '')
  const note = (input.note ?? '').trim()

  if (name.length < 2 || name.length > 80) fieldErrors.name = 'Vui lòng nhập họ và tên (2–80 ký tự).'
  if (!isValidVnPhone(phone)) fieldErrors.phone = 'Số điện thoại gồm 10 số, bắt đầu bằng 0.'
  if (!NEEDS.includes(input.need as Need)) fieldErrors.need = 'Vui lòng chọn nhu cầu.'
  if (input.concept && !CONCEPTS.includes(input.concept as Concept)) fieldErrors.concept = 'Concept không hợp lệ.'
  if (input.appointmentDate) {
    if (!ISO_DATE.test(input.appointmentDate)) fieldErrors.appointmentDate = 'Ngày hẹn không hợp lệ.'
    else if (input.appointmentDate < todayInVietnam()) fieldErrors.appointmentDate = 'Ngày hẹn không được ở quá khứ.'
  }
  if (input.weddingDate && !ISO_DATE.test(input.weddingDate)) fieldErrors.weddingDate = 'Ngày cưới không hợp lệ.'
  if (note.length > 1000) fieldErrors.note = 'Ghi chú tối đa 1000 ký tự.'
  if (input.consent !== true) fieldErrors.consent = CONSENT_ERROR

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, message: 'Vui lòng kiểm tra lại thông tin.', fieldErrors }
  }

  // TODO(integration): lưu / chuyển tiếp yêu cầu { name, phone, need, concept, appointmentDate, weddingDate, note }.
  return { ok: true }
}
