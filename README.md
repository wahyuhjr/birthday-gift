# Website Ulang Tahun 3D

Website cerita ulang tahun yang bisa digulir, dengan adegan 3D, parallax, dan interaksi. Tanggal spesialnya **2 Januari**. Konten pribadi bisa diganti tanpa mengubah struktur halaman.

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

## Alur cerita

Halaman ini disusun sebagai cerita gulir:

Di awal, kado pembuka meledak menjadi partikel, lalu cerita dimulai.

1. **Awal** — pengantar dan langit malam.
2. **Happy Birthday** — judul besar dengan huruf yang muncul bergelombang dan berkilau.
3. **Harapan** — kue dan lilin. Ketuk kue atau tombol **Tiup lilin**.
4. **Kenangan** — foto 3D yang terbang ke spiral, plus daftar foto. Ketuk foto untuk memperbesar. Arahkan kursor untuk memiringkan foto.
5. **Kado** — ketuk kado untuk membukanya dan memunculkan confetti.
6. **Kartu** — kartu ucapan 3D. Ketuk kartunya atau tombolnya: sampul terbuka, pesan muncul perlahan, lalu ada confetti.
7. **Penutup** — setelah kartu dibuka, bagian ini menampilkan kembang api dan confetti.

Balon bisa diketuk untuk meletus. Gerakkan mouse untuk parallax, tombol magnet, dan jejak sparkle. Ketukan di mana saja memunculkan confetti kecil. Kamera bergeser mengikuti gulir. Di ponsel, kemiringan perangkat juga menggeser lapisan 3D jika sensor tersedia.

## Library yang dipakai

| Library | Fungsi |
| --- | --- |
| `next`, `react`, `react-dom` | Framework website dengan App Router. |
| `three` | Mesin 3D di browser. Dipin ke `0.187.0` agar cocok dengan `postprocessing`. |
| `@react-three/fiber` | Renderer React untuk Three.js. Canvas dimuat di client agar aman di App Router. |
| `@react-three/drei` | Helper 3D: bintang, sparkle, teks, dan frame foto. |
| `@react-three/postprocessing` + `postprocessing` | Bloom dan vignette. |
| `maath` | Gerakan kamera dan objek yang halus. |
| `gsap` + `@gsap/react` | Animasi masuk dan ScrollTrigger yang mengikuti gulir. |
| `motion` | Animasi tombol musik. |
| `lenis` | Smooth scroll yang diselaraskan dengan ScrollTrigger. |
| `leva` | Tetap terpasang untuk eksperimen adegan saat development. |
| `howler` | Pemutar musik latar. |
| `tailwindcss` | Styling. |
| `@types/three`, `@types/howler` | Tipe TypeScript. |

## Struktur folder

```text
app/                      Halaman dan layout Next.js
components/three/         Canvas, kamera, balon, kue, kado, foto, kartu
components/ui/            Cerita gulir, musik, lightbox, jejak kursor
lib/photos.ts             Daftar foto kenangan (src + caption)
lib/message.ts            Isi kartu ucapan
lib/birthday.ts           Teks cerita, nama, dan path musik
lib/experience-store.ts   Status interaksi: gulir, kado, lilin, kartu
public/photos/            File foto
public/fonts/             Font caption dan font 3D
public/models/            Tempat model 3D nanti
public/audio/             Musik latar
```

## Mengganti foto kenangan

Galeri 3D dan daftar foto membaca array yang sama di `lib/photos.ts`.

1. Siapkan foto berdua. Ukuran yang nyaman: sekitar 720–1200 px di sisi terpanjang, format JPG atau WebP.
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

Setelah disimpan, kartu 3D dan teks cadangan di bagian kartu akan memakai isi yang baru.

## Mengganti teks lain dan musik

- Nama, judul bagian, dan pesan penutup ada di `lib/birthday.ts`.
- Musik demo ada di `public/audio/birthday-loop.wav`. Ganti file itu, atau ubah `birthdayMusicSrc` di `lib/birthday.ts`. Isi `null` jika musik belum siap.
- Model 3D tambahan bisa ditaruh di `public/models/` lalu dimuat dengan `useGLTF` dari Drei.

## Performa dan aksesibilitas

- Canvas dibatasi DPR-nya, jumlah partikel dikurangi di ponsel, dan foto 3D baru dimuat saat cerita mendekati bagian kenangan.
- Jika perangkat meminta `prefers-reduced-motion`, gulir tidak dihaluskan, jejak kursor, confetti ketukan, dan kembang api dimatikan, dan animasi dibuat lebih tenang.
- Tombol lilin, kado, dan kartu tetap bisa dipakai tanpa harus mengenai objek 3D secara tepat.

## Ide langkah berikutnya

- Hitung mundur menuju 2 Januari.
- Musik pilihan sendiri.
- Surat yang lebih panjang setelah kartu terbuka.
- Model kado atau kue dari Blender.
