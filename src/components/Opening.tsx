import { useEffect, useState, type CSSProperties } from 'react'
import { Code2, Heart, Rocket, Sparkles } from 'lucide-react'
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

/** Huruf-huruf nama yang muncul satu per satu dengan pantulan. */
function BouncyName({ name }: { name: string }) {
  return (
    <span className="neon-pink inline-flex" aria-label={name}>
      {name.split('').map((ch, i) => (
        <span
          key={i}
          aria-hidden
          className="op-bounce inline-block"
          style={{ animationDelay: `${0.45 + i * 0.09}s` }}
        >
          {ch}
        </span>
      ))}
    </span>
  )
}

/**
 * Opening screen saat halaman pertama dibuka: layar penuh bertema galaksi dengan
 * sapaan untuk Renata, tombol "Masuk portofolio" (atau auto masuk setelah beberapa
 * detik), lalu tirai terangkat ke atas memperlihatkan isi website.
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
    const t = window.setTimeout(() => close(), 5600)
    return () => {
      window.clearTimeout(t)
      if (!leaving) document.body.style.overflow = prev
    }
  }, [visible, leaving])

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
      className={`fixed inset-0 z-[100] grid place-items-center overflow-hidden ${leaving ? 'pointer-events-none' : ''}`}
      role="dialog"
      aria-label="Opening portofolio"
    >
      {/* tirai: menyusut ke atas membuka halaman di belakangnya, dengan sedikit glow pink di tepinya */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[#1c1a20] shadow-[inset_0_-40px_60px_-40px_rgba(255,158,196,0.55)] transition-[clip-path] duration-[950ms] ease-[cubic-bezier(.65,0,.15,1)]"
        style={{ clipPath: leaving ? 'inset(0 0 100% 0)' : 'inset(0 0 0 0)' }}
      />

      {/* isi opening: zoom lembut saat keluar */}
      <div
        className={`absolute inset-0 transition-all duration-[950ms] ease-[cubic-bezier(.65,0,.15,1)] ${
          leaving ? 'scale-[1.06] opacity-0 blur-[3px]' : 'scale-100 opacity-100 blur-0'
        }`}
      >
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-pink/20 blur-3xl" />
          <div className="absolute -right-16 bottom-1/4 h-80 w-80 rounded-full bg-blue/20 blur-3xl" />
          <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lilac/10 blur-3xl" />
          <span className="meteor" style={{ left: '70%', top: '8%', width: '120px', '--meteor-duration': '2.4s', '--meteor-drift': '80px' } as CSSProperties} />
          <span className="meteor" style={{ left: '40%', top: '2%', width: '90px', '--meteor-duration': '2s', '--meteor-drift': '60px', animationDelay: '1.2s' } as CSSProperties} />
          <span className="meteor" style={{ left: '85%', top: '30%', width: '100px', '--meteor-duration': '2.6s', '--meteor-drift': '70px', animationDelay: '2s' } as CSSProperties} />
          {/* ikon lucu mengambang */}
          <span className="op-float absolute left-[14%] top-[22%] text-pink-deep/70" style={{ animationDelay: '0s' }}>
            <Heart size={22} fill="currentColor" />
          </span>
          <span className="op-float absolute right-[16%] top-[18%] text-blue-deep/70" style={{ animationDelay: '1.1s' }}>
            <Code2 size={24} />
          </span>
          <span className="op-float absolute left-[20%] bottom-[24%] text-lilac-deep/70" style={{ animationDelay: '2s' }}>
            <Sparkles size={22} />
          </span>
          <span className="op-float absolute right-[18%] bottom-[20%] text-mint-deep/70" style={{ animationDelay: '0.7s' }}>
            <Heart size={18} fill="currentColor" />
          </span>
        </div>

        <div className="relative grid h-full place-items-center px-4">
          <div className="flex flex-col items-center gap-6 text-center">
            <span className="op-pop chip w-fit border border-white/15 bg-white/10 text-[#f4eef7]" style={{ animationDelay: '0.1s' }}>
              <Sparkles size={14} className="text-pink-deep" /> Portofolio {new Date().getFullYear()}
            </span>

            <div>
              <p className="font-display text-5xl font-extrabold leading-tight sm:text-7xl">
                <span className="op-slide inline-block" style={{ animationDelay: '0.25s' }}>
                  Halo, aku
                </span>{' '}
                <BouncyName name={`${profile.nick}!`} />
              </p>
              <p
                className="op-slide mt-3 flex items-center justify-center gap-2 text-lg font-bold text-ink-soft"
                style={{ animationDelay: '1.15s' }}
              >
                <Code2 size={18} className="text-blue-deep" />
                Full Stack Developer
                <Heart size={16} className="text-pink-deep" />
              </p>
            </div>

            <p className="op-slide max-w-md text-base text-ink-soft" style={{ animationDelay: '1.3s' }}>
              {profile.tagline}
            </p>

            <div className="op-pop relative" style={{ animationDelay: '1.45s' }}>
              {/* cincin cahaya berdenyut di belakang tombol */}
              <span aria-hidden className="op-ring absolute inset-0 rounded-full border-2 border-pink-deep/60" />
              <button
                type="button"
                onClick={close}
                className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-deep to-[#ff6fb5] px-7 py-3.5 text-base font-extrabold text-[#1c1a20] shadow-[0_0_24px_rgba(255,158,196,0.5)] transition-transform hover:-translate-y-1 hover:shadow-[0_0_36px_rgba(255,158,196,0.8)]"
              >
                <Rocket size={19} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                Masuk portofolio
              </button>
            </div>

            <span className="op-slide text-xs font-semibold text-ink-soft/80" style={{ animationDelay: '1.6s' }}>
              atau tunggu sebentar, aku masuk sendiri
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
