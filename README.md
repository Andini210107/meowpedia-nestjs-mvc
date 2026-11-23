# Meowpedia

Meowpedia adalah website edukasi kucing yang menyediakan informasi mengenai berbagai ras kucing, karakteristik, perawatan, artikel, dan adopsi.

## Teknologi
- Frontend: React
- Backend: NestJS
- Bahasa: JavaScript dan TypeScript
- Validasi: class-validator dan class-transformer
- Pengujian API: VS Code REST Client

## Fitur
- Menampilkan daftar ras kucing.
- Mencari dan memfilter ras kucing.
- Menambahkan data ras kucing.
- Mengedit data ras kucing.
- Menghapus data ras kucing.
- Validasi input menggunakan DTO.
- Penanganan error menggunakan exception NestJS.

## Struktur Proyek
- `src/` — kode frontend React.
- `backend/` — kode backend NestJS.
- `backend/src/cats/` — module, controller, service, DTO, dan entity.
- `backend/cats-test.http` — pengujian endpoint API.
- `docs/screenshots/` — dokumentasi screenshot pengujian.

## Endpoint API

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/cats` | Menampilkan semua kucing |
| GET | `/cats/:id` | Menampilkan detail kucing |
| POST | `/cats` | Menambahkan kucing |
| PATCH | `/cats/:id` | Mengedit kucing |
| DELETE | `/cats/:id` | Menghapus kucing |

## Validasi dan Penanganan Error
- DTO Create dan Update menggunakan class-validator.
- Validasi nama, nama ilmiah, asal, deskripsi, dan umur hidup.
- `404 Not Found`: data kucing tidak ditemukan.
- `409 Conflict`: nama kucing sudah digunakan.
- `400 Bad Request`: data tidak memenuhi validasi.

## Cara Menjalankan Proyek

### Backend
```bash
cd backend
npm install
npm run start:dev
```

Backend berjalan pada `http://localhost:3000`.

### Frontend
Buka terminal baru dari folder utama proyek:

```bash
npm install
npm run dev
```

Buka alamat frontend yang ditampilkan oleh Vite.

## Penyimpanan Data
Data backend menggunakan array sementara (in-memory), sehingga data akan kembali ke data awal ketika server dimulai ulang.

## Dokumentasi Pengujian
Screenshot pengujian tersedia di folder `docs/screenshots/`.