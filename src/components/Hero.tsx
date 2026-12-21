import { useEffect, useState } from 'react'
import { ArrowDown, Github, School, Sparkles, Code2, Server, Database } from 'lucide-react'
import PhotoSlot from './PhotoSlot'
import SocialLinks from './SocialLinks'
import { profile } from '../data/content'

/** Kata yang berganti-ganti dengan efek ketik di opening. */
const ROTATING = ['Web Developer', 'Creative Coder', 'Problem Solver']

function useTypewriter(words: string[]) {
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[wordIndex % words.length]
    let delay = deleting ? 45 : 95
    if (!deleting && text === word) delay = 1600
    else if (deleting && text === '') delay = 300

    const t = window.setTimeout(() => {
      if (!deleting) {
        if (text === word) setDeleting(true)
        else setText(word.slice(0, text.length + 1))
      } else {
        if (text === '') {
          setDeleting(false)
          setWordIndex((i) => i + 1)
        } else setText(word.slice(0, text.length - 1))
      }
    }, delay)
    return () => window.clearTimeout(t)
  }, [text, deleting, wordIndex, words])

  return text
}

export default function Hero() {
  const typed = useTypewriter(ROTATING)
  return (
    <section id="beranda" className="relative overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-32">
      <h1 className="sr-only">{profile.name} - portofolio full stack developer</h1>

      {/* lingkaran cahaya dekoratif di belakang teks */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-pink/20 blur-3xl sm:h-96 sm:w-96"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        {/* KIRI: opening full stack */}
        <div className="flex flex-col gap-5">
          <p className="chip w-fit border border-white/15 bg-white/10 text-[#f4eef7]">
            <Sparkles size={14} className="text-pink-deep" /> Halo, aku{' '}
            <span className="neon-pink font-display">Renata</span>
          </p>

          <p className="font-display text-4xl font-extrabold leading-[1.08] sm:text-5xl">
            Full Stack
            <br />
            <span className="neon-pink">
              {typed || '\u00a0'}
              <span className="caret" aria-hidden />
            </span>
          </p>
          <p className="sr-only">Front-end, back-end, dan database.</p>

          <p className="max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
            {profile.tagline} Aku {profile.name}, {profile.status.toLowerCase()} di {profile.school}
            , yang suka membangun web dari tampilan sampai server.
          </p>

          {/* ranah yang dikuasai: front-end, back-end, database */}
          <p className="flex flex-wrap items-center gap-2 text-sm font-bold text-ink-soft">
            <Code2 size={15} className="text-blue-deep" /> Front-end
            <span className="text-white/25">·</span>
            <Server size={15} className="text-mint-deep" /> Back-end
            <span className="text-white/25">·</span>
            <Database size={15} className="text-lilac-deep" /> Database
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#proyek"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-deep to-[#ff6fb5] px-5 py-3 text-sm font-bold text-[#1c1a20] shadow-[0_0_18px_rgba(255,158,196,0.45)] transition-transform hover:-translate-y-0.5"
            >
              Lihat proyekku
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-bold text-[#f4eef7] transition-colors hover:bg-white/20"
            >
              <Github size={16} /> renataa26
            </a>
            <a
              href="#tentang"
              className="inline-flex items-center gap-2 px-2 py-3 text-sm font-bold text-ink-soft hover:text-[#f4eef7]"
            >
              Kenali aku <ArrowDown size={15} />
            </a>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="chip border border-white/15 bg-white/10 text-[#f4eef7]">
              <School size={14} className="text-mint-deep" /> {profile.school}
            </span>
            <span className="chip bg-blue/70">Banyak hobi</span>
            <span className="chip bg-pink/70">Suka hal baru</span>
          </div>

          <SocialLinks />
        </div>

        {/* KANAN: slot foto pribadi (menggantikan scene 3D) */}
        <div className="animate-floaty">
          <PhotoSlot photo={profile.heroPhoto} name={profile.name} variant="portrait" />
        </div>
      </div>
    </section>
  )
}
