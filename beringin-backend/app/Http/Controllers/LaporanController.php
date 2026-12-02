<?php

namespace App\Http\Controllers;

use App\Models\Laporan;
use Illuminate\Http\Request;

class LaporanController extends Controller
{
    // Memastikan role pengguna
    private function cekRole(Request $request, array $roles)
    {
        abort_unless(
            $request->user() &&
            in_array($request->user()->role, $roles),
            403,
            'Kamu tidak memiliki izin melakukan tindakan ini.'
        );
    }

    // Menampilkan daftar laporan
    public function index()
{
    $laporan = Laporan::with('user')->latest()->get();

    return response()->json([
        'success' => true,
        'data' => $laporan,
    ]);
}
    // Mengirim laporan khusus siswa
    public function store(Request $request)
    {
        $this->cekRole($request, ['siswa']);

        $validated = $request->validate([
            'lokasi' => 'required|string|max:255',
            'kategori' => 'required|string|max:100',
            'deskripsi' => 'required|string',
        ]);

        $laporan = Laporan::create([
            'user_id' => $request->user()->id,
            'lokasi' => $validated['lokasi'],
            'kategori' => $validated['kategori'],
            'deskripsi' => $validated['deskripsi'],
            'status' => 'Sedang Diproses',
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Laporan berhasil disimpan.',
            'data' => $laporan,
        ], 201);
    }

    // Melihat detail laporan
    public function show(string $id)
    {
        $laporan = Laporan::with('user')->findOrFail($id);
        return response()->json([
            'success' => true,
            'data' => $laporan,
        ]);
    }

    // Mengubah isi laporan khusus admin/petugas
    public function update(Request $request, string $id)
    {
        $this->cekRole($request, ['admin', 'petugas']);

        $laporan = Laporan::findOrFail($id);

        $validated = $request->validate([
            'lokasi' => 'sometimes|required|string|max:255',
            'kategori' => 'sometimes|required|string|max:100',
            'deskripsi' => 'sometimes|required|string',
        ]);

        $laporan->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Laporan berhasil diperbarui.',
            'data' => $laporan,
        ]);
    }

    // Menghapus laporan khusus admin/petugas
    public function destroy(Request $request, string $id)
    {
        $this->cekRole($request, ['admin', 'petugas']);

        $laporan = Laporan::findOrFail($id);
        $laporan->delete();

        return response()->json([
            'success' => true,
            'message' => 'Laporan berhasil dihapus.',
        ]);
    }

    // Mengubah status khusus admin/petugas
    public function updateStatus(Request $request, string $id)
    {
        $this->cekRole($request, ['admin', 'petugas']);

        $validated = $request->validate([
            'status' => 'required|in:Menunggu,Sedang Diproses,Selesai',
        ]);

        $laporan = Laporan::findOrFail($id);

        $laporan->status = $validated['status'];
        $laporan->save();

        return response()->json([
            'success' => true,
            'message' => 'Status laporan berhasil diperbarui.',
            'data' => $laporan,
        ]);
    }
}