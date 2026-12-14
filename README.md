# Faiz Al Amirin — Portfolio (React + Vite)

Redesign portofolio digital Faiz Al Amirin dengan React 18, Vite, Tailwind CSS, dan Framer Motion.
Identitas **Royal Purple & Gold** dipertahankan, lengkap dengan Dark/Light Mode dan bahasa ID/EN.

## Menjalankan Proyek

```bash
cd faiz-portfolio-react
npm install
npm run dev      # http://localhost:5173
npm run build    # output ke folder dist/
npm run preview  # cek hasil build
```

## Struktur Penting

```
faiz-portfolio-react/
├─ public/
│  ├─ images/     # foto formal, dokumentasi, mockup desain
│  ├─ dokumen/    # CV & sertifikat PDF
│  └─ video/      # video proyek
└─ src/
   ├─ components/ # Preloader, Navbar, Hero, About, Experience, Projects,
   │              # Certificates, Skills, Contact, Footer, DetailModal, dll.
   ├─ context/    # ThemeContext (tema + bahasa)
   ├─ data/       # portfolioData.js (semua konten) & translations.js (copy ID/EN)
   ├─ hooks/      # useTypewriter
   ├─ App.jsx
   └─ index.css   # design token, komponen glass, tombol, animasi
```

## Cara Mengedit Konten

Semua konten terpusat di `src/data/portfolioData.js`:

- **Profil, kontak, CV** → objek `profile`.
- **Tools** → `toolsData` (`tool` menentukan ikon SVG di `src/components/icons.jsx`).
- **Pengalaman** → `experiencesData` (`category`: `profesional` | `organisasi`).
- **Proyek** → `projectsData` (`category`: `data` | `design`).
- **Sertifikat** → `certificatesData` (`category`: `risk` | `academic` | `internship`).
- **Skills** → `skillCategories` + copy di `translations.js`.

### Job Desk & Terjemahan

Rincian pekerjaan pada modal Experience dan Project tersedia dalam dua bahasa:

```js
jobDesk: ['Poin pekerjaan (ID)', ...],
jobDeskEn: ['Work highlight (EN)', ...],
```

Modal memilih `jobDeskEn` saat bahasa EN aktif dan otomatis menyembunyikan entri kosong.
Hindari placeholder `'#'`; isi setiap poin dengan konten nyata. Properti `periodEn`,
`roleEn`, dan `roleTypeEn` bersifat opsional dan dipakai sebagai fallback ke versi ID.

### Menambah Media Proyek

Properti `images` menerima nama file gambar **atau** video (`.mp4`).
`toMediaList()` otomatis mendeteksi tipe media untuk galeri modal:

```js
images: ['images/foto.png', 'video/Proyek Baru [4626AB9].mp4'],
```

Letakkan file di `public/images/` atau `public/video/` dan tulis path tanpa `/` di depan.

## Catatan

- Tema & bahasa disimpan di `localStorage` (`faiz-theme`, `faiz-lang`).
- Tema default: **dark**; redirect/scroll-spy mengikuti section aktif.
- Sertifikat CRA, TOEFL, dan Magang BMT sudah memiliki tautan; sertifikat lain menampilkan
  status "Terverifikasi" sampai URL diisi.
- Sertifikat memakai visual kartu (bukan gambar scan) dan dipaginasi 6 per halaman.
