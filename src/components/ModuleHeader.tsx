
import React from 'react';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonHeader,
  IonIcon,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { logOutOutline } from 'ionicons/icons';
import { useAuth } from '../context/AuthContext';

interface ModuleHeaderProps {
  title: string;
  defaultBackHref?: string;
  color?: string;
  endSlot?: React.ReactNode;
}

const ModuleHeader: React.FC<ModuleHeaderProps> = ({
  title,
  defaultBackHref,
  color = 'dark',
  endSlot,
}) => {
  const { logout } = useAuth();

  return (
    <IonHeader>
      <IonToolbar color={color}>
        {defaultBackHref && (
          <IonButtons slot="start">
            <IonBackButton defaultHref={defaultBackHref} />
          </IonButtons>
        )}
        <IonTitle>{title}</IonTitle>
        <IonButtons slot="end">
          {endSlot}
          <IonButton onClick={() => logout()} title="Cerrar sesion">
            <IonIcon slot="icon-only" icon={logOutOutline} />
          </IonButton>
        </IonButtons>
      </IonToolbar>
    </IonHeader>
  );
};

export default ModuleHeader;
