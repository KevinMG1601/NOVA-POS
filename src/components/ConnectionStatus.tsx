import React, { useEffect, useRef, useState } from 'react';
import { IonIcon } from '@ionic/react';
import { cloudDoneOutline, cloudOfflineOutline } from 'ionicons/icons';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

const ConnectionStatus: React.FC = () => {
  const online = useOnlineStatus();
  const [visible, setVisible] = useState(false);
  const wasOffline = useRef(false);

  useEffect(() => {
    if (!online) {
      wasOffline.current = true;
      setVisible(true);
      return;
    }
    if (wasOffline.current) {
      setVisible(true);
      const t = setTimeout(() => setVisible(false), 3000);
      return () => clearTimeout(t);
    }
  }, [online]);

  if (!visible) return null;

  const offline = !online;
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 99999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        padding: '8px 12px',
        fontSize: 13,
        fontWeight: 600,
        color: '#fff',
        background: offline ? 'var(--ion-color-warning)' : 'var(--ion-color-success)',
        boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
      }}
    >
      <IonIcon icon={offline ? cloudOfflineOutline : cloudDoneOutline} />
      {offline
        ? 'Sin conexion. Los cambios se guardan y se sincronizaran al reconectar.'
        : 'Conexion restablecida. Datos sincronizados.'}
    </div>
  );
};

export default ConnectionStatus;
