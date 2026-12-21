import { useMemo, useState } from 'react'
import { ArrowUpRight, Github } from 'lucide-react'
import Reveal from './Reveal'
import TiltCard from './TiltCard'
import { profile } from '../data/content'
import { tintClass, tintRing } from '../lib/tints'

export default function Projects() {
  const languages = useMemo(
    () => ['Semua', ...Array.from(new Set(profile.projects.map((p) => p.language)))],
    [],
  )
  const [filter, setFilter] = useState('Semua')
  const shown = profile.projects.filter((p) => filter === 'Semua' || p.language === filter)

  return (
    <section id="proyek" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-mint-deep">Proyek</p>
              <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">Yang sudah kubuat</h2>
              <p className="mt-3 max-w-xl text-ink-soft">
                Diambil langsung dari repo publik GitHub-ku, <span className="font-bold text-[#f4eef7]">@renataa26</span>.
              </p>
            </div>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold hover:bg-white/20"
            >
              <Github size={15} /> Semua repo
            </a>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Filter proyek">
            {languages.map((lang) => (
              <button
                key={lang}
                type="button"
                role="tab"
                aria-selected={filter === lang}
                onClick={() => setFilter(lang)}
                className={`chip shrink-0 border transition-colors ${
                  filter === lang
                    ? 'border-pink-deep bg-pink-deep text-[#1c1a20]'
                    : 'border-white/15 bg-white/10 text-ink-soft hover:text-[#f4eef7]'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {shown.map((p, i) => (
            <Reveal key={p.name} delay={i * 70}>
              <TiltCard strength={5} className="card group flex h-full flex-col overflow-hidden p-0">
                <div className={`relative h-28 bg-gradient-to-br ${tintRing[p.tint]} p-5`}>
                  <span className="absolute right-4 top-4 rounded-full bg-white/85 px-3 py-1 text-[11px] font-extrabold text-ink">
                    {p.language}
                  </span>
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/85 font-display text-xl font-extrabold shadow-sm">
                    {p.name.charAt(0).toUpperCase()}
                  </span>
                  <div className="absolute inset-x-5 bottom-3 flex gap-1.5" aria-hidden>
                    <span className="h-1.5 w-10 rounded-full bg-white/80" />
                    <span className="h-1.5 w-5 rounded-full bg-white/60" />
                    <span className="h-1.5 w-3 rounded-full bg-white/40" />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-bold leading-tight">{p.name}</h3>
                  <p className="mt-2 flex-1 text-sm text-ink-soft">{p.description}</p>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className={`chip ${tintClass[p.tint]}`}>{p.language}</span>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-extrabold text-[#f4eef7] underline decoration-pink-deep decoration-2 underline-offset-4 hover:text-pink-deep"
                    >
                      Buka repo <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
