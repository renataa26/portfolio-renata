import {
  Instagram,
  Linkedin,
  Link2,
  Mail,
  Music2,
  Twitter,
  Youtube,
  type LucideIcon,
} from 'lucide-react'
import { profile } from '../data/content'

const ICONS: Record<string, LucideIcon> = {
  Instagram: Instagram,
  TikTok: Music2,
  'X / Twitter': Twitter,
  LinkedIn: Linkedin,
  YouTube: Youtube,
  Email: Mail,
}

const TINTS = ['bg-pink/70', 'bg-blue/70', 'bg-mint/70', 'bg-lilac/70']

/**
 * Slot tautan media sosial. Isi `url` di src/data/content.ts (`profile.socials`).
 * Slot yang url-nya kosong tampil sebagai placeholder "Segera diisi".
 */
export default function SocialLinks() {
  return (
    <div>
      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-pink-deep">Media sosial</p>
      <ul className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {profile.socials.map((s, i) => {
          const Icon = ICONS[s.name] ?? Link2
          const filled = Boolean(s.url)
          const content = (
            <>
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl text-ink ${TINTS[i % TINTS.length]}`}>
                <Icon size={16} />
              </span>
              <span className="min-w-0">
                <span className="block truncate font-display text-sm font-bold leading-tight">{s.name}</span>
                <span className="block truncate text-[11px] font-semibold text-ink-soft">
                  {filled ? 'Buka profil' : 'Segera diisi'}
                </span>
              </span>
            </>
          )
          return (
            <li key={s.name}>
              {filled ? (
                <a
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="card flex items-center gap-2.5 p-2.5 transition-transform hover:-translate-y-0.5"
                >
                  {content}
                </a>
              ) : (
                <div
                  className="flex items-center gap-2.5 rounded-[1.75rem] border border-dashed border-white/25 bg-white/[0.03] p-2.5"
                  title="Isi url di src/data/content.ts"
                >
                  {content}
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
