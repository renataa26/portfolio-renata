import { Briefcase, PencilLine } from 'lucide-react'
import Reveal from './Reveal'
import { profile } from '../data/content'

/**
 * Timeline pengalaman. Slot ada isi detailnya di src/data/content.ts (`profile.experiences`).
 */
export default function Experience() {
  return (
    <section id="pengalaman" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-pink-deep">Pengalaman</p>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">Perjalanan sejauh ini</h2>
          <p className="mt-3 max-w-xl text-ink-soft">
            Lomba, proyek sekolah, organisasi, atau kegiatan lain. Slot di bawah siap diisi kapan saja.
          </p>
        </Reveal>

        <ol className="relative mt-8 grid gap-4 border-l-2 border-dashed border-pink-deep/40 pl-6 sm:border-l-0 sm:pl-0">
          {profile.experiences.map((x, i) => {
            const filled = Boolean(x.detail)
            return (
              <Reveal key={`${x.title}-${i}`} delay={i * 70}>
                <li className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-[31px] top-6 grid h-4 w-4 place-items-center rounded-full border-2 border-white bg-pink-deep shadow-sm sm:hidden"
                  />
                  <div className="card flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:gap-5">
                    <div className="flex items-center gap-3 sm:w-32 sm:shrink-0">
                      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-lilac/70 text-ink">
                        <Briefcase size={17} />
                      </span>
                      <span className="font-display text-lg font-bold">{x.year}</span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-display text-lg font-bold leading-tight">{x.title}</p>
                        {x.status && (
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                              x.status === 'aktif'
                                ? 'bg-mint text-emerald-900'
                                : 'bg-ink/10 text-ink-soft'
                            }`}
                          >
                            <span
                              aria-hidden
                              className={`h-1.5 w-1.5 rounded-full ${
                                x.status === 'aktif' ? 'bg-mint-deep' : 'bg-ink-soft'
                              }`}
                            />
                            {x.status === 'aktif' ? 'Aktif' : 'Sudah tidak aktif'}
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-semibold text-ink-soft">{x.place}</p>
                      {filled ? (
                        <p className="mt-1.5 text-sm text-ink-soft">{x.detail}</p>
                      ) : (
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-bold text-ink-soft/80">
                          <PencilLine size={13} /> Slot kosong, siap diisi
                        </p>
                      )}
                    </div>
                  </div>
                </li>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
