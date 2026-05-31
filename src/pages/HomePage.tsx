
import React, { useState } from 'react';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonContent,
  IonIcon,
  IonPage,
  IonSpinner,
  IonText,
  useIonToast,
} from '@ionic/react';
import {
  cashOutline,
  cloudUploadOutline,
  flameOutline,
  restaurantOutline,
} from 'ionicons/icons';
import { useAuth } from '../context/AuthContext';
import { ROLE_LABEL } from '../helpers/constants';
import { seedDatabase } from '../services/seedService';
import ModuleHeader from '../components/ModuleHeader';
import type { UserRole } from '../shared/types';

interface ModuleDef {
  key: UserRole;
  titulo: string;
  descripcion: string;
  icon: string;
  ruta: string;
  color: string;
}

const MODULES: ModuleDef[] = [
  {
    key: 'mesero',
    titulo: 'Mesero',
    descripcion: 'Toma pedidos y envia comandas a cocina.',
    icon: restaurantOutline,
    ruta: '/mesero',
    color: 'primary',
  },
  {
    key: 'caja',
    titulo: 'Caja',
    descripcion: 'Cobra cuentas, cierra mesas y registra ventas.',
    icon: cashOutline,
    ruta: '/caja',
    color: 'success',
  },
  {
    key: 'cocina',
    titulo: 'Cocina',
    descripcion: 'Visualiza pedidos en tiempo real y actualiza estados.',
    icon: flameOutline,
    ruta: '/cocina',
    color: 'danger',
  },
];

const HomePage: React.FC = () => {
  const { user } = useAuth();
  const [presentToast] = useIonToast();
  const [seeding, setSeeding] = useState(false);
  if (!user) return null;

  const visibles =
    user.role === 'administrador'
      ? MODULES
      : MODULES.filter((m) => m.key === user.role);

  const cargarDatos = async () => {
    setSeeding(true);
    try {
      await seedDatabase();
      presentToast({ message: 'Datos de ejemplo cargados ✅', duration: 1800, color: 'success' });
    } catch (err) {
      presentToast({ message: 'No se pudieron cargar los datos.', duration: 2000, color: 'danger' });
    } finally {
      setSeeding(false);
    }
  };

  return (
    <IonPage>
      <ModuleHeader title="NOVA POS" />
      <IonContent>
        <div style={{ padding: '20px 16px 4px' }}>
          <IonText>
            <h1 style={{ margin: 0, fontWeight: 800 }}>Hola, {user.nombre} 👋</h1>
            <p style={{ color: 'var(--ion-color-medium)', marginTop: 4 }}>
              Rol: {ROLE_LABEL[user.role]}
            </p>
          </IonText>
        </div>

        <div style={{ padding: 12, maxWidth: 760, margin: '0 auto' }}>
          {visibles.map((m) => (
            <IonCard
              key={m.key}
              className="nova-card nova-pressable"
              routerLink={m.ruta}
              style={{ margin: '12px 4px', borderLeft: `6px solid var(--ion-color-${m.color})` }}
            >
              <IonCardContent
                style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 20 }}
              >
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 16,
                    display: 'grid',
                    placeItems: 'center',
                    background: `var(--ion-color-${m.color})`,
                  }}
                >
                  <IonIcon
                    icon={m.icon}
                    style={{ fontSize: 30, color: `var(--ion-color-${m.color}-contrast)` }}
                  />
                </div>
                <div>
                  <h2 style={{ margin: 0, fontWeight: 800 }}>Modulo {m.titulo}</h2>
                  <p style={{ margin: '4px 0 0', color: 'var(--ion-color-medium)', fontSize: 14 }}>
                    {m.descripcion}
                  </p>
                </div>
              </IonCardContent>
            </IonCard>
          ))}

          {user.role === 'administrador' && (
            <div style={{ padding: '8px 4px 28px' }}>
              <IonButton expand="block" fill="outline" color="dark" onClick={cargarDatos} disabled={seeding}>
                {seeding ? (
                  <IonSpinner name="dots" />
                ) : (
                  <>
                    <IonIcon slot="start" icon={cloudUploadOutline} />
                    Cargar datos de ejemplo (mesas y menu)
                  </>
                )}
              </IonButton>
            </div>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default HomePage;
