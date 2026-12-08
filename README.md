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
bash
cd backend
npm install
npm run start:dev


Backend berjalan pada `http://localhost:3000`.

### Frontend
Buka terminal baru dari folder utama proyek:

bash
npm install
npm run dev


Buka alamat frontend yang ditampilkan oleh Vite.


## Implementasi Tugas 9 — REST API dan MVC

Pada Tugas 9, Meowpedia dikembangkan menggunakan NestJS dengan pendekatan MVC dan REST API untuk mengelola data kucing.

Implementasi meliputi:
1. Pembuatan REST API untuk data kucing.
2. Penggunaan Controller dan Service.
3. Validasi input menggunakan DTO dan class-validator.
4. Penanganan error menggunakan exception NestJS.
5. Implementasi operasi CRUD (Create, Read, Update, Delete).
6. Penyimpanan data menggunakan array sementara (in-memory).

### Dokumentasi Screenshot Tugas 9

Screenshot implementasi dan pengujian Tugas 9 tersedia di:

`docs/screenshots tugas 9/`

## Implementasi Tugas 10 — REST API, PostgreSQL, dan Prisma ORM

Pada Tugas 10, implementasi REST API dari Tugas 9 dikembangkan dengan mengintegrasikan PostgreSQL sebagai database dan Prisma ORM sebagai pengelola akses data.

Implementasi meliputi:
1. Instalasi dan konfigurasi PostgreSQL.
2. Pembuatan database `meowpedia`.
3. Instalasi dan konfigurasi Prisma ORM serta Prisma Client.
4. Pembuatan model `Cat` pada `schema.prisma`.
5. Pembuatan dan penerapan migration database.
6. Implementasi PrismaService dan PrismaModule pada NestJS.
7. Integrasi Prisma dengan CatsService untuk operasi CRUD.
8. Pengujian penyimpanan data secara permanen di PostgreSQL.
9. Pengujian data agar tetap tersedia setelah server dijalankan ulang.

### Model Database Cat

| Atribut | Tipe Data | Keterangan |
|---|---|---|
| id | Int | Primary key, auto increment |
| name | String | Nama kucing |
| scientificName | String | Nama ilmiah |
| origin | String | Asal kucing |
| description | String | Deskripsi kucing |
| lifespan | Int | Perkiraan umur hidup |

### Konfigurasi Database

Koneksi PostgreSQL dikonfigurasi melalui variabel `DATABASE_URL` pada file `backend/.env`.

Contoh format:

`DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/meowpedia?schema=public"`

Sesuaikan USER dan PASSWORD dengan konfigurasi PostgreSQL lokal. File `.env` tidak disertakan dalam repository karena berisi informasi koneksi database.

### Migration Database

Migration dibuat dan diterapkan menggunakan perintah:

bash
npx prisma migrate dev --name init


Untuk membuka Prisma Studio:

bash
npx prisma studio


### Dokumentasi Screenshot Tugas 10

Screenshot implementasi dan pengujian Tugas 10 tersedia di:

`docs/screenshots tugas 10/`

## Cara Menjalankan Proyek

### Backend

bash
cd backend
npm install
npm run start:dev

Backend berjalan pada `http://localhost:3000`.

### Frontend

Buka terminal baru dari folder utama proyek:

bash
npm install
npm run dev

Buka alamat frontend yang ditampilkan oleh Vite.

### Persiapan Database

Pastikan PostgreSQL sudah berjalan dan database `meowpedia` sudah dibuat. Konfigurasikan `DATABASE_URL` pada `backend/.env`, kemudian jalankan:

bash
cd backend
npx prisma migrate dev