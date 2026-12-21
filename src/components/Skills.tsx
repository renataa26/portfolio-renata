import Reveal from './Reveal'
import TiltCard from './TiltCard'
import { profile } from '../data/content'
import { tintClass } from '../lib/tints'

export default function Skills() {
  return (
    <section id="keahlian" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-deep">Keahlian</p>
          <h2 className="mt-2 text-balance text-3xl font-extrabold sm:text-4xl">
            Bahasa & teknologi yang sedang kupelajari
          </h2>
          <p className="mt-3 max-w-2xl text-ink-soft">
            Bukan daftar "sudah mahir semua": ini yang sedang aku pelajari dan pakai di proyek kecil.
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {profile.skills.map((s, i) => (
            <Reveal key={s.name} delay={i * 60}>
              <TiltCard strength={6} className="card group h-full p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-xl font-bold">{s.name}</p>
                    <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">{s.kind}</p>
                  </div>
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-2xl font-display text-sm font-extrabold ${tintClass[s.tint]}`}>
                    {s.name.slice(0, 2)}
                  </span>
                </div>
                <p className="mt-4 text-sm text-ink-soft">{s.note}</p>
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${tintClass[s.tint]} transition-[width] duration-700 group-hover:w-full`}
                    style={{ width: `${45 + i * 6}%` }}
                  />
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
