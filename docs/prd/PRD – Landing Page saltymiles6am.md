# PRD – Landing Page saltymiles6am

**Versi:** 0.2 (keputusan awal terisi) · **Tanggal:** 8 Desember 2026 · **Status:** Menunggu aset foto & konfirmasi konten

---

## 1. Ringkasan

**saltymiles6am** adalah komunitas lari anak muda dengan tagline **"MAKE MILES SALTY AGAIN"** dan subtitle **"amphibia on the move. chasing elevation with every jump."** Landing page ini adalah *rumah digital* komunitas: tempat orang pertama kali mengenal vibe-nya, lalu diarahkan untuk ikut lari bareng lewat Strava dan Instagram.

Halaman ini bukan sekadar brosur. Ia harus terasa seperti **flyer rave party yang bertemu dengan jersey lari**: gelap, berisik secara visual, penuh energi, tapi tetap cepat dan mudah dipakai.

## 2. Tujuan

### 2.1 Tujuan Produk

1. Menjadi identitas visual dan kanal resmi komunitas di web.
2. Mengonversi pengunjung menjadi anggota: klik **Join Strava Club** dan **Follow di Instagram**.
3. Menyampaikan karakter komunitas (kalcer, rave, elevasi, jam 6 pagi) dalam hitungan detik.
4. Menjadi tautan tunggal yang enak dipasang di bio Instagram, Strava, dan kartu nama komunitas.

### 2.2 Metrik Keberhasilan

| Metrik | Target awal |
| --- | --- |
| Klik CTA Strava + Instagram dari total pengunjung | ≥ 25% |
| Skor Lighthouse (Performance, mobile) | ≥ 90 |
| Skor Lighthouse (Accessibility, SEO, Best Practices) | ≥ 95 |
| Largest Contentful Paint (4G) | < 2,5 detik |
| Bounce rate | < 60% |

### 2.3 Di Luar Cakupan (Non-Goals)

- Tidak ada backend, database, atau autentikasi.
- Tidak ada sistem pendaftaran/pembayaran internal (registrasi diarahkan ke Strava/Instagram/WhatsApp).
- Tidak ada CMS di versi 1 (konten diedit lewat file di repo).
- Tidak ada e-commerce merchandise di versi 1 (hanya placeholder bila diperlukan).

## 3. Target Pengguna

**Persona utama: "Pelari Kalcer"** (usia sekitar 18–32, urban)

- Lari bukan hanya olahraga, tapi gaya hidup dan lingkaran sosial.
- Suka estetika streetwear, musik elektronik, rave, dan konten visual di Instagram.
- Aktif di Strava dan Instagram, mengakses web hampir 100% lewat **ponsel**.
- Mencari komunitas yang tidak kaku, tidak kompetitif berlebihan, dan seru.

**Persona sekunder:** teman/penonton yang penasaran, calon sponsor atau kolaborator brand, komunitas lari lain.

**Implikasi desain:** *mobile-first*, muat cepat di jaringan seluler Indonesia, CTA selalu mudah dijangkau jempol.

## 4. Identitas Brand

### 4.1 Elemen Kunci

- **Nama:** saltymiles6am (ditulis huruf kecil semua; konsisten di seluruh halaman)
- **Tagline:** MAKE MILES SALTY AGAIN
- **Subtagline:** amphibia on the move. chasing elevation with every jump.
- **Motif:** amfibi/katak (lompat, elevasi), garam/keringat ("salty"), pagi buta jam 6, rave & DJ.
- **Warna dominan:** **hitam, dengan satu aksen putih (monokrom hitam–putih sesuai logo)**.

### 4.2 Arah Visual

