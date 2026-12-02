import './siswa.css';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonButton,
  IonInput,
  IonTextarea,
  IonSelect,
  IonSelectOption,
  IonLabel,
  IonItem,
  IonText,
  IonBadge,
  IonSpinner,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
} from '@ionic/react';

import {
  schoolOutline,
  documentTextOutline,
  timeOutline,
  checkmarkCircleOutline,
  sendOutline,
  locationOutline,
  listOutline,
  refreshOutline,
  logOutOutline,
  personCircleOutline,
  clipboardOutline,
} from 'ionicons/icons';

import { useEffect, useState } from 'react';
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
  } | null;
}

const Siswa: React.FC = () => {
  const navigate = useNavigate();

  const [laporan, setLaporan] = useState<Laporan[]>([]);
  const [lokasi, setLokasi] = useState('');
  const [kategori, setKategori] = useState('');
  const [deskripsi, setDeskripsi] = useState('');

  const [error, setError] = useState('');
  const [pesan, setPesan] = useState('');
  const [loading, setLoading] = useState(true);
  const [mengirim, setMengirim] = useState(false);

  const [pencarian, setPencarian] = useState('');
  const [filter, setFilter] = useState('Semua');

  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem('user') || '{}');
    } catch {
      return {};
    }
  })();

  const namaUser = user.name || user.nama || 'Siswa';

  // AMBIL DATA LAPORAN
  const ambilLaporan = async () => {
    try {
      setError('');

      const response = await api.get('/laporan');
      const data = response.data.data ?? response.data;

      setLaporan(Array.isArray(data) ? data : []);
    } catch {
      setError('Gagal memuat laporan. Periksa koneksi server.');
    } finally {
      setLoading(false);
    }
  };

  // CEK LOGIN DAN ROLE
  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    if (!token) {
      navigate('/login', { replace: true });
      return;
    }

    if (role !== 'siswa') {
      navigate(
        role === 'admin' || role === 'petugas'
          ? '/admin'
          : '/login',
        { replace: true }
      );
      return;
    }

    void ambilLaporan();
  }, []);

  // KIRIM LAPORAN
  const kirimLaporan = async () => {
    setError('');
    setPesan('');

    if (!lokasi.trim() || !kategori || !deskripsi.trim()) {
      setError('Lokasi, kategori, dan deskripsi wajib diisi.');
      return;
    }

    try {
      setMengirim(true);

      await api.post('/laporan', {
        lokasi: lokasi.trim(),
        kategori,
        deskripsi: deskripsi.trim(),
      });

      setPesan('Laporan berhasil dikirim! Terima kasih.');
      setLokasi('');
      setKategori('');
      setDeskripsi('');

      await ambilLaporan();
    } catch (err: any) {
      const errors = err.response?.data?.errors;

      setError(
        errors
          ? Object.values(errors).flat().join(' ')
          : err.response?.data?.message ||
            'Laporan gagal dikirim. Periksa API dan data yang dibutuhkan.'
      );
    } finally {
      setMengirim(false);
    }
  };

  // LOGOUT
  const logout = async () => {
    try {
      await api.post('/logout');
    } catch {
      // Tetap hapus token lokal.
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('role');
      navigate('/login', { replace: true });
    }
  };

  // STATISTIK
  const total = laporan.length;

  const selesai = laporan.filter(
    (item) => item.status === 'Selesai'
  ).length;

  const diproses = laporan.filter(
    (item) => item.status === 'Sedang Diproses'
  ).length;

  const menunggu = laporan.filter(
    (item) => item.status === 'Menunggu'
  ).length;

  // FILTER DAN PENCARIAN
  const laporanTampil = laporan.filter((item) => {
    const cocokFilter =
      filter === 'Semua' || item.status === filter;

    const kata = pencarian.toLowerCase();

    const cocokCari =
      item.lokasi.toLowerCase().includes(kata) ||
      item.kategori.toLowerCase().includes(kata) ||
      item.deskripsi.toLowerCase().includes(kata);

    return cocokFilter && cocokCari;
  });

  const warnaStatus = (status: string) => {
    if (status === 'Selesai') return 'success';
    if (status === 'Sedang Diproses') return 'warning';
    return 'medium';
  };

  return (
<IonPage className="siswa-dashboard">

  <IonHeader className="smart-header">
    <IonToolbar>
      <IonTitle>BERINGIN SMART</IonTitle>
    </IonToolbar>
  </IonHeader>

  <IonContent className="ion-padding siswa-content">
        <div className="siswa-container">

          {/* HERO / SAPAAN */}
          <div className="siswa-hero">
            <div className="siswa-hero-content">
              <span className="siswa-label">
                STUDENT PORTAL
              </span>

              <h1>
                Halo, {namaUser}.
              </h1>

              <p>
                Selamat datang di Beringin Smart.
                Mari bersama menjaga fasilitas sekolah
                agar tetap nyaman dan terawat.
              </p>

              <div className="hero-decoration">
                <IonIcon icon={schoolOutline} />
                <span>Sarana & Prasarana Sekolah</span>
              </div>
            </div>
          </div>

          {/* STATISTIK */}
          <div className="section-heading">
            <div>
              <h2>Ringkasan Laporan</h2>
              <p>Pantau perkembangan pengaduanmu.</p>
            </div>
          </div>

          <IonGrid className="smart-stat-grid">
            <IonRow>
              <IonCol size="6" sizeMd="3">
                <div className="siswa-stat-card stat-total">
                  <div className="siswa-stat-icon">
                    <IonIcon icon={documentTextOutline} />
                  </div>
                  <span>Total Laporan</span>
                  <h2>{total}</h2>
                </div>
              </IonCol>

              <IonCol size="6" sizeMd="3">
                <div className="siswa-stat-card stat-wait">
                  <div className="siswa-stat-icon">
                    <IonIcon icon={timeOutline} />
                  </div>
                  <span>Menunggu</span>
                  <h2>{menunggu}</h2>
                </div>
              </IonCol>

              <IonCol size="6" sizeMd="3">
                <div className="siswa-stat-card stat-process">
                  <div className="siswa-stat-icon">
                    <IonIcon icon={clipboardOutline} />
                  </div>
                  <span>Diproses</span>
                  <h2>{diproses}</h2>
                </div>
              </IonCol>

              <IonCol size="6" sizeMd="3">
                <div className="siswa-stat-card stat-done">
                  <div className="siswa-stat-icon">
                    <IonIcon icon={checkmarkCircleOutline} />
                  </div>
                  <span>Selesai</span>
                  <h2>{selesai}</h2>
                </div>
              </IonCol>
            </IonRow>
          </IonGrid>

          {/* FORM LAPORAN */}
          <IonCard className="siswa-form-card">
            <div className="siswa-card-heading">
              <div className="heading-icon">
                <IonIcon icon={sendOutline} />
              </div>

              <div>
                <h2>Buat Laporan Baru</h2>
                <p>Sampaikan masalah fasilitas sekolah.</p>
              </div>
            </div>

            <IonCardContent>
              <IonRow>
                <IonCol size="12" sizeMd="6">
                  <IonItem className="siswa-input">
                    <IonIcon
                      icon={locationOutline}
                      slot="start"
                    />
                    <IonLabel position="stacked">
                      Lokasi / Ruangan
                    </IonLabel>
                    <IonInput
                      value={lokasi}
                      placeholder="Contoh: Ruang kelas XI"
                      onIonInput={(e) =>
                        setLokasi(String(e.detail.value ?? ''))
                      }
                    />
                  </IonItem>
                </IonCol>

                <IonCol size="12" sizeMd="6">
                  <IonItem className="siswa-input">
                    <IonIcon
                      icon={listOutline}
                      slot="start"
                    />
                    <IonLabel position="stacked">
                      Kategori Laporan
                    </IonLabel>
                    <IonSelect
                      value={kategori}
                      placeholder="Pilih kategori"
                      onIonChange={(e) =>
                        setKategori(String(e.detail.value ?? ''))
                      }
                    >
                      <IonSelectOption value="Ruang Kelas">
                        Ruang Kelas
                      </IonSelectOption>
                      <IonSelectOption value="Meja dan Kursi">
                        Meja dan Kursi
                      </IonSelectOption>
                      <IonSelectOption value="Toilet">
                        Toilet
                      </IonSelectOption>
                      <IonSelectOption value="Listrik">
                        Listrik
                      </IonSelectOption>
                      <IonSelectOption value="Lainnya">
                        Lainnya
                      </IonSelectOption>
                    </IonSelect>
                  </IonItem>
                </IonCol>
              </IonRow>

              <IonItem className="siswa-input">
                <IonIcon
                  icon={documentTextOutline}
                  slot="start"
                />
                <IonLabel position="stacked">
                  Deskripsi Masalah
                </IonLabel>
                <IonTextarea
                  value={deskripsi}
                  placeholder="Jelaskan masalah yang ditemukan..."
                  autoGrow
                  onIonInput={(e) =>
                    setDeskripsi(String(e.detail.value ?? ''))
                  }
                />
              </IonItem>

              {error && (
                <div className="siswa-message error-message">
                  {error}
                </div>
              )}

              {pesan && (
                <div className="siswa-message success-message">
                  {pesan}
                </div>
              )}

              <IonButton
                expand="block"
                className="siswa-submit"
                onClick={kirimLaporan}
                disabled={mengirim}
              >
                {mengirim ? (
                  <>
                    <IonSpinner name="crescent" />
                    {' '}Mengirim...
                  </>
                ) : (
                  <>
                    <IonIcon
                      slot="start"
                      icon={sendOutline}
                    />
                    Kirim Laporan
                  </>
                )}
              </IonButton>

              <p className="form-note">
                Pastikan informasi laporan sudah benar sebelum dikirim.
              </p>
            </IonCardContent>
          </IonCard>

          {/* DAFTAR LAPORAN */}
          <div className="section-heading report-heading">
            <div>
              <h2>Riwayat Laporan Saya</h2>
              <p>Lihat perkembangan laporan yang telah kamu kirim.</p>
            </div>

            <IonButton
              fill="outline"
              className="refresh-button"
              onClick={() => {
                setLoading(true);
                void ambilLaporan();
              }}
            >
              <IonIcon
                slot="start"
                icon={refreshOutline}
              />
              Muat Ulang
            </IonButton>
          </div>

          {/* PENCARIAN */}
          <IonSearchbar
            className="siswa-search"
            placeholder="Cari lokasi atau kategori laporan..."
            value={pencarian}
            onIonInput={(e) =>
              setPencarian(e.detail.value ?? '')
            }
            debounce={200}
          />

          {/* FILTER STATUS */}
          <IonSegment
            className="siswa-filter"
            value={filter}
            scrollable
            onIonChange={(e) =>
              setFilter(String(e.detail.value))
            }
          >
            <IonSegmentButton value="Semua">
              <IonLabel>Semua</IonLabel>
            </IonSegmentButton>

            <IonSegmentButton value="Menunggu">
              <IonLabel>Menunggu</IonLabel>
            </IonSegmentButton>

            <IonSegmentButton value="Sedang Diproses">
              <IonLabel>Diproses</IonLabel>
            </IonSegmentButton>

            <IonSegmentButton value="Selesai">
              <IonLabel>Selesai</IonLabel>
            </IonSegmentButton>
          </IonSegment>

          {/* DAFTAR DATA */}
          {loading ? (
            <div className="siswa-loading">
              <IonSpinner name="crescent" />
              <p>Memuat laporan...</p>
            </div>
          ) : laporanTampil.length === 0 ? (
            <div className="siswa-empty">
              <IonIcon icon={documentTextOutline} />
              <h3>
                {laporan.length === 0
                  ? 'Belum Ada Laporan'
                  : 'Laporan Tidak Ditemukan'}
              </h3>
              <p>
                {laporan.length === 0
                  ? 'Laporan yang kamu kirim akan muncul di sini.'
                  : 'Coba ubah kata pencarian atau filter status.'}
              </p>
            </div>
          ) : (
            <IonRow>
              {laporanTampil.map((item) => (
                <IonCol size="12" sizeMd="6" key={item.id}>
<IonCard
  className="siswa-report-card"
  button={true}
  onClick={() => navigate(`/detail/${item.id}`)}
>                    <IonCardHeader>
                      <div className="report-top">
                        <div className="report-category">
                          <IonIcon icon={schoolOutline} />
                          <IonCardSubtitle>
                            {item.kategori}
                          </IonCardSubtitle>
                        </div>

                        <IonBadge
                          color={warnaStatus(item.status)}
                        >
                          {item.status}
                        </IonBadge>
                      </div>

                      <IonCardTitle>
                        {item.lokasi}
                      </IonCardTitle>
                    </IonCardHeader>

                    <IonCardContent>
                      <div className="report-description">
                        <IonIcon icon={documentTextOutline} />
                        <span>{item.deskripsi}</span>
                      </div>

                      <div className="report-bottom">
  <span>
    <IonIcon icon={personCircleOutline} />
    Pelapor: {item.user?.name || item.nama || '-'}
  </span>

  <span>
    {item.tanggal || item.created_at
      ? new Date(item.tanggal || item.created_at!).toLocaleDateString('id-ID')
      : '-'}
  </span>
</div>
                      <div className="report-status-info">
                        {item.status === 'Selesai'
                          ? 'Laporan telah selesai ditangani.'
                          : item.status === 'Sedang Diproses'
                          ? 'Laporan sedang ditangani petugas.'
                          : 'Laporan menunggu pemeriksaan petugas.'}
                      </div>
                    </IonCardContent>
                  </IonCard>
                </IonCol>
              ))}
            </IonRow>
          )}

          {/* FOOTER */}
          <div className="siswa-footer">
            <p>Beringin Smart</p>
            <span>Bersama Membangun Sekolah Lebih Baik</span>
          </div>

          {/* LOGOUT */}
          <IonButton
            expand="block"
            className="siswa-logout"
            onClick={logout}
          >
            <IonIcon
              slot="start"
              icon={logOutOutline}
            />
            Logout
          </IonButton>

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Siswa;
