
    import React, { useEffect, useState } from 'react';
    import {
    IonPage,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonBackButton,
    IonCard,
    IonCardContent,
    IonBadge,
    IonButton,
    IonIcon,
    IonToast,
    IonSpinner,
    } from '@ionic/react';

    import {
    checkmarkCircleOutline,
    personOutline,
    calendarOutline,
    locationOutline,
    documentTextOutline,
    timeOutline,
    } from 'ionicons/icons';

    import { useParams } from 'react-router-dom';
    import api from '../services/api';

    import './detail.css';

    interface Laporan {
    id: number;
    nama?: string;
    lokasi: string;
    kategori: string;
    deskripsi: string;
    tanggal?: string;
    created_at?: string;
    status: 'Menunggu' | 'Sedang Diproses' | 'Selesai';
    user?: {
        id: number;
        name: string;
    };
    }

    const Detail: React.FC = () => {
    const { id } = useParams<{ id: string }>();

    const [laporan, setLaporan] = useState<Laporan | null>(null);
    const [loading, setLoading] = useState(true);
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const role = (
        localStorage.getItem('role') || ''
    ).toLowerCase();

    const isPetugas = role === 'admin' || role === 'petugas';
    const isSiswa = role === 'siswa';

    // Mengambil detail laporan dari Laravel
    const ambilDetailLaporan = async () => {
        try {
        setLoading(true);

        const response = await api.get(`/laporan/${id}`);

        const data = response.data.data ?? response.data;

        setLaporan(data);
        } catch (error) {
        console.error('Gagal mengambil detail laporan:', error);
        setLaporan(null);
        } finally {
        setLoading(false);
        }
    };

    useEffect(() => {
        if (id) {
        ambilDetailLaporan();
        }
    }, [id]);

    // Mengubah status laporan menjadi selesai
    const handleTandaiSelesai = async () => {
        if (!laporan || !isPetugas) return;

        try {
        await api.patch(`/laporan/${laporan.id}/status`, {
            status: 'Selesai',
        });

        setLaporan({
            ...laporan,
            status: 'Selesai',
        });

        setToastMessage('Status laporan berhasil diperbarui!');
        setShowToast(true);
        } catch (error) {
        console.error('Gagal mengubah status:', error);

        setToastMessage('Gagal memperbarui status laporan!');
        setShowToast(true);
        }
    };

    const getStatusClass = () => {
        if (laporan?.status === 'Selesai') return 'status-done';
        if (laporan?.status === 'Sedang Diproses') return 'status-process';
        return 'status-wait';
    };

    const formatTanggal = () => {
        if (!laporan) return '-';

        const tanggal = laporan.tanggal || laporan.created_at;

        if (!tanggal) return '-';

        return new Date(tanggal).toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        });
    };

    return (
        <IonPage
        className={`detail-page ${
            isSiswa ? 'detail-student' : 'detail-officer'
        }`}
        >
        <IonHeader className="detail-header">
            <IonToolbar>
            <IonButtons slot="start">
                <IonBackButton
                defaultHref={isPetugas ? '/admin' : '/siswa'}
                text="Kembali"
                />
            </IonButtons>

            <IonTitle>Rincian Tiket Laporan</IonTitle>
            </IonToolbar>
        </IonHeader>

        <IonContent className="detail-content">

            {loading ? (
            <div className="detail-not-found">
                <IonSpinner name="crescent" />
                <p>Memuat detail laporan...</p>
            </div>
            ) : laporan ? (

            <div className="detail-container">

                <div className="detail-heading">
                <span className="detail-overline">
                    BERINGIN SMART
                </span>

                <h1>Detail Laporan</h1>

                <p>
                    Informasi lengkap pengaduan sarana dan prasarana sekolah.
                </p>
                </div>

                <IonCard className="detail-card">

                <div className="detail-card-top">
                    <span className="detail-category">
                    {laporan.kategori}
                    </span>

                    <IonBadge className={`detail-status ${getStatusClass()}`}>
                    {laporan.status}
                    </IonBadge>
                </div>

                <IonCardContent>

                    <div className="detail-location">
                    <IonIcon icon={locationOutline} />

                    <div>
                        <span>LOKASI / RUANGAN</span>
                        <h2>{laporan.lokasi}</h2>
                    </div>
                    </div>

                    <div className="detail-description">
                    <span>
                        <IonIcon icon={documentTextOutline} />
                        DESKRIPSI KERUSAKAN
                    </span>

                    <p>{laporan.deskripsi}</p>
                    </div>

                    <div className="detail-information">

                    <div className="detail-info-item">
                        <IonIcon icon={personOutline} />

                        <div>
                        <span>PELAPOR</span>
                        <strong>
                            {laporan.user?.name || laporan.nama || '-'}
                        </strong>
                        </div>
                    </div>

                    <div className="detail-info-item">
                        <IonIcon icon={calendarOutline} />

                        <div>
                        <span>TANGGAL MASUK</span>
                        <strong>{formatTanggal()}</strong>
                        </div>
                    </div>

                    </div>

                    <div className="detail-role-info">
                    {isSiswa ? (
                        <>
                        <IonIcon icon={timeOutline} />
                        <span>
                            Status laporan dapat dipantau.
                            Perubahan status hanya dapat dilakukan oleh petugas.
                        </span>
                        </>
                    ) : isPetugas ? (
                        <>
                        <IonIcon icon={checkmarkCircleOutline} />
                        <span>
                            Panel petugas: Anda dapat memperbarui status penanganan laporan.
                        </span>
                        </>
                    ) : (
                        <span>
                        Anda hanya dapat melihat informasi laporan.
                        </span>
                    )}
                    </div>

                    {isPetugas && laporan.status !== 'Selesai' && (
                    <IonButton
                        expand="block"
                        className="detail-complete-button"
                        onClick={handleTandaiSelesai}
                    >
                        <IonIcon
                        slot="start"
                        icon={checkmarkCircleOutline}
                        />
                        Tandai Penanganan Selesai
                    </IonButton>
                    )}

                    {laporan.status === 'Selesai' && (
                    <div className="detail-finished">
                        <IonIcon icon={checkmarkCircleOutline} />
                        Laporan Sudah Ditangani
                    </div>
                    )}

                </IonCardContent>
                </IonCard>

                <footer className="detail-footer">
                <strong>BERINGIN SMART</strong>
                <span>Sistem Informasi Sarana dan Prasarana Sekolah</span>
                <small>SMKN 1 Beringin © 2026</small>
                </footer>

            </div>

            ) : (

            <div className="detail-not-found">
                <h2>Data Tidak Ditemukan</h2>
                <p>Laporan yang kamu cari tidak tersedia.</p>
            </div>

            )}

            <IonToast
            isOpen={showToast}
            onDidDismiss={() => setShowToast(false)}
            message={toastMessage}
            duration={2000}
            color={toastMessage.includes('Gagal') ? 'danger' : 'success'}
            icon={checkmarkCircleOutline}
            />

        </IonContent>
        </IonPage>
    );
    };

    export default Detail;
