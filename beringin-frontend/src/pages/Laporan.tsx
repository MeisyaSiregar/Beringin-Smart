
import React, { useEffect, useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonText,
  IonSpinner,
} from '@ionic/react';

import { useNavigate } from 'react-router-dom';
import api from '../services/api';

interface Laporan {
  id: number;
  nama?: string;
  lokasi: string;
  kategori: string;
  deskripsi: string;
  status: string;
  tanggal?: string;
  created_at?: string;
  user?: {
    id: number;
    name: string;
  };
}

const LaporanPage: React.FC = () => {
  const navigate = useNavigate();

  const [laporan, setLaporan] = useState<Laporan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const ambilLaporan = async () => {
      try {
        const response = await api.get('/laporan');
        const hasil = response.data;

        const daftar = Array.isArray(hasil)
          ? hasil
          : Array.isArray(hasil.data)
            ? hasil.data
            : [];

        setLaporan(daftar);
      } catch (err) {
        console.error('Gagal mengambil laporan:', err);
        setError('Gagal mengambil data. Periksa server Laravel dan API.');
      } finally {
        setLoading(false);
      }
    };

    ambilLaporan();
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Daftar Laporan</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">

        {loading && <IonSpinner />}

        {error && (
          <IonText color="danger">
            {error}
          </IonText>
        )}

        {!loading && !error && laporan.length === 0 && (
          <IonText>
            Belum ada data laporan.
          </IonText>
        )}

        <IonList>
          {laporan.map((item) => (
            <IonItem
              key={item.id}
              button
              detail
              onClick={() => navigate(`/detail/${item.id}`)}
            >
              <IonLabel className="ion-text-wrap">

                <h2>{item.kategori}</h2>

                <p>
                  Pelapor: {item.user?.name || item.nama || '-'}
                </p>

                <p>
                  Lokasi: {item.lokasi}
                </p>

                <p>
                  {item.deskripsi}
                </p>

                <p>
                  Status: {item.status}
                </p>

              </IonLabel>
            </IonItem>
          ))}
        </IonList>

      </IonContent>
    </IonPage>
  );
};

export default LaporanPage;
