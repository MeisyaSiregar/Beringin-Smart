export interface Laporan {
  id: number;
  nama?: string;
  lokasi: string;
  kategori: string;
  deskripsi: string;
  tanggal?: string;
  status: 'Menunggu' | 'Sedang Diproses' | 'Selesai';
  user?: {
    id: number;
    name: string;
  };
}