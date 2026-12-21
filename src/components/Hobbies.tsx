import DrawingGallery from './DrawingGallery'
import { Heart, ImagePlus } from 'lucide-react'
import Reveal from './Reveal'
import TiltCard from './TiltCard'
import { profile } from '../data/content'

const tints = ['from-pink/80 to-pink/20', 'from-blue/80 to-blue/20', 'from-mint/80 to-mint/20', 'from-lilac/80 to-lilac/20']
const chips = ['bg-pink/70', 'bg-blue/70', 'bg-mint/70', 'bg-lilac/70']
const editingPhotos = Array.from({ length: 4 }, (_, i) => `${import.meta.env.BASE_URL}hobi/editing/editing-${i + 1}.jpeg`)
const bakingPhotos = Array.from({ length: 3 }, (_, i) => `${import.meta.env.BASE_URL}hobi/baking/baking-${i + 1}.jpeg`)
const galleries: Record<string, string[]> = { Editing: editingPhotos, Baking: bakingPhotos }

/**
 * Kartu hobi dengan slot foto.
 * Isi `photo` di src/data/content.ts (mis. '/hobi/drawing.jpg') untuk menampilkan gambar.
 */
export default function Hobbies() {
  const loop = [...profile.hobbies, ...profile.hobbies]

  return (
    <section id="hobi" className="scroll-mt-24 overflow-hidden py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-lilac-deep">Hobi</p>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">Hal-hal yang membuatku senang</h2>
          <p className="mt-3 max-w-xl text-ink-soft">
            Setiap hobi punya slot foto sendiri: tinggal isi file gambarnya, lalu kartunya langsung tampil.
          </p>
        </Reveal>
      </div>

      <div className="mt-6 overflow-hidden" aria-label={`Hobi: ${profile.hobbies.map((h) => h.name).join(', ')}`}>
        <div className="flex w-max animate-marquee gap-3 pr-3 hover:[animation-play-state:paused]">
          {loop.map((h, i) => (
            <span
              key={`${h.name}-${i}`}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-3 font-display text-base font-bold ${chips[i % chips.length]}`}
            >
              <Heart size={15} /> {h.name}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 grid max-w-6xl grid-cols-2 gap-4 px-4 sm:px-6 lg:grid-cols-4">
        {profile.hobbies.map((h, i) => (
          <Reveal key={h.name} delay={i * 60}>
            <TiltCard strength={6} className="card group h-full overflow-hidden p-0">
              <div className={`relative aspect-[4/3] bg-gradient-to-br ${tints[i % tints.length]}`}>
                {h.name === 'Drawing' ? <DrawingGallery /> : galleries[h.name] ? <DrawingGallery name={h.name} photos={galleries[h.name]} /> : h.photo ? (
                  <img
                    src={h.photo}
                    alt={`Foto hobi ${h.name}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="grid h-full place-items-center">
                    <div className="flex flex-col items-center gap-1.5 rounded-2xl border border-dashed border-white/25 bg-white/5 px-4 py-3 text-center">
                      <ImagePlus size={20} className="text-ink-soft" />
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-ink-soft">
                        Slot foto
                      </span>
                    </div>
                  </div>
                )}
              </div>
              <div className="flex items-center justify-between gap-2 p-4">
                <p className="font-display text-base font-bold">{h.name}</p>
                <Heart size={15} className="text-pink-deep" />
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}


