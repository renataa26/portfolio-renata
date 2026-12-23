import { Award, PencilLine, Trophy } from 'lucide-react'
import Reveal from './Reveal'
import TiltCard from './TiltCard'
import type { Achievement, Certificate } from '../data/content'

interface Props {
  certificates: Certificate[]
  achievements: Achievement[]
}

/**
 * Dua kolom: sertifikat (kartu dengan slot gambar) dan prestasi (piala + year).
 * Semua slot tinggal diisi lewat src/data/content.ts.
 */
export default function Certificates({ certificates, achievements }: Props) {
  return (
    <section id="sertifikat" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* SERTIFIKAT */}
          <div>
            <Reveal>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-deep">Sertifikat</p>
              <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">Sertifikat &amp; pelatihan</h2>
              <p className="mt-3 max-w-md text-ink-soft">
                Hasil belajar yang sudah diselesaikan. Slot gambar di kartu tinggal diisi file sertifikatnya.
              </p>
            </Reveal>

            <div className="mt-8 grid gap-4">
              {certificates.map((c, i) => (
                <Reveal key={c.title} delay={i * 80}>
                  <TiltCard strength={4} className="card flex items-center gap-4 p-4">
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-blue/70 via-lilac/60 to-mint/60">
                      {c.file ? (
                        <a href={c.pdf ?? c.file} target="_blank" rel="noreferrer" aria-label={`Lihat sertifikat ${c.title}`} className="block h-full w-full bg-white">
                          <img
                            src={c.file}
                            alt={`Sertifikat ${c.title}`}
                            loading="lazy"
                            className="h-full w-full object-contain"
                          />
                        </a>
                      ) : (
                        <div className="grid h-full place-items-center">
                          <div className="flex flex-col items-center gap-1 rounded-lg border border-dashed border-white/25 bg-white/5 px-2 py-1.5 text-center">
                            <Award size={16} className="text-ink-soft" />
                            <span className="text-[9px] font-extrabold uppercase tracking-wider text-ink-soft">
                              Slot gambar
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-display text-base font-bold leading-tight">{c.title}</p>
                        <span className="chip bg-blue/70 shrink-0 text-[10px]">{c.year}</span>
                      </div>
                      <p className="mt-0.5 text-sm font-semibold text-ink-soft">{c.issuer}</p>
                    </div>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>

          {/* PRESTASI */}
          <div>
            <Reveal>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-pink-deep">Prestasi</p>
              <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">Pencapaian &amp; penghargaan</h2>
              <p className="mt-3 max-w-md text-ink-soft">
                Lomba, kompetisi, atau apresiasi yang pernah diraih. Slot di bawah siap diisi kapan saja.
              </p>
            </Reveal>

            <div className="mt-8 grid gap-4">
              {achievements.map((a, i) => (
                <Reveal key={a.title} delay={i * 80}>
                  <div className="card flex items-start gap-4 p-5">
                    {a.file ? (
                      <a href={a.file} target="_blank" rel="noreferrer" aria-label={`Lihat foto ${a.title}`} className="block h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-white">
                        <img src={a.file} alt={`Foto prestasi ${a.title}`} loading="lazy" className="h-full w-full object-contain" />
                      </a>
                    ) : (
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-pink/70 text-ink">
                        <Trophy size={18} />
                      </span>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-display text-base font-bold leading-tight">{a.title}</p>
                        <span className="chip bg-pink/70 shrink-0 text-[10px]">{a.year}</span>
                      </div>
                      {a.detail ? (
                        <p className="mt-1 text-sm text-ink-soft">{a.detail}</p>
                      ) : (
                        <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-ink-soft/80">
                          <PencilLine size={13} /> Slot kosong, siap diisi
                        </p>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
