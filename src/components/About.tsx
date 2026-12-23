import { BookOpen, Heart, Sparkle, School } from 'lucide-react'
import Reveal from './Reveal'
import TiltCard from './TiltCard'
import { profile } from '../data/content'

const facts = [
  { icon: School, label: 'Sekolah', value: profile.school, tint: 'bg-mint/70' },
  { icon: BookOpen, label: 'Status', value: 'Masih bersekolah', tint: 'bg-blue/70' },
  { icon: Heart, label: 'Hobi', value: 'Banyak & berganti-ganti', tint: 'bg-pink/70' },
  { icon: Sparkle, label: 'Suka', value: 'Belajar hal baru', tint: 'bg-lilac/70' },
]

export default function About() {
  return (
    <section id="tentang" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-pink-deep">Tentang</p>
          <h2 className="mt-2 max-w-2xl text-balance text-3xl font-extrabold sm:text-4xl">
            Kenalan dulu, yuk.
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <Reveal delay={80}>
            <TiltCard strength={3} className="card h-full">
              <div className="max-h-64 space-y-4 overflow-y-auto pr-3 text-base leading-relaxed text-ink-soft sm:text-lg [scrollbar-width:thin] [scrollbar-color:#ffffff40_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/25 [&::-webkit-scrollbar-track]:bg-transparent">
                {profile.about.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <p className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm font-semibold text-[#f4eef7]">
                Hobiku sering berubah, dan itu bukan masalah: setiap hobi baru jadi cara lain untuk belajar.
                Kalau ada sesuatu yang belum pernah aku coba, biasanya aku langsung penasaran.
              </p>
            </TiltCard>
          </Reveal>

          <div className="grid grid-cols-2 gap-4">
            {facts.map((f, i) => (
              <Reveal key={f.label} delay={120 + i * 60}>
                <div className="card flex h-full flex-col justify-between gap-3 p-5">
                  <span className={`grid h-10 w-10 place-items-center rounded-2xl text-ink ${f.tint}`}>
                    <f.icon size={18} />
                  </span>
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-ink-soft">
                      {f.label}
                    </p>
                    <p className="mt-0.5 font-display text-base font-bold leading-tight">{f.value}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
