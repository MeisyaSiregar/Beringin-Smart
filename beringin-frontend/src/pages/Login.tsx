
import logoSMK from "../assets/img/logo-smkn1-beringin.png";

import {
  IonPage,
  IonContent,
  IonInput,
  IonButton,
  IonText,
  IonItem,
  IonLabel,
  IonCard,
  IonCardContent,
  IonLoading,
} from '@ionic/react';

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './Login.css';

const Login: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError('');

    if (!email.trim() || !password) {
      setError('Email dan password wajib diisi.');
      return;
    }

    try {
      setLoading(true);

      const response = await api.post('/login', {
        email: email.trim(),
        password,
      });

      const token = response.data?.token;
      const user = response.data?.user;

      if (!token || !user || !user.role) {
        console.error('RESPONS LOGIN TIDAK LENGKAP:', response.data);
        setError('Data login dari server tidak lengkap.');
        return;
      }

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('role', user.role);

      if (user.role === 'admin' || user.role === 'petugas') {
        navigate('/admin', { replace: true });
      } else if (user.role === 'siswa') {
        navigate('/siswa', { replace: true });
      } else {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('role');

        setError('Role akun tidak dikenali.');
      }

    } catch (err: any) {
      console.error('LOGIN ERROR:', {
        message: err.message,
        status: err.response?.status,
        data: err.response?.data,
        url: err.config?.url,
      });

      const status = err.response?.status;
      const data = err.response?.data;

      if (!err.response) {
        setError('Server tidak dapat dihubungi. Periksa koneksi Laravel.');
      } else if (status === 401 || status === 422) {
        setError(
          data?.errors?.email?.[0] ||
          data?.message ||
          'Email atau password salah.'
        );
      } else if (status === 404) {
        setError('Alamat API login tidak ditemukan. Periksa routes/api.php.');
      } else if (status === 500) {
        setError('Terjadi kesalahan pada server Laravel. Periksa log server.');
      } else {
        setError(data?.message || `Login gagal. Kode error: ${status}`);
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonContent className="login-page">

        <div className="login-wrapper">

          <div className="login-container">

            {/* BRAND */}
            <div className="login-brand">
              <span className="brand-line"></span>
              <p>BERINGIN SMART</p>
              <span className="brand-line"></span>
            </div>

            {/* CARD LOGIN */}
            <IonCard className="login-card">
              <IonCardContent>

                {/* LOGO SEKOLAH */}
                <div className="school-logo-wrapper">
                  <img
                    src={logoSMK}
                    alt="Logo SMKN 1 Beringin"
                    className="school-logo"
                  />
                </div>

                {/* JUDUL */}
                <div className="login-heading">
                  <span className="login-subtitle">
                    SISTEM INFORMASI SEKOLAH
                  </span>

                  <h1>Selamat Datang</h1>

                  <p>
                    Masuk ke akun Beringin Smart untuk
                    mengakses informasi sarana dan prasarana sekolah.
                  </p>
                </div>

                <div className="login-divider"></div>

                {/* EMAIL */}
                <div className="login-field">
                  <IonItem className="login-item" lines="none">
                    <IonLabel position="stacked">
                      Email
                    </IonLabel>

                    <IonInput
                      type="email"
                      value={email}
                      onIonInput={(e) =>
                        setEmail(String(e.detail.value ?? ''))
                      }
                      placeholder="Masukkan email"
                      autocomplete="email"
                      inputmode="email"
                    />
                  </IonItem>
                </div>

                {/* PASSWORD */}
                <div className="login-field">
                  <IonItem className="login-item" lines="none">
                    <IonLabel position="stacked">
                      Password
                    </IonLabel>

                    <IonInput
                      type="password"
                      value={password}
                      onIonInput={(e) =>
                        setPassword(String(e.detail.value ?? ''))
                      }
                      placeholder="Masukkan password"
                      autocomplete="current-password"
                    />
                  </IonItem>
                </div>

                {/* ERROR */}
                {error && (
                  <IonText color="danger">
                    <p className="login-error">
                      {error}
                    </p>
                  </IonText>
                )}

                {/* TOMBOL LOGIN */}
                <IonButton
                  expand="block"
                  className="login-button"
                  onClick={handleLogin}
                  disabled={loading}
                >
                  MASUK KE AKUN
                </IonButton>

                {/* INFORMASI */}
                <div className="login-information">
                  <p>
                    Gunakan akun yang telah terdaftar
                    untuk masuk ke sistem.
                  </p>
                </div>

                {/* FOOTER */}
                <div className="login-footer">
                  <p>BERINGIN SMART</p>
                  <span>
                    Sistem Informasi Sarana dan Prasarana Sekolah
                  </span>
                  <small>SMKN 1 Beringin © 2026</small>
                </div>

              </IonCardContent>
            </IonCard>

          </div>

        </div>

        <IonLoading
          isOpen={loading}
          message="Sedang memproses login..."
        />

      </IonContent>
    </IonPage>
  );
};

export default Login;
