<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\LaporanController;

// Autentikasi
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Semua fitur laporan wajib login
Route::middleware('auth:sanctum')->group(function () {

    Route::post('/logout', [AuthController::class, 'logout']);

    // Siswa, admin, dan petugas bisa melihat
    Route::get('/laporan', [LaporanController::class, 'index']);
    Route::get('/laporan/{id}', [LaporanController::class, 'show']);

    // Pengiriman laporan (khusus siswa, diperiksa di controller)
    Route::post('/laporan', [LaporanController::class, 'store']);

    // Pengelolaan laporan (khusus admin/petugas)
    Route::put('/laporan/{id}', [LaporanController::class, 'update']);
    Route::delete('/laporan/{id}', [LaporanController::class, 'destroy']);

    // Mengubah status (khusus admin/petugas)
    Route::patch(
        '/laporan/{id}/status',
        [LaporanController::class, 'updateStatus']
    );
});