import React, { createContext, useState, ReactNode } from 'react';
import { Laporan } from '../types/laporan';

interface LaporanContextType {
  laporanList: Laporan[];
  tambahLaporan: (laporan: Omit<Laporan, 'id' | 'tanggal' | 'status'>) => void;
  getLaporanById: (id: number) => Laporan | undefined;
  ubahStatusLaporan: (id: number, statusBaru: 'Sedang Diproses' | 'Selesai') => void;
}

export const LaporanContext = createContext<LaporanContextType>({} as LaporanContextType);

export const LaporanProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [laporanList, setLaporanList] = useState<Laporan[]>([
    {
      id: 1,
      nama: 'Budi Santoso',
      lokasi: 'Lab Komputer 2',
      kategori: 'Laboratorium',
      deskripsi: 'AC ruangan tidak dingin dan komputer meja no. 5 mati total.',
      tanggal: '21/09/2026',
      status: 'Sedang Diproses',
    },
  ]);

  const tambahLaporan = (data: Omit<Laporan, 'id' | 'tanggal' | 'status'>) => {
    const newLaporan: Laporan = {
      ...data,
      id: Date.now(),
      tanggal: new Date().toLocaleDateString('id-ID'),
      status: 'Sedang Diproses',
    };
    setLaporanList([newLaporan, ...laporanList]);
  };

  const getLaporanById = (id: number) => {
    return laporanList.find((item) => item.id === id);
  };

  const ubahStatusLaporan = (id: number, statusBaru: 'Sedang Diproses' | 'Selesai') => {
    setLaporanList((prevList) =>
      prevList.map((item) =>
        item.id === id ? { ...item, status: statusBaru } : item
      )
    );
  };

  return (
    <LaporanContext.Provider
      value={{ laporanList, tambahLaporan, getLaporanById, ubahStatusLaporan }}
    >
      {children}
    </LaporanContext.Provider>
  );
};
