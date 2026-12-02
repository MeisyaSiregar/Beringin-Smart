# Beringin Smart

> **Sistem Informasi & Portal Pengaduan Sarana Prasarana Sekolah**  
> *SMK Negeri 1 Beringin • Pengembangan Perangkat Lunak dan Gim (PPLG)*

[![Ionic React](https://img.shields.io/badge/Frontend-Ionic%20React%20%2B%20Vite-3880ff?style=for-the-badge&logo=ionic)](https://ionicframework.com/)
[![Laravel Sanctum](https://img.shields.io/badge/Backend-Laravel%20REST%20API-ff2d20?style=for-the-badge&logo=laravel)](https://laravel.com/)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-3178c6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)

---

## Tentang Proyek

**Beringin Smart** adalah aplikasi web responsif untuk pelaporan dan penanganan kendala sarana dan prasarana sekolah. Siswa dapat mengirim laporan kerusakan fasilitas dan memantau statusnya, sementara admin/petugas dapat melihat laporan yang masuk, memeriksa detailnya, serta memperbarui status penanganan.

---

## Struktur Direktori

```bash
meisya/
├── beringin-smart/              # Frontend (Ionic React + TypeScript + Vite)
│   ├── src/
│   │   ├── pages/               # Login, Siswa, Admin, Detail, Laporan, Home
│   │   ├── context/             # LaporanContext.tsx
│   │   ├── services/            # api.ts (Axios + Bearer Token)
│   │   ├── theme/               # variables.css
│   │   └── types/               # Tipe data laporan
│   └── package.json
│
├── beringin-backend/            # Backend API (Laravel + Laravel Sanctum)
│   ├── app/
│   │   ├── Http/Controllers/    # AuthController.php, LaporanController.php
│   │   └── Models/              # User.php, Laporan.php
│   ├── database/
│   │   ├── migrations/          # Struktur tabel database
│   │   └── seeders/             # Data awal database
│   ├── routes/api.php           # Endpoint REST API
│   └── config/cors.php          # Konfigurasi CORS
│
├── screenshots/                 # Dokumentasi tangkapan layar aplikasi
├── .gitignore
└── README.md
```

---

## Panduan Setup & Menjalankan Aplikasi

### 1. Setup Backend (`beringin-backend`)

Pastikan MySQL pada Laragon sudah aktif, kemudian buka terminal:

```bash
cd beringin-backend
composer install
```

Atur konfigurasi database pada file `.env`:

```env
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=beringin_smart_db
DB_USERNAME=root
DB_PASSWORD=
```

Jalankan perintah:

```bash
php artisan key:generate
php artisan migrate
php artisan serve
```

API aktif di:

`http://127.0.0.1:8000/api`

### 2. Setup Frontend (`beringin-smart`)

Buka terminal baru:

```bash
cd beringin-smart
npm install
ionic serve
```

Aplikasi web aktif di:

`http://localhost:8100`

Frontend terhubung ke backend melalui konfigurasi API pada `src/services/api.ts`:

```typescript
http://127.0.0.1:8000/api
```

---

## Akun Login

Berikut akun yang digunakan untuk mengakses aplikasi Beringin Smart:

| Pengguna | Email | Password | Role |
| :--- | :--- | :--- | :--- |

| **Admin** | `admin@gmail.com` | `Admin12345` | Admin |
| **Siswa** | `siswa@gmail.com` | `Siswa12345` | Siswa |
| **Meisya** | `meisya@gmail.com` | `Meisya12345` | Siswa |

Setiap akun memiliki akses sesuai role yang digunakan dalam aplikasi.

---

## Alur Penggunaan

1. Pengguna membuka aplikasi melalui browser.
2. Pengguna login menggunakan akun yang tersedia.
3. Sistem mengarahkan pengguna sesuai role.
4. Siswa dapat mengirim laporan dan memantau statusnya.
5. Admin/Petugas dapat melihat laporan yang masuk.
6. Admin/Petugas memperbarui status laporan sesuai penanganannya.

---

**Beringin Smart**  
*School Facility Reporting System*  
SMK Negeri 1 Beringin
