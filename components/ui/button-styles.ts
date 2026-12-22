/**
 * Kiểu nút thống nhất (RULES R3): góc vuông, chữ viết thường, không bóng đổ.
 * Hover 300ms, nhấn thì đổi màu ngay (Minimalist Monochrome).
 */
const base =
  'group inline-flex items-center justify-center gap-3 whitespace-nowrap px-7 h-12 text-[0.9rem] font-normal transition-colors duration-300 ease-[var(--ease-soft)] active:duration-0 focus-visible:outline-offset-4'

export const buttonPrimary = `${base} bg-ink text-ivory hover:bg-[#2a2a2a] active:bg-cement-deep`
export const buttonOutline = `${base} border border-ink text-ink hover:bg-ink hover:text-ivory active:bg-ink active:text-ivory`
export const buttonOutlineLight = `${base} border border-ivory/70 text-ivory hover:bg-ivory hover:text-ink active:bg-ivory active:text-ink`
/** Nút chính trên khối nền ink (Suit Lounge). */
export const buttonInverse = `${base} bg-ivory text-ink hover:bg-cream active:bg-cement-light focus-visible:outline-ivory`
export const buttonGhost = 'link-line inline-flex items-center gap-2 text-[0.9rem]'