| Aspek | Arahan |
| --- | --- |
| Palet | Hitam pekat (#0A0A0A) sebagai dasar. Putih murni (#FFFFFF) sebagai satu-satunya aksen, untuk teks, tombol, dan elemen grafis. Palet monokrom hitam–putih mengikuti logo; energi rave datang dari kontras, tipografi, grain, dan foto, bukan warna neon. **Tidak ada warna aksen tambahan.** |
| Tipografi | Display: sans ekstra-tebal/condensed atau gaya grotesk bergaya poster rave untuk judul besar. Body: sans bersih dan mudah dibaca. Opsional font mono untuk data (jarak, elevasi, jam). |
| Tekstur | Grain/noise halus, efek halftone, stiker, tape, gaya flyer fotokopi/xerox, ticker teks berjalan. |
| Foto | Kontras tinggi, flash langsung, malam/subuh, siluet, motion blur. Bisa diolah hitam-putih atau duotone hitam + putih, sesuai logo. |
| Motion | Marquee/ticker teks, glitch ringan, strobe halus (opsional dan **tidak berlebihan**), reveal saat scroll. |
| Suara/vibe | Copywriting santai, bahasa campuran dengan dominasi Inggris (judul, tagline, label tombol) dan Indonesia sebagai pelengkap; sedikit humor dan slang. |

### 4.3 Nada Copywriting (contoh arah, bukan final)

- "Bangun jam 5, lari jam 6, nyeri jam 7. Worth it."
- "Pace boleh santai, vibe wajib salty."
- "Bukan klub lari. Ini rave yang kebetulan pakai sepatu."

## 5. Struktur Halaman (Information Architecture)

Halaman tunggal (*single page*) dengan navigasi anchor. Urutan section pada halaman utama (ditambah dua halaman statis terpisah, /privacy dan /terms, yang ditautkan dari footer):

1. **Navbar** (sticky, transparan → hitam saat scroll)
   - Logo/wordmark "saltymiles6am", link anchor (About, Runs, Gallery, Join), tombol CTA "Join the Run".
   - Mobile: menu hamburger fullscreen bergaya poster.
2. **Hero**
   - Judul besar: MAKE MILES SALTY AGAIN.
   - Subtagline: amphibia on the move. chasing elevation with every jump.
   - Latar: foto/video loop pendek gelap + grain, atau tipografi kinetik jika foto belum ada.
   - CTA utama: **Join Strava Club**. CTA sekunder: **@saltymiles6am di Instagram**.
   - Elemen dekoratif: ticker berjalan ("6AM · ELEVATION · SALTY · AMPHIBIA · ").
3. **Marquee/Ticker** pemisah antar section.
4. **About / Manifesto**
   - 2–3 paragraf singkat tentang siapa kita, kenapa "salty", kenapa "amphibia", kenapa jam 6 pagi.
   - Tiga "pilar": *Chasing Elevation*, *6AM Club*, *Rave Energy* (ikon/ilustrasi bergaya stiker).
5. **Jadwal & Rute (Runs)**
   - Kartu jadwal lari mingguan: hari dan lokasi tidak tetap, tetapi setiap minggu ada run. Tiap kartu memuat hari, jam, titik kumpul, jarak/pace, dan tingkat elevasi; kartu "Run minggu ini" tampil paling menonjol, dengan teks cadangan "Jadwal diumumkan di Instagram" bila belum diisi.
   - Data berasal dari file konfigurasi (JSON/TS); cukup edit satu file setiap minggu.
   - Tombol "Lihat rute di Strava" per kartu bila tersedia.
6. **Gallery**
   - Grid/masonry foto komunitas, *lazy-load*, lightbox sederhana.
   - Placeholder sampai foto siap.
7. **Vibe / Soundtrack (opsional)**
   - Blok bergaya lineup poster rave: "Lineup" berisi nama run, kru, atau DJ/kolaborator.
   - Opsional: embed playlist Spotify/SoundCloud (dimuat lazy, hanya saat diklik).
8. **Join / CTA Penutup**
   - Ajakan besar: "Ikut lari. Bawa energi. Pulang salty."
   - Tombol utama "Join Strava Club" (link join club), lalu Instagram. Tombol sekunder "Kerja Sama & Bisnis" mengarah ke WhatsApp admin untuk ajakan bisnis, sponsor, dan kolaborasi. Opsional: WhatsApp community untuk anggota.
9. **Footer**
   - Wordmark, tagline, tautan sosial (Instagram, TikTok, Strava), tautan WhatsApp kerja sama, tautan Privacy Policy dan Terms & Conditions, "© saltymiles6am", kredit fotografer bila perlu.

### 5.1 Halaman Legal (Privacy Policy & Terms & Conditions)

Dua halaman statis terpisah, dapat dibuka dari footer di halaman utama maupun dari satu sama lain.

- **Rute:** `/privacy` dan `/terms`, diprerender statis seperti halaman utama.
- **Tampilan:** navbar dan footer yang sama, teks satu kolom dengan tipografi nyaman dibaca, tombol "Kembali ke beranda", tanggal pembaruan di bagian atas.
- **Isi Privacy Policy (draf):** situs tidak memakai formulir, akun, atau cookie pelacak; analytics ringan tanpa cookie; tautan keluar ke Strava, Instagram, TikTok, dan WhatsApp tunduk pada kebijakan masing-masing layanan; kontak pertanyaan lewat WhatsApp admin; mengacu pada UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi.
- **Isi Terms & Conditions (draf):** ketentuan penggunaan situs, hak cipta konten dan foto komunitas, tautan ke situs pihak ketiga, batasan tanggung jawab atas kegiatan lari (risiko olahraga ditanggung peserta, peserta menjaga kondisi fisik sendiri), hak komunitas mengubah ketentuan, hukum yang berlaku di Indonesia.
- **Catatan:** teks final sebaiknya ditinjau pihak yang paham hukum sebelum rilis.

## 6. Kebutuhan Fungsional

| ID | Kebutuhan | Prioritas |
| --- | --- | --- |
| F-01 | Halaman single-page dengan navigasi anchor dan smooth scroll | Must |
| F-02 | Tombol "Join Strava Club" (CTA utama) mengarah ke link join club Strava; link sementara (`https://strava.app.link/U8f3px10f6b`) dan Instagram (`https://instagram.com/saltymiles6am`), dibuka di tab baru dengan `rel="noopener noreferrer"` | Must |
| F-03 | Navbar sticky + menu mobile fullscreen | Must |
| F-04 | Hero dengan tipografi besar, ticker berjalan, dan latar visual | Must |
| F-05 | Section jadwal run mingguan yang dirender dari data konfigurasi; mendukung jadwal yang berubah-ubah dan kondisi kosong | Must |
| F-06 | Gallery dengan lazy-loading dan lightbox | Should |
| F-07 | Animasi reveal saat scroll (dengan dukungan `prefers-reduced-motion`) | Should |
| F-08 | Meta tag SEO + Open Graph + Twitter Card untuk pratinjau saat dibagikan | Must |
| F-09 | Favicon, web manifest, dan gambar OG (1200×630) bertema brand | Must |
| F-10 | Embed playlist musik (lazy, opt-in) | Could |
| F-11 | Counter/statistik komunitas (anggota, total km, total elevasi) yang diisi manual | Could |
| F-12 | Halaman 404 bertema brand | Could |
| F-13 | Analytics ringan tanpa cookie (mis. Vercel Web Analytics) dengan event klik CTA | Should |
| F-14 | Tombol "Kerja Sama & Bisnis" mengarah ke WhatsApp admin (link wa.me dengan pesan pra-isi, mis. "Halo saltymiles6am, saya ingin berkolaborasi..."), dibuka di tab baru; tampil di section Join dan footer | Must |
| F-15 | Halaman /privacy (Privacy Policy) dan /terms (Terms & Conditions) sebagai halaman statis dengan layout dan gaya yang sama dengan halaman utama | Must |
| F-16 | Footer memuat tautan Instagram, TikTok, dan Strava, tautan WhatsApp kerja sama, serta tautan Privacy Policy dan Terms & Conditions | Must |

## 7. Kebutuhan Non-Fungsional

- **Performa:** target LCP < 2,5 s di 4G; gambar format AVIF/WebP dengan `srcset`; font di-*self-host* dan di-*subset*; JS seminimal mungkin.
- **Responsif:** mobile-first. Breakpoint utama 360, 768, 1024, 1440 px. Tidak ada scroll horizontal.
- **Aksesibilitas:** kontras teks minimal WCAG AA (teks putih di atas hitam sudah kontras tinggi; hindari abu-abu redup untuk teks penting), fokus keyboard terlihat, `alt` pada semua gambar, `prefers-reduced-motion` menonaktifkan animasi berat, **tidak ada kedipan strobe cepat** (risiko kejang fotosensitif).
- **SEO:** satu `<h1>`, struktur heading rapi, `lang="id"`, sitemap & robots.txt, structured data `Organization`/`SportsOrganization` (opsional).
- **Browser:** dua versi terbaru Chrome, Safari (iOS & macOS), Firefox, Edge, Samsung Internet.
- **Privasi:** tanpa cookie pelacak pihak ketiga.

## 8. Tech Stack & Arsitektur

| Lapisan | Pilihan |
| --- | --- |
| Framework | **Svelte 5** dengan **SvelteKit** (hanya frontend, di-*prerender* statis) |
| Styling | **Tailwind CSS** (v4, konfigurasi via CSS `@theme`) |
| Adapter | `@sveltejs/adapter-vercel` (atau `adapter-static`; keduanya cocok untuk situs statis) |
| Hosting | **Vercel** |
| Bahasa | TypeScript |
| Animasi | Svelte transitions/actions + CSS; opsional GSAP bila butuh scroll-driven kompleks |
| Gambar | `@sveltejs/enhanced-img` atau pre-optimasi manual ke AVIF/WebP |
| Lint/format | ESLint, Prettier (+ plugin Svelte & Tailwind) |
| Analytics | Vercel Web Analytics (opsional) |

**Catatan arsitektur:** karena murni konten statis, seluruh halaman diprerender saat build (`export const prerender = true`). Tidak ada API route atau server runtime.

### 8.1 Usulan Struktur Folder

```
saltymiles6am/
├─ src/
│  ├─ lib/
│  │  ├─ components/
│  │  │  ├─ Navbar.svelte
│  │  │  ├─ Hero.svelte
│  │  │  ├─ Marquee.svelte
│  │  │  ├─ About.svelte
│  │  │  ├─ RunSchedule.svelte
│  │  │  ├─ Gallery.svelte
│  │  │  ├─ Lineup.svelte
│  │  │  ├─ JoinCta.svelte
│  │  │  └─ Footer.svelte
│  │  ├─ data/
│  │  │  ├─ site.ts        // nama, tagline, link sosial
│  │  │  ├─ runs.ts        // jadwal & rute
│  │  │  └─ gallery.ts     // daftar foto
│  │  └─ assets/           // gambar, font
│  ├─ routes/
│  │  ├─ +layout.svelte
│  │  ├─ +layout.ts        // prerender = true
│  │  ├─ +page.svelte
│  │  ├─ privacy/+page.svelte
│  │  ├─ terms/+page.svelte
│  │  └─ +error.svelte
│  ├─ app.css              // Tailwind + design tokens
│  └─ app.html
├─ static/                 // favicon, og-image, robots.txt
├─ svelte.config.js
├─ vite.config.ts
└─ package.json
```

### 8.2 Design Tokens (usulan awal di Tailwind)

- `--color-ink`: #0A0A0A (hitam dasar)
- `--color-bone`: #FFFFFF (teks dan aksen tunggal)
- `--font-display`, `--font-body`, `--font-mono`

## 9. Konten yang Dibutuhkan

| Item | Status | Pemilik |
| --- | --- | --- |
| Logo / wordmark (SVG) | Sudah ada (hitam-putih); perlu file SVG atau PNG transparan | Komunitas |
| Foto hero & gallery (min. 8–12 foto) | **Menyusul** | Komunitas |
| Video loop hero (opsional, ≤ 5 detik, ≤ 2 MB) | Belum ada | Komunitas |
| Teks About / manifesto | Perlu ditulis | Komunitas + penulis |
| Jadwal run rutin, titik kumpul, rute Strava | Tidak tetap; ada setiap minggu dan diumumkan per minggu | Komunitas |
| Warna aksen | Putus: putih (monokrom hitam–putih) | Komunitas |
| Link Strava (dipakai untuk tombol Join Strava Club) | Ada: `strava.app.link/U8f3px10f6b` | – |
| Instagram | Ada: `@saltymiles6am` | – |
| Nomor/tautan WhatsApp community (opsional) | Belum ada | Komunitas |
| Playlist musik (opsional) | Belum ada | Komunitas |
| Nomor WhatsApp admin untuk kerja sama & bisnis (format wa.me) + teks pesan pra-isi | Nomor ada: 085794350574 (wa.me/6285794350574); teks pesan pra-isi menyusul | Komunitas |
| Akun TikTok (username/link) | Belum ada | Komunitas |
| Teks Privacy Policy dan Terms & Conditions | Perlu ditulis (draf bisa disiapkan; sebaiknya ditinjau pihak legal) | Komunitas + legal |

**Strategi sebelum foto siap:** bangun halaman dengan placeholder bergaya (blok hitam bertekstur, tipografi kinetik, ilustrasi stiker), sehingga struktur dan interaksi bisa selesai lebih dulu, lalu foto tinggal diganti lewat `gallery.ts`.

## 10. Alur Pengguna Utama

1. Pengguna klik link di bio Instagram → halaman terbuka di ponsel.
2. Hero langsung menyampaikan tagline dan vibe dalam < 3 detik.
3. Scroll: baca manifesto singkat → lihat jadwal → lihat foto.
4. Klik **Join Strava Club** (konversi utama) atau **Follow Instagram** (konversi sekunder).

## 11. Rencana Rilis & Milestone

| Fase | Cakupan | Estimasi |
| --- | --- | --- |
| 0. Setup | Inisialisasi SvelteKit + Tailwind, ESLint/Prettier, deploy kosong ke Vercel | 0,5 hari |
| 1. Fondasi desain | Design tokens, font, komponen dasar (Button, Marquee, Section) | 1 hari |
| 2. Section utama | Navbar, Hero, About, Join CTA, Footer dengan placeholder | 2 hari |
| 3. Konten dinamis | RunSchedule, Gallery, Lineup berbasis file data; halaman /privacy dan /terms | 1–2 hari |
| 4. Polish | Animasi, aksesibilitas, SEO/OG, optimasi gambar | 1–2 hari |
| 5. Isi aset asli | Ganti placeholder dengan foto & teks final | Menunggu aset |
| 6. Peluncuran | Pasang domain saltymiles6am.com di Vercel, analytics, QA lintas perangkat, go-live | 0,5 hari |

Total pengembangan efektif sekitar **6–8 hari kerja**, di luar waktu menunggu aset.

## 12. Kriteria Penerimaan (Definition of Done)

- [ ] Semua section tampil benar di 360 px hingga 1440 px.
- [ ] CTA Strava, Instagram, TikTok, dan WhatsApp berfungsi dan terbuka di tab baru.
- [ ] Lighthouse mobile: Performance ≥ 90; A11y/SEO/Best Practices ≥ 95.
- [ ] Pratinjau saat dibagikan (WhatsApp, Instagram DM, X) menampilkan judul, deskripsi, dan gambar OG yang benar.
- [ ] Animasi mematuhi `prefers-reduced-motion`; tidak ada efek berkedip cepat.
- [ ] Tidak ada error di konsol; build Vercel hijau.
- [ ] Konten (jadwal, link, kredit foto, teks Privacy Policy dan Terms & Conditions) sudah disetujui admin komunitas; tautan legal di footer berfungsi.

## 13. Risiko & Mitigasi

| Risiko | Dampak | Mitigasi |
| --- | --- | --- |
| Foto terlambat | Jadwal rilis mundur | Pakai placeholder bergaya; struktur data siap tukar |
| Efek rave berlebihan membuat halaman berat/lambat | Performa & UX turun | Anggaran performa; animasi CSS, bukan video berat; uji di ponsel menengah |
| Strobe/glitch memicu masalah fotosensitif | Aksesibilitas | Hindari kedipan > 3 kali/detik; hormati reduced-motion |
| Teks abu-abu atau tipis di atas hitam kurang terbaca | Keterbacaan | Uji kontras; teks body putih penuh, hindari abu-abu redup untuk teks penting |
| Link Strava berubah/kedaluwarsa | CTA utama rusak | Simpan di satu file `site.ts`; cek rutin |
| Hak cipta foto/musik | Legal | Minta izin dan cantumkan kredit; jangan pakai musik berhak cipta tanpa lisensi |

## 14. Keputusan Awal

1. Warna aksen: putih (monokrom hitam–putih); tidak ada warna neon.
2. Logo/wordmark: sudah ada dalam warna hitam-putih; tinggal diterima dalam format SVG atau PNG transparan.
3. Jadwal lari: tidak tetap, tetapi selalu ada setiap minggu; halaman dibuat fleksibel agar mudah diperbarui mingguan.
4. Link Strava: sama; tombol "Join Strava Club" memakai link app yang sudah ada.
5. WhatsApp kerja sama & bisnis: 085794350574 (wa.me/6285794350574). WhatsApp community, TikTok, dan Spotify belum dibutuhkan di versi 1.
6. Domain: `saltymiles6am.com`, dipasang di Vercel.
7. Bahasa: campuran, dominan Inggris; Indonesia sebagai pelengkap.
8. Merchandise dan event besar: ada rencana, tetapi dibahas nanti (di luar versi 1); struktur halaman dibuat modular agar section baru mudah ditambah.

## 15. Langkah Berikutnya

1. Kirim file logo (SVG atau PNG transparan), foto, dan teks pesan pra-isi WhatsApp.
2. Kumpulkan referensi visual (3–5 flyer rave, jersey, atau akun yang jadi inspirasi).
3. Setelah disetujui, lanjut ke wireframe mobile dan inisialisasi proyek SvelteKit + Tailwind.
