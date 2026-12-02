# Beringin Smart

Beringin Smart merupakan aplikasi pelaporan sarana dan prasarana sekolah yang digunakan untuk menyampaikan laporan kerusakan fasilitas dan permasalahan di lingkungan sekolah. Aplikasi ini membantu siswa mengirim laporan dan petugas memantau proses penanganannya.

## Fitur Utama

- Login pengguna.
- Hak akses berdasarkan role (Siswa dan Petugas).
- Pengiriman laporan oleh siswa.
- Melihat riwayat laporan.
- Pengelolaan laporan oleh petugas.
- Pembaruan status laporan.
- Pencarian dan filter laporan.
- Detail informasi laporan.

## Teknologi yang Digunakan

**Frontend**
- React
- Ionic Framework
- TypeScript
- Vite
- Axios

**Backend**
- Laravel
- PHP
- MySQL
- Laravel Sanctum

## Struktur Folder

```bash
beringin-smart-github/
├── beringin-backend/   # Backend Laravel
├── beringin-smart/     # Frontend Ionic React
└── README.md
```

## Instalasi dan Menjalankan Aplikasi

### Backend

Masuk ke folder `beringin-backend`, kemudian jalankan:

```bash
composer install
```

Atur konfigurasi database pada file `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=beringin
DB_USERNAME=root
DB_PASSWORD=
```

Jalankan perintah berikut:

```bash
php artisan key:generate
php artisan migrate
php artisan serve
```

Backend berjalan di `http://127.0.0.1:8000`.

### Frontend

Masuk ke folder `beringin-smart`, kemudian jalankan:

```bash
npm install
npm run dev
```

Buka alamat localhost yang muncul pada terminal.

## Alur Penggunaan

1. Pengguna login menggunakan akun yang tersedia.
2. Sistem mengarahkan pengguna sesuai role.
3. Siswa mengirim dan memantau laporan.
4. Petugas memeriksa laporan yang masuk.
5. Petugas memperbarui status penanganan laporan.

## Status Proyek

Aplikasi telah terintegrasi antara frontend dan backend dengan fitur login, pengiriman laporan, serta pengelolaan status laporan.

---

**Beringin Smart**  
*School Facility Reporting System*
