import { Github, Mail } from 'lucide-react'
import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="mt-8 border-t border-white/10 bg-black/20 py-10 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-display text-lg font-bold">
            {profile.name}
            <span className="text-pink-deep">.</span>
          </p>
          <p className="mt-1 text-sm text-ink-soft">
            Pelajar {profile.school} · suka belajar hal baru · dibuat dengan React, Tailwind & three.js.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold hover:bg-white/20"
          >
            <Github size={15} /> @renataa26
          </a>
          <a
            href={`${profile.github}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-pink/70 px-4 py-2 text-sm font-bold hover:bg-pink"
          >
            <Mail size={15} /> Sapa lewat GitHub
          </a>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-6xl px-4 text-xs font-semibold text-ink-soft sm:px-6">
        © {new Date().getFullYear()} Renata Aulia Yusuf. Dibuat untuk belajar.
      </p>
    </footer>
  )
}
