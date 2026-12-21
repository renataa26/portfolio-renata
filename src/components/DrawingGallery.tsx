import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'

const drawingPhotos = Array.from({ length: 6 }, (_, i) => `${import.meta.env.BASE_URL}hobi/drawing/drawing-${i + 1}.jpg`)

interface Props {
  name?: string
  photos?: string[]
}

export default function DrawingGallery({ name = 'Drawing', photos = drawingPhotos }: Props) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => setIndex(i => (i + 1) % photos.length), 3500)
    return () => window.clearInterval(timer)
  }, [playing])

  const move = (step: number) => setIndex(i => (i + step + photos.length) % photos.length)

  return (
    <div className="relative aspect-square overflow-hidden bg-black/10" role="region" aria-label={`Galeri ${name}`}>
      <div className="flex h-full transition-transform duration-500 motion-reduce:transition-none" style={{ transform: `translateX(-${index * 100}%)` }}>
        {photos.map((src, i) => <img key={src} src={src} alt={`Gambar ${name} ${i + 1}`} aria-hidden={i !== index} loading="lazy" className="h-full w-full shrink-0 object-cover" />)}
      </div>
      <div className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-1 text-white">
        <button type="button" onClick={() => move(-1)} aria-label="Foto sebelumnya" className="rounded-full bg-black/65 p-1.5"><ChevronLeft size={16} /></button>
        <button type="button" onClick={() => setPlaying(p => !p)} aria-label={playing ? 'Jeda galeri' : 'Putar galeri'} className="rounded-full bg-black/65 px-2 py-1 text-xs">{playing ? <Pause size={14} /> : <Play size={14} />}</button>
        <span className="rounded-full bg-black/65 px-2 py-1 text-xs">{index + 1}/{photos.length}</span>
        <button type="button" onClick={() => move(1)} aria-label="Foto berikutnya" className="rounded-full bg-black/65 p-1.5"><ChevronRight size={16} /></button>
      </div>
    </div>
  )
}

