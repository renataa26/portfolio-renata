import { useMemo } from 'react'

interface Star {
  left: number
  top: number
  size: number
  color: string
  duration: number
  delay: number
  opacity: number
}

const COLORS = ['#ffffff', '#ffffff', '#ffd6e8', '#bfe3ff', '#c9f0d8']

/** Bintang-bintang kecil berkelap-kelip seperti galaxy di latar halaman. */
export default function GalaxyStars({ count = 90 }: { count?: number }) {
  const stars = useMemo<Star[]>(() => {
    // pseudo-random ber-seed supaya posisi stabil antar-render
    let seed = 42
    const rnd = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296
      return seed / 4294967296
    }
    return Array.from({ length: count }, () => ({
      left: rnd() * 100,
      top: rnd() * 100,
      size: 1 + rnd() * 2.2,
      color: COLORS[Math.floor(rnd() * COLORS.length)],
      duration: 2.5 + rnd() * 4,
      delay: rnd() * 6,
      opacity: 0.35 + rnd() * 0.6,
    }))
  }, [count])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {/* pita nebula galaxy */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(115deg, transparent 28%, rgba(255,158,196,0.10) 44%, rgba(191,227,255,0.12) 56%, transparent 72%)',
        }}
      />
      {stars.map((s, i) => (
        <span
          key={i}
          className="star absolute rounded-full"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            backgroundColor: s.color,
            boxShadow: `0 0 ${s.size * 3}px ${s.color}`,
            '--star-opacity': s.opacity,
            '--star-duration': `${s.duration}s`,
            '--star-delay': `${s.delay}s`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  )
}
