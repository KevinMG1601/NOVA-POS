
import React, { useState } from 'react';
import {
  IonButton,
  IonButtons,
  IonBackButton,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonNote,
  IonPage,
  IonSelect,
  IonSelectOption,
  IonSpinner,
  IonTitle,
  IonToolbar,
  useIonRouter,
} from '@ionic/react';
import { useAuth } from '../../context/AuthContext';
import { ROLE_HOME, ROLE_LABEL } from '../../helpers/constants';
import type { UserRole } from '../../shared/types';

const RegisterPage: React.FC = () => {
  const { register } = useAuth();
  const router = useIonRouter();
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('mesero');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) {
      setError('La contrasena debe tener al menos 6 caracteres.');
      return;
    }
    setLoading(true);
    try {
      await register(nombre.trim(), email.trim(), password, role);
      router.push(ROLE_HOME[role], 'root', 'replace');
    } catch (err: any) {
      setError('No se pudo crear la cuenta. Verifica el correo o intenta mas tarde.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="dark">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/login" />
          </IonButtons>
          <IonTitle>Crear cuenta</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <form
          onSubmit={handleRegister}
          className="nova-card"
          style={{ maxWidth: 420, margin: '24px auto', padding: 22 }}
        >
          <IonItem lines="full">
            <IonInput
              label="Nombre completo"
              labelPlacement="floating"
              value={nombre}
              onIonInput={(e) => setNombre(e.detail.value ?? '')}
              required
            />
          </IonItem>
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
          <IonItem lines="full">
            <IonSelect
              label="Rol"
              labelPlacement="floating"
              value={role}
              onIonChange={(e) => setRole(e.detail.value)}
            >
              {(Object.keys(ROLE_LABEL) as UserRole[]).map((r) => (
                <IonSelectOption key={r} value={r}>
                  {ROLE_LABEL[r]}
                </IonSelectOption>
              ))}
            </IonSelect>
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
            {loading ? <IonSpinner name="dots" /> : 'Registrarme'}
          </IonButton>
        </form>
      </IonContent>
    </IonPage>
  );
};

export default RegisterPage;
