# Meowpedia

Meowpedia adalah website edukasi kucing yang menyediakan informasi mengenai berbagai ras kucing, karakteristik, perawatan, artikel, dan adopsi. Aplikasi ini dikembangkan menggunakan React sebagai frontend, NestJS sebagai backend, serta PostgreSQL sebagai database.

## Teknologi

- **Frontend:** React
- **Backend:** NestJS
- **Bahasa:** JavaScript dan TypeScript
- **Database:** PostgreSQL
- **ORM:** Prisma ORM
- **Autentikasi:** JSON Web Token (JWT)
- **Password Hashing:** bcrypt
- **Keamanan Dasar:** Helmet
- **Validasi:** class-validator dan class-transformer
- **Pengujian API:** VS Code REST Client

## Fitur Aplikasi

- Menampilkan daftar berbagai ras kucing.
- Mencari dan memfilter ras kucing.
- Menambahkan data ras kucing.
- Mengedit data ras kucing.
- Menghapus data ras kucing.
- Registrasi akun pengguna.
- Login menggunakan email dan password.
- Autentikasi menggunakan JWT.
- Proteksi endpoint privat menggunakan JWT Auth Guard.
- Penyimpanan password dalam bentuk hash menggunakan bcrypt.
- Pengamanan HTTP security headers menggunakan Helmet.
- Validasi input menggunakan DTO.

## Struktur Proyek

```text
meowpedia/
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── auth/
│   │   │   ├── dto/
│   │   │   ├── guards/
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.module.ts
│   │   │   └── auth.service.ts
│   │   ├── cats/
│   │   ├── prisma/
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── .env
│   └── cats-test.http
├── docs/
│   ├── screenshots tugas 9/
│   └── screenshots tugas 10/
├── src/
│   ├── components/
│   ├── data/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Endpoint API

### Authentication

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/auth/register` | Registrasi akun pengguna |
| POST | `/auth/login` | Login dan memperoleh JWT access token |

### Cats

Seluruh endpoint `/cats` merupakan endpoint privat yang membutuhkan JWT access token.

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/cats` | Menampilkan semua data kucing |
| GET | `/cats/:id` | Menampilkan detail kucing |
| POST | `/cats` | Menambahkan data kucing |
| PATCH | `/cats/:id` | Mengedit data kucing |
| DELETE | `/cats/:id` | Menghapus data kucing |

Untuk mengakses endpoint privat, sertakan header:

```http
Authorization: Bearer <access_token>
```

## Validasi dan Penanganan Error

- DTO Create dan Update menggunakan class-validator.
- Validasi data nama, nama ilmiah, asal, deskripsi, dan umur hidup.
- `400 Bad Request`: data tidak memenuhi validasi.
- `401 Unauthorized`: token tidak tersedia atau tidak valid.
- `404 Not Found`: data kucing tidak ditemukan.
- `409 Conflict`: nama kucing sudah digunakan.

## Implementasi Tugas 9 — REST API dan MVC

Pada Tugas 9, Meowpedia dikembangkan menggunakan NestJS dengan pendekatan MVC dan REST API untuk mengelola data kucing.

Implementasi meliputi:

1. Pembuatan REST API untuk pengelolaan data kucing.
2. Penggunaan Controller dan Service.
3. Validasi input menggunakan DTO dan class-validator.
4. Penanganan error menggunakan exception NestJS.
5. Implementasi operasi CRUD (Create, Read, Update, Delete).
6. Penyimpanan data menggunakan array sementara (in-memory).

### Dokumentasi Screenshot Tugas 9

Dokumentasi implementasi dan pengujian Tugas 9 tersedia di:

`docs/screenshots tugas 9/`

## Implementasi Tugas 10 — PostgreSQL dan Prisma ORM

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
9. Pengujian persistensi data setelah server dijalankan ulang.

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

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/meowpedia?schema=public"
```

Sesuaikan USER dan PASSWORD dengan konfigurasi PostgreSQL lokal. File `.env` tidak disertakan dalam repository karena berisi informasi rahasia dan konfigurasi lokal.

### Migration Database

Migration database dijalankan menggunakan:

```bash
cd backend
npx prisma migrate dev --name init
```

Untuk membuka Prisma Studio:

```bash
npx prisma studio
```

### Dokumentasi Screenshot Tugas 10

Dokumentasi implementasi dan pengujian Tugas 10 tersedia di:

