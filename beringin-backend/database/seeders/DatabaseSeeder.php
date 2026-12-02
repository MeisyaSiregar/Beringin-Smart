<?php

namespace Database\Seeders;

use App\Models\Laporan;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $petugas = User::updateOrCreate(
            ['email' => 'petugas@beringin.sch.id'],
            [
                'name' => 'Petugas Sarpras',
                'password' => Hash::make('password123'),
                'role' => 'petugas',
            ]
        );

        User::updateOrCreate(
            ['email' => 'admin@beringin.sch.id'],
            [
                'name' => 'Admin Sarpras',
                'password' => Hash::make('password123'),
                'role' => 'admin',
            ]
        );

        $siswa = User::updateOrCreate(
            ['email' => 'siswa@beringin.sch.id'],
            [
                'name' => 'Meisya',
                'password' => Hash::make('password123'),
                'role' => 'siswa',
            ]
        );

        if (Laporan::count() === 0) {
            Laporan::create([
                'user_id' => $siswa->id,
                'lokasi' => 'Lab Komputer PPLG 1',
                'kategori' => 'Listrik',
                'deskripsi' => 'Stop kontak di meja barisan belakang longgar dan AC ruangan kurang dingin.',
                'status' => 'Sedang Diproses',
            ]);

            Laporan::create([
                'user_id' => $siswa->id,
                'lokasi' => 'Ruang Kelas XI PPLG',
                'kategori' => 'Meja dan Kursi',
                'deskripsi' => 'Dua buah kursi siswa patah di bagian sandaran dan perlu diganti.',
                'status' => 'Menunggu',
            ]);

            Laporan::create([
                'user_id' => $siswa->id,
                'lokasi' => 'Toilet Lantai 2',
                'kategori' => 'Toilet',
                'deskripsi' => 'Keran air di bilik nomor 2 bocor saat ditutup penuh.',
                'status' => 'Selesai',
            ]);
        }
    }
}
