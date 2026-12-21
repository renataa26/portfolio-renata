import { useEffect, useState } from 'react'
import { Github, Menu, X } from 'lucide-react'
import { profile } from '../data/content'

const links = [
  { id: 'tentang', label: 'Tentang' },
  { id: 'keahlian', label: 'Keahlian' },
  { id: 'proyek', label: 'Proyek' },
  { id: 'pengalaman', label: 'Pengalaman' },
  { id: 'sertifikat', label: 'Sertifikat' },
  { id: 'hobi', label: 'Hobi' },
  { id: 'kontak', label: 'Kontak' },
]

export default function Header() {
  const [active, setActive] = useState('beranda')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const ids = ['beranda', ...links.map((l) => l.id)]
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? 'glass shadow-[0_12px_30px_-20px_rgba(74,63,85,0.5)]' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#beranda" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-2xl bg-gradient-to-br from-pink to-blue font-display text-lg font-extrabold shadow-sm">
            R
          </span>
          <span className="font-display text-lg font-bold leading-none">
            {profile.nick}
            <span className="text-pink-deep">.</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                active === l.id ? 'bg-white/10 text-[#f4eef7]' : 'text-ink-soft hover:bg-white/5 hover:text-[#f4eef7]'
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="ml-2 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-deep to-[#ff6fb5] px-4 py-2 text-sm font-bold text-[#1c1a20] transition-transform hover:-translate-y-0.5"
          >
            <Github size={16} /> GitHub
          </a>
        </nav>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full bg-white/10 md:hidden"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <nav className="glass border-t border-white/60 px-4 pb-4 pt-2 md:hidden" aria-label="Navigasi seluler">
          <ul className="grid gap-1">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className={`block rounded-2xl px-4 py-3 text-sm font-bold ${
                    active === l.id ? 'bg-white/10 text-[#f4eef7]' : 'text-ink-soft'
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="mt-1 flex items-center gap-2 rounded-2xl bg-gradient-to-r from-pink-deep to-[#ff6fb5] px-4 py-3 text-sm font-bold text-[#1c1a20]"
              >
                <Github size={16} /> GitHub
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