`docs/screenshots tugas 10/`

## Implementasi Tugas 11 — JWT Authentication dan Keamanan Dasar

Pada Tugas 11, Meowpedia dikembangkan dengan menambahkan sistem autentikasi pengguna menggunakan JSON Web Token (JWT) serta penerapan keamanan dasar pada backend.

Implementasi meliputi:

1. **Registrasi Pengguna:** pengguna dapat membuat akun menggunakan email dan password.
2. **Password Hashing:** password di-hash menggunakan bcrypt sebelum disimpan ke database.
3. **Login:** sistem memverifikasi email dan password menggunakan bcrypt.
4. **JWT Access Token:** backend menghasilkan access token setelah proses login berhasil.
5. **Proteksi Endpoint:** endpoint `/cats` dilindungi menggunakan `JwtAuthGuard`.
6. **Validasi Token:** sistem memeriksa token pada header `Authorization: Bearer <token>`.
7. **Penanganan Unauthorized:** permintaan tanpa token atau dengan token tidak valid ditolak menggunakan HTTP 401 Unauthorized.
8. **Helmet:** digunakan untuk menambahkan HTTP security headers.
9. **ValidationPipe:** digunakan untuk memvalidasi input serta menolak properti yang tidak diizinkan.

### Model Database User

| Atribut | Tipe Data | Keterangan |
|---|---|---|
| id | Int | Primary key, auto increment |
| email | String | Email pengguna dan bersifat unik |
| passwordHash | String | Password yang telah di-hash |
| createdAt | DateTime | Waktu pembuatan akun |
| updatedAt | DateTime | Waktu pembaruan akun |

### Bagian Kode yang Menangani Autentikasi dan Keamanan

| File | Fungsi |
|---|---|
| `src/auth/auth.controller.ts` | Menangani endpoint registrasi dan login |
| `src/auth/auth.service.ts` | Menangani registrasi, bcrypt, verifikasi password, dan pembuatan JWT |
| `src/auth/guards/jwt-auth.guard.ts` | Memeriksa dan memvalidasi JWT |
| `src/auth/dto/register.dto.ts` | Memvalidasi data registrasi |
| `src/auth/dto/login.dto.ts` | Memvalidasi data login |
| `src/cats/cats.controller.ts` | Menerapkan proteksi JWT pada endpoint cats |
| `src/main.ts` | Mengaktifkan Helmet dan ValidationPipe |
| `prisma/schema.prisma` | Mendefinisikan model User dan Cat |

### Konfigurasi JWT

JWT dikonfigurasi menggunakan variabel `JWT_SECRET` pada file `backend/.env`. Nilai rahasia tersebut tidak disimpan langsung di dalam source code maupun diunggah ke repository.

Contoh format konfigurasi:

```env
JWT_SECRET="GANTI_DENGAN_SECRET_MILIK_SENDIRI"
```

### Dokumentasi

Bukti implementasi Tugas 11 disertakan dalam dokumen pengumpulan berupa PDF atau Word, meliputi response login, Authorization Bearer, response 401, password hash, dan security headers.

## Cara Menjalankan Proyek

### 1. Persiapan Backend

Buka terminal dan masuk ke folder backend:

```bash
cd backend
npm install
```

Buat file `.env` berdasarkan konfigurasi database dan JWT_SECRET milik sendiri.

Pastikan PostgreSQL sudah berjalan dan database `meowpedia` telah dibuat.

Jalankan migration:

```bash
npx prisma migrate dev
```

Jalankan backend:

```bash
npm run start:dev
```

Backend berjalan pada:

`http://localhost:3000`

### 2. Persiapan Frontend

Buka terminal baru dari folder utama proyek:

```bash
npm install
npm run dev
```

Buka alamat frontend yang ditampilkan oleh Vite, biasanya:

`http://localhost:5173`

### 3. Menjalankan Prisma Studio

Untuk melihat data pada database:

```bash
cd backend
npx prisma studio
```

Prisma Studio biasanya dapat diakses melalui:

`http://localhost:5555`

## Catatan Keamanan

- Jangan mengunggah file `.env` ke repository GitHub.
- Jangan membagikan JWT_SECRET maupun access token.
- Gunakan password yang kuat untuk akun pengguna.
- Pastikan konfigurasi database disesuaikan dengan lingkungan masing-masing pengguna.

---

**Meowpedia — Cat Lovers Club**