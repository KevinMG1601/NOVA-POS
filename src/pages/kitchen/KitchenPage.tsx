
import React from 'react';
import {
  IonBadge,
  IonButton,
  IonContent,
  IonIcon,
  IonPage,
  IonSpinner,
} from '@ionic/react';
import { checkmarkDoneOutline, flameOutline, timeOutline } from 'ionicons/icons';
import { useKitchenOrders } from '../../hooks/useOrders';
import { updateOrderStatus } from '../../services/orderService';
import { ORDER_STATUS_LABEL } from '../../helpers/constants';
import { formatTime, minutesSince } from '../../helpers/formatters';
import ModuleHeader from '../../components/ModuleHeader';
import type { Order, OrderStatus } from '../../shared/types';

const CARD_ACCENT: Record<OrderStatus, string> = {
  pendiente: 'var(--ion-color-medium)',
  en_preparacion: 'var(--ion-color-warning)',
  listo: 'var(--ion-color-success)',
  entregado: 'var(--ion-color-tertiary)',
};

const NEXT_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  pendiente: 'en_preparacion',
  en_preparacion: 'listo',
};

const NEXT_LABEL: Partial<Record<OrderStatus, string>> = {
  pendiente: 'Empezar a preparar',
  en_preparacion: 'Marcar como listo',
};

const KitchenOrderCard: React.FC<{ order: Order }> = ({ order }) => {
  const siguiente = NEXT_STATUS[order.estado];
  const minutos = minutesSince(order.creadoEn);
  const demorado = minutos >= 15 && order.estado !== 'listo';

  return (
    <div
      style={{
        background: '#1a1a1a',
        color: '#fff',
        borderRadius: 16,
        borderTop: `6px solid ${CARD_ACCENT[order.estado]}`,
        boxShadow: '0 8px 30px rgba(0,0,0,0.4)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      <div style={{ padding: '14px 16px', display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 13, opacity: 0.6 }}>Mesa</div>
          <div style={{ fontSize: 30, fontWeight: 800, lineHeight: 1 }}>{order.mesaNumero}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end' }}>
            <IonIcon icon={timeOutline} />
            <span>{formatTime(order.creadoEn)}</span>
          </div>
          <IonBadge color={demorado ? 'danger' : 'medium'} style={{ marginTop: 6 }}>
            {minutos} min
          </IonBadge>
        </div>
      </div>

      <div style={{ padding: '0 16px 12px', flex: 1 }}>
        <div style={{ fontSize: 12, opacity: 0.6, marginBottom: 6 }}>
          Mesero: {order.meseroNombre}
        </div>
        {order.items.map((item) => (
          <div
            key={item.productId}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '8px 0',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
              fontSize: 17,
            }}
          >
            <span>{item.nombre}</span>
            <span style={{ fontWeight: 800, color: 'var(--ion-color-primary)' }}>
              x{item.cantidad}
            </span>
          </div>
        ))}
      </div>

      <div style={{ padding: 12 }}>
        <div
          style={{
            textAlign: 'center',
            marginBottom: 8,
            fontWeight: 700,
            color: CARD_ACCENT[order.estado],
          }}
        >
          {ORDER_STATUS_LABEL[order.estado]}
        </div>
        {siguiente ? (
          <IonButton
            expand="block"
            color={order.estado === 'pendiente' ? 'warning' : 'success'}
            onClick={() => updateOrderStatus(order.id, siguiente)}
          >
            <IonIcon
              slot="start"
              icon={order.estado === 'pendiente' ? flameOutline : checkmarkDoneOutline}
            />
            {NEXT_LABEL[order.estado]}
          </IonButton>
        ) : (
          <IonButton expand="block" fill="outline" color="light" disabled>
            Listo para entregar
          </IonButton>
        )}
      </div>
    </div>
  );
};

const KitchenPage: React.FC = () => {
  const { orders, loading } = useKitchenOrders();

  return (
    <IonPage>
      <ModuleHeader title="Cocina · Comandas en vivo" defaultBackHref="/home" />
      <IonContent className="kitchen-bg">
        {loading ? (
          <div className="nova-empty">
            <IonSpinner name="crescent" color="primary" />
          </div>
        ) : orders.length === 0 ? (
          <div className="nova-empty" style={{ color: '#fff' }}>
            <IonIcon icon={flameOutline} style={{ fontSize: 56, opacity: 0.5 }} />
            <h2>No hay comandas pendientes</h2>
            <p style={{ opacity: 0.6 }}>Las nuevas comandas apareceran aqui en tiempo real.</p>
          </div>
        ) : (
          <div className="kitchen-grid">
            {orders.map((order) => (
              <KitchenOrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </IonContent>
    </IonPage>
  );
};

export default KitchenPage;
