# Beringin Smart

> **Sistem Informasi & Portal Pengaduan Sarana Prasarana Sekolah**  
> *SMK Negeri 1 Beringin • Pengembangan Perangkat Lunak dan Gim (PPLG)*

[![Ionic React](https://img.shields.io/badge/Frontend-Ionic%20React%20%2B%20Vite-3880ff?style=for-the-badge&logo=ionic)](https://ionicframework.com/)
[![Laravel Sanctum](https://img.shields.io/badge/Backend-Laravel%20REST%20API-ff2d20?style=for-the-badge&logo=laravel)](https://laravel.com/)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-3178c6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)

---

## Tentang Proyek

**Beringin Smart** adalah aplikasi web dan mobile responsif untuk pelaporan serta penanganan kendala sarana dan prasarana sekolah. Siswa dapat mengirimkan tiket pengaduan dan memantau statusnya, sementara petugas/admin sarpras dapat meninjau seluruh laporan dan menandainya selesai.

---

## Struktur Direktori

```
meisya/
├── beringin-frontend/           # Frontend (Ionic 9 + React 19 + TypeScript + Vite)
│   ├── src/
│   │   ├── pages/               # Login, Register, Siswa, Admin, Detail, Laporan, Home
│   │   ├── context/             # LaporanContext.tsx
│   │   ├── services/            # api.ts (Axios + Sanctum Bearer Token)
│   │   ├── theme/               # variables.css
│   │   └── types/               # laporan.ts
│   └── package.json
│
├── beringin-backend/            # Backend API (Laravel + Laravel Sanctum)
│   ├── app/
│   │   ├── Http/Controllers/    # AuthController.php, LaporanController.php
│   │   └── Models/              # User.php, Laporan.php
│   ├── database/
│   │   ├── migrations/          # Migrasi tabel users, laporan, personal_access_tokens
│   │   └── seeders/             # DatabaseSeeder.php
│   ├── routes/api.php           # Endpoint REST API & Middleware Sanctum
│   └── config/cors.php          # Konfigurasi CORS
│
├── screenshots/                 # Dokumentasi tangkapan layar aplikasi
├── .gitignore
└── README.md
```

---

## Panduan Setup & Menjalankan Aplikasi

### 1. Setup Backend (`beringin-backend`)

```bash
cd beringin-backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate:fresh --seed
php artisan serve --port=8001
```

API aktif di: `http://127.0.0.1:8001/api` (bisa diubah lewat env `VITE_API_URL` di frontend).

### 2. Setup Frontend (`beringin-frontend`)

Buka terminal baru:

```bash
cd beringin-frontend
npm install
npm run dev
```

Aplikasi web aktif di: `http://localhost:5173`

---

## Akun Uji Coba Bawaan (Seeder)

| Peran (Role) | Email | Password | Akses |
| :--- | :--- | :--- | :--- |
| **Petugas Sarpras** | `petugas@beringin.sch.id` | `password123` | Dashboard Petugas (`/admin`), lihat semua laporan & tandai selesai. |
| **Admin Sarpras** | `admin@beringin.sch.id` | `password123` | Dashboard Petugas (`/admin`), kelola laporan & ubah status. |
| **Siswa** | `siswa@beringin.sch.id` | `password123` | Portal Siswa (`/siswa`), buat pengaduan baru & pantau status. |
