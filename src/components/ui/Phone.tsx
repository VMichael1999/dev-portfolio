import type { Screenshot } from '@/types/portfolio.types'

interface PhoneProps {
  shot: Screenshot
  /** Las capturas del inicio se cargan ya; el resto, al acercarse. */
  eager?: boolean
  className?: string
}

export function Phone({ shot, eager = false, className = '' }: PhoneProps) {
  return (
    <div className={`phone ${className}`}>
      <img
        src={shot.src}
        alt={shot.alt}
        width={520}
        height={1130}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </div>
  )
}
