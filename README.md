# Pagi kecil untuk Annisa

Hadiah dari Wahyu untuk Annisa Putri Alamsyah, 2 Januari. Gulir untuk membangunkan panda dan menggantung foto. Coba colek pandanya, ketuk foto, buka amplop, lalu tiup lilin.

## Menjalankan situs

Gunakan Node.js 24 dan jalankan `npm ci`, lalu `npm run dev`. Buka http://localhost:3000. Untuk memeriksa versi produksi, jalankan `npm run lint`, `npm run build`, lalu `npm start`.

## Sebelum dikirim ke Annisa

- **Foto** — Enam foto dari Unsplash hanya contoh. Ganti berkas `public/photos/memory-01.jpg` hingga `memory-06.jpg` dengan foto kalian. Atur alamat dan keterangan di `lib/photos.ts`. Bingkai menampilkan bagian tengah foto. Ketuk untuk melihat foto utuh.
- **Hal kecil** — Ganti empat kalimat contoh di `lib/littleThings.ts` dengan kebiasaan Annisa yang kamu ingat.
- **Surat** — Ubah sapaan, paragraf, dan tanda tangan Wahyu di `lib/message.ts`. Setiap entri dalam `message` muncul bergantian.
- **Musik** — Ganti `public/audio/birthday-loop.wav` dengan rekaman yang boleh kamu gunakan. Jika namanya berbeda, ubah alamat di `lib/birthday.ts`. Gunakan `null` untuk menyembunyikan tombol. Musik baru diputar setelah tombol diketuk.

## Animasi

`components/Sections.tsx` mengatur urutan cerita. `Stage.tsx` memuat adegan saat mendekati layar. `Scene.tsx`, `Clay.tsx`, dan `Panda.tsx` mengatur kamera, bahan, dan gerak panda. Saat pengurangan gerakan aktif atau WebGL 2 tidak tersedia, situs memakai gambar diam di `public/*.webp`. Foto, surat, dan lilin tetap bisa diketuk.
