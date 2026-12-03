# Ramzi | Terminal Portfolio

Portofolio interaktif bergaya terminal untuk Ramzi Azizan, dibuat dengan Next.js App Router, React, TypeScript, dan Tailwind CSS.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000). Pemeriksaan kode dan build produksi:

```bash
npm run lint
npm run build
npm run start
```

## Mengisi data portofolio

Lengkapi detail pengalaman di `src/data/experience.ts` dan lokasi CV di `src/data/contact.ts`. Data proyek, profil, dan tautan kontak yang tersedia telah diisi dari portofolio yang ada. Gambar proyek disimpan di `public/projects/`.

## Deploy ke Vercel

Impor repositori proyek di [Vercel](https://vercel.com/new), gunakan pengaturan Next.js bawaan, lalu deploy. Vercel menjalankan `npm run build` secara otomatis.
