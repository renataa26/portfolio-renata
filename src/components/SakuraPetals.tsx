import { useMemo } from 'react'

interface Props {
  count?: number
}

const COLORS = ['#ffd6e8', '#ffc2dc', '#ffe3ee', '#ffb8d6', '#fff0f6']

interface Petal {
  left: number
  size: number
  sway: number
  duration: number
  delay: number
  color: string
  opacity: number
}

function PetalShape({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden focusable="false">
      <path
        d="M12 2c3 3.4 6 6.2 6 10.2 0 4-2.8 7.8-6 9.8-3.2-2-6-5.8-6-9.8C6 8.2 9 5.4 12 2Z"
        fill={color}
      />
      <path d="M12 4v16" stroke="#e58fb6" strokeWidth="0.8" opacity="0.5" />
    </svg>
  )
}

/** Kelopak sakura yang jatuh pelan di latar belakang. */
export default function SakuraPetals({ count = 18 }: Props) {
  const petals = useMemo<Petal[]>(() => {
    return Array.from({ length: count }, (_, i) => ({
      left: (i * 97 + 13) % 100,
      size: 10 + ((i * 7) % 12),
      sway: 20 + ((i * 13) % 60),
      duration: 11 + ((i * 5) % 10),
      delay: (i * 1.7) % 12,
      color: COLORS[i % COLORS.length],
      opacity: 0.5 + ((i * 3) % 5) / 10,
    }))
  }, [count])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {petals.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={{
            left: `${p.left}%`,
            '--petal-sway': `${p.sway}px`,
            '--petal-duration': `${p.duration}s`,
            '--petal-delay': `${p.delay}s`,
            '--petal-opacity': p.opacity,
          } as React.CSSProperties}
        >
          <PetalShape size={p.size} color={p.color} />
        </span>
      ))}
    </div>
  )
}
