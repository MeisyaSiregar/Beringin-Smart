
import './admin.css';

import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardContent,
  IonButton,
  IonText,
  IonBadge,
  IonSpinner,
} from '@ionic/react';

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

interface Laporan {
  id: number;
  user_id: number;
  lokasi: string;
  kategori: string;
  deskripsi: string;
  status: string;
  user?: {
    id: number;
    name: string;
    email: string;
  } | null;
}

const Admin: React.FC = () => {
  const navigate = useNavigate();

  const [laporan, setLaporan] = useState<Laporan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sedangMemproses, setSedangMemproses] = useState<number | null>(null);

  const role = localStorage.getItem('role');

  const ambilLaporan = async () => {
    try {
      setError('');

      const response = await api.get('/laporan');
      console.log('DATA LAPORAN:', response.data);
      const data = response.data.data ?? response.data;

      setLaporan(Array.isArray(data) ? data : []);
    } catch {
      setError('Gagal mengambil laporan dari server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      navigate('/login', { replace: true });
      return;
    }

    if (role !== 'admin' && role !== 'petugas') {
      navigate('/home', { replace: true });
      return;
    }

    void ambilLaporan();
  }, [navigate, role]);

  const tandaiSelesai = async (id: number) => {
    try {
      setSedangMemproses(id);
      setError('');

      await api.patch(`/laporan/${id}/status`, {
        status: 'Selesai',
      });

      await ambilLaporan();
    } catch (err: any) {
      if (err.response?.status === 403) {
        setError('Akun ini tidak memiliki izin mengubah status laporan.');
      } else {
        setError(
          err.response?.data?.message ??
          'Status gagal diperbarui. Periksa koneksi dan izin akun.'
        );
      }
    } finally {
      setSedangMemproses(null);
    }
  };

  const logout = async () => {
    try {
      await api.post('/logout');
    } catch {
      // Tetap hapus token lokal jika server gagal dihubungi.
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('role');

      navigate('/login', { replace: true });
    }
  };

  const totalLaporan = laporan.length;
  const menunggu = laporan.filter(
    (item) => item.status === 'Menunggu'
  ).length;
  const diproses = laporan.filter(
    (item) => item.status === 'Sedang Diproses'
  ).length;
  const selesai = laporan.filter(
    (item) => item.status === 'Selesai'
  ).length;

  return (
    <IonPage className="admin-dashboard">

      {/* HEADER */}
      <IonHeader className="admin-header">
        <IonToolbar>
          <IonTitle>
            BERINGIN SMART
          </IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="admin-content">

        <div className="admin-container">

          {/* HERO */}
          <section className="admin-hero">
            <span className="admin-label">
              ADMINISTRATION PANEL
            </span>

            <h1>Dashboard Petugas</h1>

            <p>
              Selamat datang di Beringin Smart.
              Pantau laporan sarana dan prasarana,
              periksa pengaduan, dan perbarui status laporan.
            </p>
          </section>

          {/* STATISTIK */}
          <div className="admin-section-heading">
            <h2>Ringkasan Laporan</h2>
            <p>Informasi laporan yang masuk ke sistem.</p>
          </div>

          <div className="admin-stat-grid">

            <div className="admin-stat-card admin-stat-total">
              <div className="admin-stat-icon">▤</div>
              <span>Total Laporan</span>
              <h2>{totalLaporan}</h2>
            </div>

            <div className="admin-stat-card admin-stat-wait">
              <div className="admin-stat-icon">◷</div>
              <span>Menunggu</span>
              <h2>{menunggu}</h2>
            </div>

            <div className="admin-stat-card admin-stat-process">
              <div className="admin-stat-icon">↻</div>
              <span>Sedang Diproses</span>
              <h2>{diproses}</h2>
            </div>

            <div className="admin-stat-card admin-stat-done">
              <div className="admin-stat-icon">✓</div>
              <span>Selesai</span>
              <h2>{selesai}</h2>
            </div>

          </div>

          {/* TOMBOL AKSI */}
          <div className="admin-action">
            <IonButton
              className="admin-refresh"
              onClick={() => {
                setLoading(true);
                void ambilLaporan();
              }}
            >
              ↻ Muat Ulang Laporan
            </IonButton>

            <IonButton
              className="admin-logout"
              onClick={logout}
            >
              Keluar
            </IonButton>
          </div>

          {/* DAFTAR LAPORAN */}
          <div className="admin-section-heading">
            <h2>Daftar Laporan Masuk</h2>
            <p>Periksa laporan yang dikirimkan oleh siswa.</p>
          </div>

          {loading && (
            <div className="admin-loading">
              <IonSpinner name="crescent" />
              <p>Memuat data laporan...</p>
            </div>
          )}

          {error && (
            <div className="admin-error">
              <IonText color="danger">
                {error}
              </IonText>
            </div>
          )}

          {!loading && laporan.length === 0 && !error && (
            <div className="admin-empty">
              <div className="admin-empty-icon">▤</div>
              <h3>Belum Ada Laporan</h3>
              <p>
                Laporan dari siswa akan muncul di halaman ini.
              </p>
            </div>
          )}

          {!loading && laporan.map((item) => (
  <IonCard
    className="admin-report-card"
    key={item.id}
    button
    onClick={() => navigate(`/detail/${item.id}`)}
  >
        <IonCardContent>

                <div className="admin-report-top">
                  <div>
                    <span className="admin-report-category">
                      KATEGORI LAPORAN
                    </span>
                    <h2>{item.kategori}</h2>
                  </div>

                  <IonBadge
                    color={
                      item.status === 'Selesai'
                        ? 'success'
                        : item.status === 'Sedang Diproses'
                        ? 'primary'
                        : 'warning'
                    }
                  >
                    {item.status}
                  </IonBadge>
                </div>

  <div className="admin-report-info">
  <p>
    <strong>Pelapor</strong>
    <span>{item.user?.name || '-'}</span>
  </p>

  <p>
    <strong>Lokasi</strong>
    <span>{item.lokasi || '-'}</span>
  </p>

  <p>
    <strong>Deskripsi</strong>
    <span>{item.deskripsi || '-'}</span>
  </p>
  </div>

                {item.status !== 'Selesai' && (
                  <IonButton
                    className="admin-complete-button"
                    expand="block"
                    disabled={sedangMemproses === item.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      void tandaiSelesai(item.id);
                    }}
                  >
                    {sedangMemproses === item.id
                      ? 'Memperbarui...'
                      : '✓ Tandai Selesai'}
                  </IonButton>
                )}

              </IonCardContent>
            </IonCard>
          ))}

          {/* FOOTER */}
          <footer className="admin-footer">
            <h3>BERINGIN SMART</h3>
            <p>Sistem Informasi Sarana dan Prasarana Sekolah</p>
          </footer>

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Admin;
