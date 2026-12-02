import { Navigate, Route } from 'react-router-dom';
import {
  IonApp,
  IonRouterOutlet,
  setupIonicReact,
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';

import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Detail from './pages/Detail';
import LaporanPage from './pages/Laporan';
import Admin from './pages/Admin';
import Siswa from './pages/Siswa';

import { LaporanProvider } from './context/LaporanContext';

// Core CSS Ionic
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';
import './theme/variables.css';

setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    <LaporanProvider>
      <IonReactRouter>
        <IonRouterOutlet>

          {/* Halaman Login */}
          <Route
            path="/login"
            element={<Login />}
          />

          {/* Halaman Register */}
          <Route
            path="/register"
            element={<Register />}
          />

          {/* Dashboard umum */}
          <Route
            path="/home"
            element={<Home />}
          />

          {/* Detail laporan */}
          <Route
            path="/detail/:id"
            element={<Detail />}
          />

          {/* Daftar laporan */}
          <Route
            path="/laporan"
            element={<LaporanPage />}
          />

          {/* Dashboard Admin */}
          <Route
            path="/admin"
            element={<Admin />}
          />

          {/* Dashboard Siswa */}
          <Route
            path="/siswa"
            element={<Siswa />}
          />

          {/* Halaman awal langsung ke Login */}
          <Route
            path="/"
            element={<Navigate to="/login" replace />}
          />

        </IonRouterOutlet>
      </IonReactRouter>
    </LaporanProvider>
  </IonApp>
);

export default App;
