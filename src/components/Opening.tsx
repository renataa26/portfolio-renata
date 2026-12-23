import { useEffect, useState, type CSSProperties } from 'react'
import { profile } from '../data/content'

interface Props {
  /** Dipanggil saat opening mulai membuka, supaya halaman di belakangnya ikut beranimasi masuk. */
  onOpen?: () => void
}

/** sessionStorage bisa diblokir (mis. mode privasi ketat), jadi selalu dibungkus. */
const store = {
  get(key: string): string | null {
    try {
      return sessionStorage.getItem(key)
    } catch {
      return null
    }
  },
  set(key: string, value: string) {
    try {
      sessionStorage.setItem(key, value)
    } catch {
      // abaikan: opening tetap jalan, hanya tidak diingat antar-halaman
    }
  },
}

/** Bintang latar kecil yang berkelip (posisi deterministik, tanpa random tiap render). */
function TinyStars() {
  const stars = Array.from({ length: 70 }, (_, i) => {
    const seed = (i * 2654435761) % 1000
    return {
      left: `${seed % 100}%`,
      top: `${(seed >> 3) % 100}%`,
      size: 1 + (i % 3),
      delay: `${(seed % 40) / 10}s`,
      duration: `${2 + (i % 5) * 0.7}s`,
      max: 0.35 + ((seed >> 5) % 50) / 100,
    }
  })
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {stars.map((s, i) => (
        <span
          key={i}
          className="op-star absolute rounded-full bg-white"
          style={
            {
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              animationDelay: s.delay,
              animationDuration: s.duration,
              '--star-max': s.max,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}

/**
 * Opening screen bertema galaksi: bintang besar melintas dari kejauhan, berhenti
 * di tengah layar, lalu nama "Renata" muncul dari cahayanya. Setelah jeda (atau
 * ketuk), bintang melesat mendekat menembus layar dan tirai galaksi terangkat
 * membuka portofolio.
 *
 * Tampil SEKALI per sesi browser: setelah ditutup, reload di tab yang sama langsung
 * masuk ke halaman. Untuk melihatnya lagi, buka tab baru atau tab incognito.
 */
export default function Opening({ onOpen }: Props) {
  const [visible, setVisible] = useState(() => !store.get('opening-done'))
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (!visible) {
      onOpen?.()
      return
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const t = window.setTimeout(() => close(), 6600)
    return () => {
      window.clearTimeout(t)
      if (!leaving) document.body.style.overflow = prev
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible])

  function close() {
    if (leaving) return
    setLeaving(true)
    store.set('opening-done', '1')
    onOpen?.()
    window.setTimeout(() => {
      setVisible(false)
      document.body.style.overflow = ''
    }, 950)
  }

  if (!visible) return null

  return (
    <div
      className={`fixed inset-0 z-[100] overflow-hidden ${leaving ? 'pointer-events-none' : ''}`}
      role="dialog"
      aria-label="Opening portofolio"
      onClick={close}
    >
      {/* tirai galaksi: menyusut ke atas membuka halaman di belakangnya */}
      <div
        aria-hidden
        className="op-galaxy absolute inset-0 shadow-[inset_0_-40px_60px_-40px_rgba(255,158,196,0.55)] transition-[clip-path] duration-[950ms] ease-[cubic-bezier(.65,0,.15,1)]"
        style={{ clipPath: leaving ? 'inset(0 0 100% 0)' : 'inset(0 0 0 0)' }}
      >
        <TinyStars />

        {/* nebula lembut */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-pink/15 blur-3xl" />
          <div className="absolute -right-16 bottom-1/4 h-80 w-80 rounded-full bg-blue/15 blur-3xl" />
          <div className="absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lilac/10 blur-3xl" />
        </div>

        {/* bintang besar: datang dari kejauhan, berhenti di tengah, lalu melesat mendekat */}
        <div
          aria-hidden
          className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${
            leaving ? 'op-star-dash' : 'op-star-arrive'
          }`}
        >
          <span className="op-star-core block bg-white" />
          <span className="op-star-glow absolute inset-0 rounded-full" />
          {/* sinar katak bintang (4 arah) */}
          <span className="op-star-spike op-star-spike-v absolute left-1/2 top-1/2" />
          <span className="op-star-spike op-star-spike-h absolute left-1/2 top-1/2" />
          {/* ekor cahaya saat melintas */}
          <span className="op-star-tail absolute right-full top-1/2 h-px -translate-y-1/2" />
        </div>

        {/* kilat cahaya saat bintang melesat mendekat */}
        {leaving && (
          <div aria-hidden className="absolute inset-0">
            <span className="op-warp absolute left-1/2 top-1/2 h-1 w-[140vmax] -translate-x-1/2 -translate-y-1/2 -rotate-[18deg]" />
            <span className="op-warp op-warp-2 absolute left-1/2 top-1/2 h-px w-[120vmax] -translate-x-1/2 -translate-y-1/2 rotate-[12deg]" />
          </div>
        )}

        {/* nama muncul dari cahaya bintang */}
        <div className="relative grid h-full place-items-center px-4">
          <div className="flex flex-col items-center text-center">
            <p
              className={`font-display text-6xl font-extrabold leading-tight tracking-wide sm:text-8xl ${
                leaving ? 'op-name-leave' : 'op-name'
              }`}
            >
              <span className="neon-pink">{profile.nick}</span>
            </p>
            <p
              className={`op-slide mt-4 text-sm font-bold uppercase tracking-[0.3em] text-ink-soft ${
                leaving ? 'opacity-0' : ''
              }`}
              style={{ animationDelay: '1.7s' }}
            >
              portofolio
            </p>
          </div>
        </div>

        {/* petunjuk ketuk untuk masuk */}
        <span
          className={`op-slide absolute bottom-8 left-1/2 -translate-x-1/2 text-xs font-semibold text-ink-soft/80 ${
            leaving ? 'opacity-0' : ''
          }`}
          style={{ animationDelay: '2.2s' }}
        >
          ketuk di mana saja untuk masuk
        </span>
      </div>
    </div>
  )
}
