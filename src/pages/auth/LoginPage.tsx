
import React, { useEffect, useState } from 'react';
import {
  IonButton,
  IonContent,
  IonInput,
  IonItem,
  IonNote,
  IonPage,
  IonSpinner,
  IonText,
  useIonRouter,
} from '@ionic/react';
import { useAuth } from '../../context/AuthContext';
import { isFirebaseConfigured } from '../../services/firebase';
import { ROLE_HOME } from '../../helpers/constants';
import NovaLogo from '../../components/NovaLogo';

const LoginPage: React.FC = () => {
  const { login, user } = useAuth();
  const router = useIonRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      router.push(ROLE_HOME[user.role], 'root', 'replace');
    }
  }, [user, router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email.trim(), password);
    } catch (err: any) {
      setError('Credenciales invalidas o usuario inexistente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonContent fullscreen className="nova-gradient">
        <div
          style={{
            minHeight: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: 24,
          }}
        >
          <div style={{ marginBottom: 8 }}>
            <NovaLogo size={42} light />
          </div>
          <IonText color="light">
            <p style={{ marginTop: 0, opacity: 0.8 }}>Sistema POS para restaurantes</p>
          </IonText>

          <form
            onSubmit={handleLogin}
            className="nova-card"
            style={{ width: '100%', maxWidth: 380, padding: 22, marginTop: 16 }}
          >
            <h2 style={{ marginTop: 0, fontWeight: 800 }}>Iniciar sesion</h2>

            {!isFirebaseConfigured && (
              <IonNote color="danger" style={{ display: 'block', marginBottom: 12 }}>
                Configura las credenciales de Firebase en el archivo .env para habilitar el acceso.
              </IonNote>
            )}

            <IonItem lines="full">
              <IonInput
                label="Correo"
                labelPlacement="floating"
                type="email"
                value={email}
                onIonInput={(e) => setEmail(e.detail.value ?? '')}
                required
              />
            </IonItem>
            <IonItem lines="full">
              <IonInput
                label="Contrasena"
                labelPlacement="floating"
                type="password"
                value={password}
                onIonInput={(e) => setPassword(e.detail.value ?? '')}
                required
              />
            </IonItem>

            {error && (
              <IonNote color="danger" style={{ display: 'block', margin: '12px 0' }}>
                {error}
              </IonNote>
            )}

            <IonButton
              expand="block"
              type="submit"
              color="primary"
              disabled={loading}
              style={{ marginTop: 18 }}
            >
              {loading ? <IonSpinner name="dots" /> : 'Entrar'}
            </IonButton>

            <IonButton
              expand="block"
              fill="clear"
              color="dark"
              routerLink="/register"
              style={{ marginTop: 8 }}
            >
              Crear cuenta nueva
            </IonButton>
          </form>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default LoginPage;
