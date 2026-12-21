import { Github, Mail, MapPin, MessageCircle, Copy, Check, Phone, MessagesSquare } from 'lucide-react'
import { useState } from 'react'
import Reveal from './Reveal'
import { profile } from '../data/content'

/** Tampilkan nomor internasional (628…) sebagai 08… agar akrab dilihat orang Indonesia. */
function prettyWa(num: string) {
  if (!num) return ''
  if (num.startsWith('62')) return '0' + num.slice(2)
  return num
}

/** Discord bisa diisi URL profil atau ID numerik; username saja tidak bisa dijadikan tautan. */
function discordHref(v: string) {
  if (!v) return ''
  if (/^https?:\/\//i.test(v)) return v
  if (/^\d+$/.test(v)) return `https://discord.com/users/${v}`
  return ''
}

/**
 * Kontak cepat: email & WhatsApp (bisa disalin), lokasi, GitHub, dan tautan sosial yang sudah terisi.
 */
export default function Contact() {
  const [copied, setCopied] = useState<'email' | 'wa' | 'discord' | null>(null)
  const email = profile.email ?? ''
  const wa = profile.whatsapp ?? ''
  const discord = profile.discord ?? ''
  const discordUrl = discordHref(discord)

  async function copy(kind: 'email' | 'wa' | 'discord', value: string) {
    if (!value) return
    try {
      await navigator.clipboard.writeText(value)
      setCopied(kind)
      window.setTimeout(() => setCopied(null), 1600)
    } catch {
      setCopied(null)
    }
  }

  const socials = profile.socials.filter((s) => s.url)

  return (
    <section id="kontak" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-mint-deep">Kontak</p>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">Ayo terhubung</h2>
          <p className="mt-3 max-w-xl text-ink-soft">
            Terbuka untuk tanya-jawab, kolaborasi proyek sekolah, atau sekadar ngobrol soal web.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Reveal delay={60}>
            <div className="card flex h-full flex-col gap-3 p-5">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-mint/70 text-ink">
                <Mail size={18} />
              </span>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-ink-soft">Email</p>
                <p className="mt-0.5 break-all font-display text-base font-bold">
                  {email || 'Belum diisi'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => copy('email', email)}
                disabled={!email}
                className="mt-auto inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-bold transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {copied === 'email' ? <Check size={14} /> : <Copy size={14} />}
                {copied === 'email' ? 'Tersalin!' : 'Salin email'}
              </button>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="card flex h-full flex-col gap-3 p-5">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-300/70 text-ink">
                <Phone size={18} />
              </span>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-ink-soft">WhatsApp</p>
                <p className="mt-0.5 font-display text-base font-bold">
                  {wa ? prettyWa(wa) : 'Belum diisi'}
                </p>
              </div>
              <div className="mt-auto flex flex-wrap gap-2">
                {wa && (
                  <a
                    href={`https://wa.me/${wa}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-emerald-300/80 px-3.5 py-2 text-xs font-bold text-ink transition-colors hover:bg-emerald-300"
                  >
                    <MessageCircle size={14} /> Chat
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => copy('wa', wa)}
                  disabled={!wa}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-bold transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {copied === 'wa' ? <Check size={14} /> : <Copy size={14} />}
                  {copied === 'wa' ? 'Tersalin!' : 'Salin nomor'}
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="card flex h-full flex-col gap-3 p-5">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-indigo-300/70 text-ink">
                <MessagesSquare size={18} />
              </span>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-ink-soft">Discord</p>
                <p className="mt-0.5 break-all font-display text-base font-bold">
                  {discord || 'Belum diisi'}
                </p>
              </div>
              <div className="mt-auto flex flex-wrap gap-2">
                {discordUrl && (
                  <a
                    href={discordUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-indigo-300/80 px-3.5 py-2 text-xs font-bold text-ink transition-colors hover:bg-indigo-300"
                  >
                    <MessagesSquare size={14} /> Buka profil
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => copy('discord', discord)}
                  disabled={!discord}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-bold transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {copied === 'discord' ? <Check size={14} /> : <Copy size={14} />}
                  {copied === 'discord' ? 'Tersalin!' : 'Salin username'}
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="card flex h-full flex-col gap-3 p-5">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-blue/70 text-ink">
                <MapPin size={18} />
              </span>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-ink-soft">Lokasi</p>
                <p className="mt-0.5 font-display text-base font-bold leading-tight">Surabaya, Indonesia</p>
              </div>
              <p className="mt-auto text-xs font-semibold text-ink-soft">
                {profile.school} · zona waktu WIB (UTC+7)
              </p>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <div className="card flex h-full flex-col gap-3 p-5">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-lilac/70 text-ink">
                <Github size={18} />
              </span>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-ink-soft">GitHub</p>
                <p className="mt-0.5 font-display text-base font-bold">renataa26</p>
              </div>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-lilac/70 px-3.5 py-2 text-xs font-bold text-ink transition-colors hover:bg-lilac"
              >
                Buka profil
              </a>
            </div>
          </Reveal>
        </div>

        {socials.length > 0 && (
          <Reveal delay={220}>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <MessageCircle size={15} className="text-ink-soft" />
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-bold hover:bg-white/20"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
