# Galang Merdika – Personal Portfolio

Situs portofolio multi-halaman bertema hitam putih, dibangun dengan **TypeScript**, **React**, **Next.js**, **Tailwind CSS**, dan **Three.js**.

Idenya satu garis yang bisa digeser: di kiri tampil _wireframe_, di kanan tampil hasil jadinya. Garis yang sama dipakai di hero 3D dan di gambar setiap proyek.

## Halaman

| URL                   | Isi                                                                          |
| --------------------- | ---------------------------------------------------------------------------- |
| `/`                   | Hero 3D, daftar proyek, ajakan kontak                                        |
| `/work`               | Semua proyek dengan perbandingan wireframe dan hasil jadi                    |
| `/work/move-it`       | Studi kasus Move It                                                          |
| `/work/chess-academy` | Studi kasus Chess Academy                                                    |
| `/work/drum-bass`     | Studi kasus Drum Bass, lengkap dengan drum yang bisa dimainkan di halamannya |
| `/about`              | Profil, pengalaman kerja, prinsip kerja, dan tabel tools per proyek          |
| `/contact`            | Email, LinkedIn, dan GitHub                                                  |

## Menjalankan

Butuh Node.js 20.9 atau lebih baru.

```bash
npm install
npm run dev        # mode pengembangan di http://localhost:3000
npm run lint       # cek kualitas kode
npm run typecheck  # cek tipe TypeScript
npm run build      # build produksi
npm start          # jalankan hasil build
```

## Mengubah isi

| Yang diubah                     | File                               |
| ------------------------------- | ---------------------------------- |
| Nama, email, tautan sosial      | `src/data/site.ts`                 |
| Proyek dan studi kasus          | `src/data/projects.ts`             |
| Pengalaman kerja                | `src/data/experience.ts`           |
| Tabel tools                     | `src/data/skills.ts`               |
| Warna, font, dan ukuran teks    | `src/app/globals.css`              |
| Objek 3D (kardus, pion, drum)   | `src/three/models.ts`              |

Demo ketiga proyek disimpan di `public/demos`, jadi ikut ter-deploy bersama situs ini. Gambar dan wireframe-nya ada di `public/projects`.

## Deploy ke Vercel

Repositori ini terhubung ke Vercel: setiap perubahan di branch `chess-page` langsung tayang di https://merdika.vercel.app, dan setiap pull request mendapat link preview sendiri. `vercel.json` memberi tahu Vercel bahwa ini proyek Next.js.

Kalau domainnya bukan `https://merdika.vercel.app`, isi environment variable `NEXT_PUBLIC_SITE_URL` dengan domain baru supaya sitemap dan preview media sosial memakai alamat yang benar.
