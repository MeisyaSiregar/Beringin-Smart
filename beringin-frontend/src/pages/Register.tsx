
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
import logoSMK from '../assets/img/logo-smkn1-beringin.png';

import './Login.css';
import './Register.css';

const Register: React.FC = () => {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setError('');

    if (
      !name.trim() ||
      !email.trim() ||
      !password ||
      !passwordConfirmation
    ) {
      setError('Semua data wajib diisi.');
      return;
    }

    if (password.length < 8) {
      setError('Password minimal 8 karakter.');
      return;
    }

    if (password !== passwordConfirmation) {
      setError('Konfirmasi password tidak cocok.');
      return;
    }

    try {
      setLoading(true);

      const response = await api.post('/register', {
        name: name.trim(),
        email: email.trim(),
        password,
        password_confirmation: passwordConfirmation,
      });

      const { token, user } = response.data;

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('role', user.role);

      navigate('/siswa', { replace: true });

    } catch (err: any) {
      console.error(
        'ERROR REGISTRASI:',
        err.response?.data || err.message
      );

      const errors = err.response?.data?.errors;

      setError(
        errors
          ? Object.values(errors).flat().join(' ')
          : err.response?.data?.message ||
            'Registrasi gagal. Periksa koneksi server.'
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonContent className="login-page register-page">

        <div className="login-wrapper">

          <IonCard className="login-card register-card">
            <IonCardContent>

              {/* LOGO BERINGIN SMART */}
              <div className="bs-brand">
                <div className="bs-logo">BS</div>

                <div className="bs-brand-name">
                  BERINGIN <span>SMART</span>
                </div>
              </div>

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
                <h1>Buat Akun Baru</h1>

                <p>
                  Daftarkan akun untuk menggunakan
                  sistem informasi sarana dan prasarana
                </p>

                <span>SMKN 1 Beringin</span>
              </div>

              {/* NAMA */}
              <div className="login-field">
                <IonItem className="login-item" lines="none">
                  <IonLabel position="stacked">
                    Nama Lengkap
                  </IonLabel>

                  <IonInput
                    type="text"
                    value={name}
                    onIonInput={(e) =>
                      setName(String(e.detail.value ?? ''))
                    }
                    placeholder="Masukkan nama lengkap"
                    autocomplete="name"
                  />
                </IonItem>
              </div>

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
                    placeholder="Minimal 8 karakter"
                    autocomplete="new-password"
                  />
                </IonItem>
              </div>

              {/* KONFIRMASI PASSWORD */}
              <div className="login-field">
                <IonItem className="login-item" lines="none">
                  <IonLabel position="stacked">
                    Konfirmasi Password
                  </IonLabel>

                  <IonInput
                    type="password"
                    value={passwordConfirmation}
                    onIonInput={(e) =>
                      setPasswordConfirmation(
                        String(e.detail.value ?? '')
                      )
                    }
                    placeholder="Ulangi password"
                    autocomplete="new-password"
                  />
                </IonItem>
              </div>

              {/* PESAN ERROR */}
              {error && (
                <IonText color="danger">
                  <p className="login-error">
                    {error}
                  </p>
                </IonText>
              )}

              {/* TOMBOL DAFTAR */}
              <IonButton
                expand="block"
                className="login-button"
                onClick={handleRegister}
                disabled={loading}
              >
                DAFTAR SEKARANG
              </IonButton>

              {/* KEMBALI KE LOGIN */}
              <div className="register-section">
                <p>Sudah memiliki akun?</p>

                <IonButton
                  fill="clear"
                  className="register-button"
                  onClick={() => navigate('/login')}
                >
                  Kembali ke Login
                </IonButton>
              </div>

              {/* FOOTER */}
              <div className="login-footer">
                <p>Beringin Smart © 2026</p>
                <span>SMKN 1 Beringin</span>
              </div>

            </IonCardContent>
          </IonCard>

        </div>

        <IonLoading
          isOpen={loading}
          message="Mendaftarkan akun..."
        />

      </IonContent>
    </IonPage>
  );
};

export default Register;
