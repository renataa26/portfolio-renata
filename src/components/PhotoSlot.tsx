import { Camera } from 'lucide-react'

interface Props {
  /** Path foto, mis. '/foto/renata.jpg'. Kosong = tampil slot kosong. */
  photo?: string
  name: string
  /** 'compact' = baris kecil, 'portrait' = kartu besar vertikal. */
  variant?: 'compact' | 'portrait'
}

/**
 * Slot foto profil. Isi `heroPhoto` di src/data/content.ts untuk menampilkan gambar;
 * taruh file-nya di public/foto/.
 */
export default function PhotoSlot({ photo, name, variant = 'compact' }: Props) {
  if (variant === 'portrait') {
    return (
      <figure className="card mx-auto w-full max-w-[26rem] overflow-hidden p-3">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.4rem] bg-gradient-to-br from-pink/80 via-blue/60 to-mint/70">
          {photo ? (
            <img src={photo} alt={`Foto ${name}`} className="h-full w-full object-cover" />
          ) : (
            <div className="grid h-full place-items-center p-3">
              <div className="flex flex-col items-center gap-1.5 rounded-xl border border-dashed border-white/25 bg-white/5 px-3 py-3 text-center">
                <Camera size={17} className="text-ink-soft" />
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-ink-soft">
                  Slot foto
                </span>
                <span className="max-w-[8.5rem] text-[10px] font-semibold leading-snug text-ink-soft/90">
                  Taruh fotomu di public/foto/ lalu isi heroPhoto di content.ts
                </span>
              </div>
            </div>
          )}
        </div>
        <figcaption className="flex items-center justify-between gap-2 px-1.5 pb-0.5 pt-2.5">
          <p className="font-display text-sm font-bold leading-tight">{name}</p>
          <span className="chip bg-pink/70 text-[10px]">Foto</span>
        </figcaption>
      </figure>
    )
  }

  return (
    <figure className="card flex items-center gap-4 p-4">
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-pink/80 via-blue/60 to-mint/70 sm:h-24 sm:w-24">
        {photo ? (
          <img src={photo} alt={`Foto ${name}`} className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full place-items-center">
            <div className="flex flex-col items-center gap-1 rounded-xl border border-dashed border-white/25 bg-white/5 px-2 py-1.5 text-center">
              <Camera size={16} className="text-ink-soft" />
              <span className="text-[9px] font-extrabold uppercase tracking-wider text-ink-soft">Slot foto</span>
            </div>
          </div>
        )}
      </div>
      <figcaption className="min-w-0">
        <p className="font-display text-base font-bold leading-tight">{name}</p>
        <p className="mt-0.5 text-xs font-semibold text-ink-soft">
          {photo ? 'Fotoku' : 'Slot kosong: tinggal isi file fotomu di sini.'}
        </p>
      </figcaption>
    </figure>
  )
}
