import { nb } from '@/lib/text'

type Props = {
  children: string
  tone?: 'dark' | 'light'
  className?: string
}

/**
 * Nhãn nhỏ phía trên tiêu đề. Chỉ dùng khi nhãn mang thông tin mà tiêu đề không có
 * (ví dụ mùa của BST, "Khu riêng cho chú rể"). Không đánh số, không lặp lại tiêu đề.
 */
export function Eyebrow({ children, tone = 'dark', className = '' }: Props) {
  return (
    <p data-reveal="up" className={`eyebrow mb-4 lg:mb-5 ${tone === 'light' ? 'text-cement-light!' : ''} ${className}`}>
      {nb(children)}
    </p>
  )
}
