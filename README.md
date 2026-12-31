# Catatan Ulang Tahun

Halaman ulang tahun yang tenang, disusun seperti catatan editorial. Tanggalnya **2 Januari**. Isinya bisa diganti tanpa mengubah susunan halaman.

## Menjalankan project

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

Perintah lain:

```bash
npm run build
npm start
npm run lint
```

## Isi halaman

1. **Awal** — nama, tanggal, dan judul besar “Happy Birthday”.
2. **Kenangan** — foto beserta keterangan. Ketuk foto untuk melihatnya lebih dekat.
3. **Kartu** — ketuk kartu untuk membaliknya. Pesan muncul baris demi baris.
4. **Penutup** — satu kalimat penutup.

Tombol **Musik** ada di kanan atas. Gulir dibuat halus, teks muncul per baris, dan foto bergeser sedikit saat digulir.

## Library yang dipakai

| Library | Fungsi |
| --- | --- |
| `next`, `react`, `react-dom` | Framework website dengan App Router. |
| `lenis` | Gulir yang halus. |
| `howler` | Pemutar musik latar. |
| `tailwindcss` | Styling. |
| `@types/howler` | Tipe TypeScript untuk Howler. |

Huruf judul memakai Fraunces, dan teks biasa memakai Outfit, keduanya lewat `next/font`.

## Struktur folder

```text
app/                 Halaman dan layout Next.js
components/          Gulir, musik, foto, dan kartu
lib/photos.ts        Daftar foto kenangan (src + caption)
lib/message.ts       Isi kartu ucapan
lib/birthday.ts      Nama, tanggal, dan teks lain
public/photos/       File foto
public/audio/        Musik latar
```

## Mengganti foto kenangan

Galeri membaca array di `lib/photos.ts`.

1. Siapkan foto. Ukuran yang nyaman: sekitar 720–1200 px di sisi terpanjang, format JPG atau WebP.
2. Salin file ke `public/photos/`. Nama file bebas, misalnya `pantai.jpg`.
3. Buka `lib/photos.ts`, lalu ubah `src` dan `caption`:

```ts
export const memoryPhotos = [
  { src: "/photos/pantai.jpg", caption: "Liburan pertama" },
  { src: "/photos/hujan.jpg", caption: "Sore di kafe" },
];
```

4. Hapus atau biarkan file placeholder `memory-01.jpg` sampai `memory-05.jpg`.
5. Simpan, lalu refresh browser. Jumlah foto boleh ditambah atau dikurangi.

Placeholder saat ini hanya ilustrasi sementara, bertuliskan “Ganti dengan foto kalian”.

## Mengganti pesan kartu ucapan

Buka `lib/message.ts`. File itu satu-satunya tempat untuk teks kartu:

- `coverTitle` — tulisan di depan kartu
- `coverHint` — petunjuk untuk membuka
- `insideTitle` — judul di dalam kartu
- `message` — pesan pribadi, boleh beberapa paragraf
- `signature` — penutup, misalnya “Dengan cinta”

Setelah disimpan, kartu akan memakai isi yang baru.

## Mengganti teks lain dan musik

- Nama, tanggal, dan kalimat penutup ada di `lib/birthday.ts`.
- Musik demo ada di `public/audio/birthday-loop.wav`. Ganti file itu, atau ubah `birthdayMusicSrc` di `lib/birthday.ts`. Isi `null` jika musik belum siap.

## Aksesibilitas

- Foto dan kartu bisa dibuka dengan keyboard.
- Tombol musik memberi tahu statusnya lewat `aria-pressed`.
- Jika perangkat meminta `prefers-reduced-motion`, gulir tidak dihaluskan, dan teks serta foto langsung tampil tanpa gerakan.
