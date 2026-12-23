type IconProps = { className?: string }

export function ArrowRight({ className = 'h-3.5 w-3.5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2} className={className} aria-hidden>
      <path d="M4 12h15M14 6l6 6-6 6" />
    </svg>
  )
}

export function PhoneIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.3} className={className} aria-hidden>
      <path d="M5.5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 7.2 7.2l1.3-2 4 1.5v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 3.5 5.5a2 2 0 0 1 2-2Z" />
    </svg>
  )
}

export function MessengerIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.3} className={className} aria-hidden>
      <path d="M12 3C7 3 3 6.7 3 11.4c0 2.6 1.2 4.9 3.2 6.4V21l3-1.6c.9.3 1.8.4 2.8.4 5 0 9-3.7 9-8.4S17 3 12 3Z" />
      <path d="m7.5 13.5 3-3.2 2.2 2 3.8-3.8-3 3.2-2.2-2-3.8 3.8Z" strokeLinejoin="round" />
    </svg>
  )
}

export function ZaloIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M12 3C7 3 3 6.5 3 10.9c0 2.4 1.2 4.6 3.1 6l-.6 3.1 3.3-1.6c1 .3 2.1.4 3.2.4 5 0 9-3.5 9-7.9S17 3 12 3Z"
        stroke="currentColor"
        strokeWidth={1.3}
      />
      <text x="12" y="13.1" textAnchor="middle" fontSize="5.4" fontFamily="system-ui, sans-serif" fontWeight="600" fill="currentColor">
        Zalo
      </text>
    </svg>
  )
}

export function PlayIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M8 5.5v13l10.5-6.5L8 5.5Z" />
    </svg>
  )
}

export function CloseIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2} className={className} aria-hidden>
      <path d="M5 5l14 14M19 5 5 19" />
    </svg>
  )
}

export function ChevronIcon({ className = 'h-5 w-5', dir = 'right' }: IconProps & { dir?: 'left' | 'right' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      className={`${className} ${dir === 'left' ? 'rotate-180' : ''}`}
      aria-hidden
    >
      <path d="m9 5 7 7-7 7" />
    </svg>
  )
}

export function PauseIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
    </svg>
  )
}
