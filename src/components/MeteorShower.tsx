import { useEffect, useRef, useState, type CSSProperties } from 'react'

interface Meteor {
  id: number
  style: CSSProperties
  ttl: number
}

/**
 * Hujan meteor di latar belakang: garis-garis cahaya yang meluncur dari kanan atas
 * ke kiri bawah secara berkala. Meteor yang sudah selesai dihapus agar daftarnya
 * tidak membengkak. Tidak dirender jika pengguna memilih reduced-motion.
 */
export default function MeteorShower({ max = 7 }: { max?: number }) {
  const [meteors, setMeteors] = useState<Meteor[]>([])
  const idRef = useRef(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const timers: number[] = []

    const spawn = () => {
      const id = ++idRef.current
      const duration = 1.6 + Math.random() * 1.6
      const meteor: Meteor = {
        id,
        ttl: duration * 1000 + 400,
        style: {
          left: `${35 + Math.random() * 70}%`,
          top: `${-5 + Math.random() * 18}%`,
          '--meteor-duration': `${duration}s`,
          '--meteor-drift': `${60 + Math.random() * 90}px`,
          width: `${90 + Math.random() * 140}px`,
        } as CSSProperties,
      }
      setMeteors((prev) => [...prev.slice(-(max - 1)), meteor])
      timers.push(
        window.setTimeout(() => {
          setMeteors((prev) => prev.filter((m) => m.id !== id))
        }, meteor.ttl),
      )
      timers.push(window.setTimeout(spawn, 500 + Math.random() * 2200))
    }

    timers.push(window.setTimeout(spawn, 600))

    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [max])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {meteors.map((m) => (
        <span key={m.id} className="meteor" style={m.style}>
          <span className="meteor-head" />
        </span>
      ))}
    </div>
  )
}
