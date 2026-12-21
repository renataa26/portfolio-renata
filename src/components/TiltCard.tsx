import { useState, type PointerEvent } from 'react'
import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
  className?: string
  strength?: number
}

/** Kartu dengan tilt 3D halus mengikuti kursor. */
export default function TiltCard({ children, className = '', strength = 8 }: Props) {
  const [style, setStyle] = useState<Record<string, string>>({})

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setStyle({
      '--rx': `${(-py * strength).toFixed(2)}deg`,
      '--ry': `${(px * strength).toFixed(2)}deg`,
    })
  }

  function onLeave() {
    setStyle({ '--rx': '0deg', '--ry': '0deg' })
  }

  return (
    <div
      className={`tilt ${className}`}
      style={style}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {children}
    </div>
  )
}
