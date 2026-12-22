const NBSP = '\u00A0'

/**
 * Chống "rớt 1 chữ" ở dòng cuối (widow): nối các từ cuối bằng khoảng trắng không ngắt.
 * Tiếng Việt nhiều âm tiết ngắn nên khi 2 từ cuối quá ngắn thì nối 3 từ.
 * Dùng kèm CSS `text-wrap: pretty / balance` trong globals.css (lớp bảo vệ thứ hai).
 */
export function nb(text: string): string {
  const words = text.trim().split(/\s+/)
  if (words.length < 3) return words.join(NBSP)
  const lastTwo = words[words.length - 1].length + words[words.length - 2].length
  const keep = lastTwo < 9 && words.length > 4 ? 3 : 2
  return `${words.slice(0, -keep).join(' ')} ${words.slice(-keep).join(NBSP)}`
}
