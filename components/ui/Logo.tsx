import Image from 'next/image'

type Props = { tone?: 'dark' | 'light'; className?: string }

/** Logo ngang: biểu tượng vòng lặp + chữ SOGA Wedding (tách nền từ logo gốc). */
export function Logo({ tone = 'dark', className = '' }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image
        src={`/images/brand/logo-mark-${tone}.png`}
        alt=""
        width={1215}
        height={1219}
        className="h-8 w-auto lg:h-9"
        loading="eager"
      />
      <Image
        src={`/images/brand/logo-wordmark-${tone}.png`}
        alt="SOGA Wedding"
        width={1027}
        height={271}
        className="h-[1.15rem] w-auto lg:h-[1.3rem]"
        loading="eager"
      />
    </span>
  )
}
