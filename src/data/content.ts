import posterAward from '../../asset/sertifikatprestasi/Road to EECCIS 2026 – 3rd Place Poster Award (Renata Aulia Yusuf).jpg.jpeg'

export interface Skill {
  name: string
  kind: string
  note: string
  tint: 'pink' | 'blue' | 'mint' | 'lilac'
}

export interface Project {
  name: string
  description: string
  language: string
  url: string
  tint: 'pink' | 'blue' | 'mint' | 'lilac'
}

export interface Hobby {
  name: string
  /** Kosongkan agar slot foto di kartu hobi tampil sebagai placeholder. */
  photo?: string
}

export interface Experience {
  year: string
  title: string
  place: string
  /** Kosongkan untuk slot pengalaman yang belum diisi. */
  detail?: string
  /** Status organisasi: 'aktif' = hijau, 'tidak aktif' = abu-abu. Kosongkan tanpa badge. */
  status?: 'aktif' | 'tidak aktif'
}

export interface Social {
  /** Nama platform, mis. 'Instagram'. */
  name: string
  /** URL lengkap, mis. 'https://instagram.com/username'. Kosongkan dulu jika belum ada. */
  url: string
}

export interface Certificate {
  title: string
  issuer: string
  year: string
  /** Path gambar sertifikat, mis. '/sertifikat/web-dasar.jpg'. Kosong = slot kosong. */
  file?: string
}

export interface Achievement {
  title: string
  year: string
  /** Foto bukti prestasi. */
  file?: string
  /** Kosongkan untuk slot yang belum diisi. */
  detail?: string
}

export interface Profile {
  name: string
  nick: string
  school: string
  status: string
  tagline: string
  about: string
  github: string
  /** Alamat email untuk bagian kontak. Kosongkan jika belum ada. */
  email?: string
  /** Nomor WhatsApp format internasional tanpa + mis. '6281234567890'. Kosongkan jika belum ada. */
  whatsapp?: string
  /** Username atau URL Discord, mis. 'renataa26' atau 'https://discord.com/users/123'. Kosongkan jika belum ada. */
  discord?: string
  /** Foto hero, mis. '/foto/renata.jpg'. Kosongkan untuk slot kosong. */
  heroPhoto?: string
  /** Slot media sosial: tinggal ganti url. */
  socials: Social[]
  hobbies: Hobby[]
  experiences: Experience[]
  skills: Skill[]
  projects: Project[]
  certificates: Certificate[]
  achievements: Achievement[]
}

export const profile: Profile = {
  name: 'Renata Aulia Yusuf',
  nick: 'Renata',
  heroPhoto: `${import.meta.env.BASE_URL}foto/renata.jpeg`,
  school: 'SMKN 2 Surabaya',
  status: 'Masih bersekolah',
  tagline: 'Suka belajar hal baru, satu eksperimen setiap hari.',
  about:
    'Halo! Aku Renata Aulia Yusuf, pelajar SMKN 2 Surabaya. Aku punya banyak hobi yang berganti-ganti sesuai suasana hati, dan aku paling senang ketika bisa belajar sesuatu yang benar-benar baru. Dari situlah aku mulai menulis kode: penasaran bagaimana sebuah halaman web bisa bergerak, lalu mencoba membuatnya sendiri.',
  github: 'https://github.com/renataa26',
  email: 'renataauliaysf01@gmail.com',
  whatsapp: '6285755207358',
  discord: '',
  socials: [
    { name: 'Instagram', url: 'https://www.instagram.com/lllrenaataa?evlk=a2J3NDhwMXpkcHlu' },
    { name: 'TikTok', url: 'https://www.tiktok.com/@udoncarbonaraakk' },
    { name: 'LinkedIn', url: '' },
    { name: 'Email', url: 'mailto:renataauliaysf01@gmail.com' },
  ],
  hobbies: [
    { name: 'Drawing' },
    { name: 'Crafting' },
    { name: 'Baking' },
    { name: 'Editing' },
  ],
  experiences: [
    {
      year: '2026',
      title: 'Ekskul Robotik',
      place: 'ELITE',
      status: 'aktif',
      detail: 'Merancang dan merakit robot bersama tim, ikut sesi latihan rutin.',
    },
    {
      year: '20__',
      title: 'Slot pengalaman 2',
      place: 'Nama acara / organisasi',
      status: 'tidak aktif',
    },
  ],
  skills: [
    { name: 'PHP', kind: 'Bahasa', note: 'Backend & halaman dinamis', tint: 'lilac' },
    { name: 'JavaScript', kind: 'Bahasa', note: 'Interaksi di browser', tint: 'blue' },
    { name: 'Node.js', kind: 'Runtime', note: 'Server & tools berbasis JS', tint: 'mint' },
    { name: 'Python', kind: 'Bahasa', note: 'Skrip & eksperimen kecil', tint: 'pink' },
    { name: 'CSS', kind: 'Styling', note: 'Tata letak dan warna', tint: 'blue' },
    { name: 'MySQL', kind: 'Database', note: 'Menyimpan dan mengolah data', tint: 'mint' },
  ],
  projects: [
    {
      name: 'restrip-photobooth',
      description:
        'Photobooth strip interaktif berbasis Node.js: ambil foto, susun jadi strip, simpan hasilnya.',
      language: 'JavaScript',
      url: 'https://github.com/renataa26/restrip-photobooth',
      tint: 'blue',
    },
    {
      name: 'rena-s-bakery',
      description:
        'Aplikasi web toko roti dengan Laravel + Blade, lengkap dengan halaman pesanan dan tampilan yang hangat.',
      language: 'Blade',
      url: 'https://github.com/renataa26/rena-s-bakery',
      tint: 'pink',
    },
    {
      name: 'Lettersgo',
      description:
        'Proyek latihan HTML & CSS: halaman bertema huruf yang rapi dan ringan.',
      language: 'CSS',
      url: 'https://github.com/renataa26/Lettersgo',
      tint: 'mint',
    },
    {
      name: 'renataa26',
      description:
        'Repo profil GitHub: kartu perkenalan yang tampil di halaman utama profilku.',
      language: 'Markdown',
      url: 'https://github.com/renataa26/renataa26',
      tint: 'lilac',
    },
  ],
  certificates: [
    { title: 'Slot sertifikat 1', issuer: 'Nama penerbit / lembaga', year: '20__' },
    { title: 'Slot sertifikat 2', issuer: 'Nama penerbit / lembaga', year: '20__' },
  ],
  achievements: [
    { title: '3rd Place Poster Award', year: '2026', detail: 'Road to EECCIS 2026', file: posterAward },
    {
      title: 'Ekskul Robotik ELITE',
      year: '2026',
      detail: 'Aktif mengikuti latihan dan merakit robot bersama tim.',
    },
  ],
}
