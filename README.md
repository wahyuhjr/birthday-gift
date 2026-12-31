# Website Ulang Tahun 3D

Scaffold Next.js untuk website animasi 3D sebagai kejutan ulang tahun pada **2 Januari**. Halaman demo sudah menampilkan adegan 3D, kotak kado berputar, teks *Happy Birthday*, bintang, dan galeri foto kenangan. Konten pribadi bisa diganti belakangan.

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

## Library yang dipakai

| Library | Fungsi |
| --- | --- |
| `next`, `react`, `react-dom` | Framework website dengan App Router. |
| `three` | Mesin 3D di browser. Dipin ke `0.187.0` agar cocok dengan `postprocessing`. |
| `@react-three/fiber` | Renderer React untuk Three.js. Canvas dimuat di client agar aman di App Router. |
| `@react-three/drei` | Helper siap pakai: `OrbitControls`, `Stars`, `Sparkles`, `Text3D`, `Image`, `Float`, `Billboard`. |
| `@react-three/postprocessing` + `postprocessing` | Efek visual seperti bloom dan vignette. |
| `maath` | Interpolasi halus untuk gerakan 3D. |
| `gsap` + `@gsap/react` | Animasi masuk teks dan overlay. |
| `motion` | Animasi UI kecil, misalnya tombol musik. |
| `lenis` | Smooth scroll antar bagian halaman. |
| `leva` | Panel kontrol adegan, hanya muncul saat development. |
| `howler` | Pemutar musik latar. |
| `tailwindcss` | Styling. |
| `@types/three`, `@types/howler` | Tipe TypeScript. |

## Struktur folder

```text
app/                      Halaman dan layout Next.js
components/three/         Canvas, adegan, kotak kado, galeri foto 3D
components/ui/            Overlay, musik, smooth scroll, kontrol dev
lib/photos.ts             Daftar foto kenangan (src + caption)
lib/birthday.ts           Teks ulang tahun dan path musik
lib/audio.ts              Helper Howler
public/photos/            File foto
public/fonts/             Font JSON untuk Text3D dan font caption
public/models/            Tempat model 3D (.glb / .gltf) nanti
public/audio/             Musik latar
```

## Mengganti foto kenangan

Galeri 3D dan daftar di bawah halaman membaca array yang sama di `lib/photos.ts`.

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
5. Simpan, lalu refresh browser. Jumlah foto boleh ditambah atau dikurangi; carousel 3D menyesuaikan sendiri.

Placeholder saat ini hanya ilustrasi sementara, bertuliskan “Ganti dengan foto kalian”.

## Mengganti teks dan musik

- Nama, judul, dan tanggal ada di `lib/birthday.ts`.
- Musik demo ada di `public/audio/birthday-loop.wav`. Ganti file itu, atau ubah `birthdayMusicSrc` di `lib/birthday.ts`. Isi `null` jika musik belum siap.
- Model 3D tambahan bisa ditaruh di `public/models/` lalu dimuat dengan `useGLTF` dari Drei.

## Ide langkah berikutnya

- Galeri kenangan 3D yang lebih personal, misalnya foto bisa diklik untuk memperbesar.
- Hitung mundur menuju 2 Januari.
- Musik yang dipilih sendiri, plus tombol mute yang lebih halus.
- Confetti atau kembang api saat halaman dibuka.
- Pesan pribadi yang muncul setelah kotak kado dibuka.
- Surat atau ucapan yang di-scroll dengan Lenis.
