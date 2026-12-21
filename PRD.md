# PRD - Portofolio Interaktif Renata Aulia Yusuf

**Versi:** 1.0
**Pemilik:** Renata Aulia Yusuf
**Lokasi proyek:** `C:/xampp/htdocs/portfolio-renata`

## 1. Ringkasan

Website portofolio pribadi satu halaman (one-page) yang interaktif dan playful dengan tema warna
pink soft, biru muda, dan hijau pastel. Menampilkan profil, keahlian, proyek GitHub
(`renataa26`), dan hobi, dilengkapi elemen 3D yang bisa diputar, diklik, dan digerakkan.

## 2. Tujuan

1. Menjadi kartu nama digital yang bisa dibuka dari browser mana pun (lokal XAMPP maupun hosting statis).
2. Menunjukkan kemampuan nyata lewat proyek dari GitHub, bukan klaim kosong.
3. Memberi kesan "suka belajar hal baru" lewat interaksi kecil yang menyenangkan (3D, hover, filter).
4. Tetap cepat dan rapi di HP maupun laptop.

## 3. Pengguna & Kebutuhan

| Pengguna | Kebutuhan |
| --- | --- |
| Guru / pembimbing | Melihat identitas, sekolah, dan hasil proyek dengan cepat. |
| Rekruter / komunitas | Melihat skill (PHP, JavaScript, Node.js, Python, CSS, MySQL) dan tautan repo asli. |
| Teman / pengunjung | Mengobrol, melihat hobi, menikmati interaksi 3D tanpa membingungkan. |

## 4. Ruang Lingkup

### Termasuk (v1)
- Header sticky dengan navigasi anchor + indikator section aktif.
- Hero: nama, status sekolah, tagline, **scene 3D interaktif**.
- Tentang: profil singkat, hobi, bahasa pemrograman yang dipelajari.
- Keahlian: kartu per teknologi yang dipelajari.
- Proyek: kartu dari repo GitHub publik `renataa26` (4 repo), bisa difilter.
- Hobi & Kontak: daftar hobi, tautan GitHub.
- Responsif 320px - desktop, animasi reveal saat scroll.

### Tidak termasuk (di luar v1)
- Backend / database / login.
- Admin panel untuk mengedit konten (konten statis di `src/data/`).
- Formulir kontak pengirim email (tanpa alamat email resmi; kontak lewat GitHub).

## 5. Data Konten

- Nama: Renata Aulia Yusuf
- Sekolah: SMKN 2 Surabaya (masih bersekolah)
- Hobi: banyak, berganti-ganti; suka hal baru
- Dipelajari: PHP, JavaScript, Node.js, Python, CSS, MySQL
- GitHub: https://github.com/renataa26

Repo yang ditampilkan (diambil 21 Des 2026 dari GitHub API publik):

| Repo | Bahasa utama | Tautan |
| --- | --- | --- |
| restrip-photobooth | JavaScript | https://github.com/renataa26/restrip-photobooth |
| rena-s-bakery | Blade | https://github.com/renataa26/rena-s-bakery |
| Lettersgo | CSS | https://github.com/renataa26/Lettersgo |
| renataa26 | (profil README) | https://github.com/renataa26/renataa26 |

## 6. Design System

- **Pink soft** `#FFD6E8` (aksen utama), **biru muda** `#BFE3FF`, **hijau pastel** `#C9F0D8`.
- Latar krem hangat `#FFF9F5`, teks plum tua `#4A3F55`.
- Tipografi: heading membulat (Baloo 2), body (Nunito).
- Sudut membulat besar (20-28px), bayangan lembut, glassmorphism tipis di header.

## 7. Interaksi & Spesifikasi 3D

Scene 3D di hero memakai three.js (di dalam canvas React):
1. **Putar**: drag/tarik di area canvas mengorbit kamera (damping halus, tanpa panen).
2. **Klik**: klik bentuk 3D -> bentuk membal (scale pop), berganti warna pastel, dan memunculkan cincin kilau.
3. **Gerakkan**: kursor menggerakkan parallax ringan + idle auto-rotate saat tidak disentuh.
4. Fallback: jika WebGL tidak tersedia, tampil kartu gradien statis (tanpa error).

Interaksi 2D pendukung:
- Glow lembut mengikuti kursor (desktop).
- Reveal saat scroll (IntersectionObserver).
- Filter proyek berdasarkan bahasa.
- Tilt 3D halus pada kartu proyek/keahlian saat hover.
- Marquee hobi yang bergulir.

## 8. Arsitektur Teknis

- React 18 + TypeScript + Vite 6, Tailwind CSS v4 (`@tailwindcss/vite`, tanpa config file).
- three.js untuk scene hero (tanpa wrapper tambahan).
- Konten terpusat: `src/data/content.ts` (profil, skill, proyek, hobi).
- Komponen: `Header`, `Hero`, `Hero3D`, `About`, `Skills`, `Projects`, `Hobbies`, `Footer`, `Reveal`.
- Output `dist/` memakai `base: './'` sehingga bisa dibuka dari subfolder XAMPP atau hosting statis.

## 9. Kriteria Penerimaan

- [ ] `npm run build` lulus tanpa error TypeScript.
- [ ] Tidak ada scroll horizontal di 375px.
- [ ] Canvas 3D tampil, bisa diputar dengan drag, dan berubah saat diklik.
- [ ] Semua 4 repo tampil dengan tautan yang benar.
- [ ] Navigasi anchor mulus dan section aktif tersorot.
- [ ] Halaman tetap terbaca jika JavaScript 3D gagal (fallback).
