
import React, { useState } from 'react';
import {
  IonButton,
  IonContent,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonNote,
  IonPage,
  IonSegment,
  IonSegmentButton,
  IonSpinner,
  IonText,
  useIonAlert,
  useIonRouter,
  useIonToast,
} from '@ionic/react';
import { useParams } from 'react-router-dom';
import { cashOutline, closeCircleOutline } from 'ionicons/icons';
import { useAuth } from '../../context/AuthContext';
import { useTables } from '../../hooks/useTables';
import { useOrder } from '../../hooks/useOrders';
import { markOrderPaid } from '../../services/orderService';
import { registerSale } from '../../services/salesService';
import { updateTableStatus } from '../../services/tableService';
import { formatCurrency, formatTime } from '../../helpers/formatters';
import ModuleHeader from '../../components/ModuleHeader';
import OrderItemRow from '../../components/OrderItemRow';
import OrderStatusBadge from '../../components/OrderStatusBadge';
import type { PaymentMethod } from '../../shared/types';

const TableDetailPage: React.FC = () => {
  const { tableId } = useParams<{ tableId: string }>();
  const { user } = useAuth();
  const router = useIonRouter();
  const [presentToast] = useIonToast();
  const [presentAlert] = useIonAlert();

  const { tables } = useTables();
  const table = tables.find((t) => t.id === tableId);
  const { order, loading } = useOrder(table?.pedidoActivoId);

  const [metodoPago, setMetodoPago] = useState<PaymentMethod>('efectivo');
  const [procesando, setProcesando] = useState(false);

  const cobrarYcerrar = () => {
    if (!user || !table || !order) return;
    setProcesando(true);
    try {
      registerSale({
        orderId: order.id,
        mesaNumero: order.mesaNumero,
        meseroNombre: order.meseroNombre,
        cajeroId: user.uid,
        cajeroNombre: user.nombre,
        metodoPago,
        total: order.total,
        items: order.items,
      });
      markOrderPaid(order.id);
      updateTableStatus(table.id, 'libre', null);
      presentToast({
        message: navigator.onLine
          ? 'Cuenta cobrada y mesa cerrada'
          : 'Cobro guardado sin conexion, se sincronizara al reconectar',
        duration: 1800,
        color: navigator.onLine ? 'success' : 'warning',
      });
      router.push('/caja', 'back', 'pop');
    } catch (err) {
      presentToast({ message: 'No se pudo procesar el cobro.', duration: 2000, color: 'danger' });
    } finally {
      setProcesando(false);
    }
  };

  const confirmarCobro = () => {
    presentAlert({
      header: 'Confirmar cobro',
      message: `Cobrar ${formatCurrency(order?.total ?? 0)} en ${metodoPago}?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Cobrar', handler: cobrarYcerrar },
      ],
    });
  };

  const marcarPorCobrar = () => {
    if (!table) return;
    updateTableStatus(table.id, 'por_cobrar');
    presentToast({ message: 'Mesa marcada por cobrar.', duration: 1400, color: 'warning' });
  };

  if (!table) {
    return (
      <IonPage>
        <ModuleHeader title="Detalle" defaultBackHref="/caja" />
        <IonContent>
          <div className="nova-empty">
            <IonSpinner name="crescent" color="primary" />
          </div>
        </IonContent>
      </IonPage>
    );
  }

  return (
    <IonPage>
      <ModuleHeader
        title={`Mesa ${table.numero}`}
        defaultBackHref="/caja"
        endSlot={order ? <OrderStatusBadge status={order.estado} /> : undefined}
      />
      <IonContent>
        {loading ? (
          <div className="nova-empty">
            <IonSpinner name="crescent" color="primary" />
          </div>
        ) : !order || order.items.length === 0 ? (
          <div className="nova-empty">
            <p>Esta mesa no tiene pedidos activos.</p>
            <IonButton fill="outline" routerLink="/caja">
              Volver a mesas
            </IonButton>
          </div>
        ) : (
          <>
            <div style={{ padding: '14px 16px 0' }}>
              <IonText color="medium">
                <p style={{ margin: 0 }}>
                  Atendida por {order.meseroNombre} · {formatTime(order.creadoEn)}
                </p>
              </IonText>
            </div>

            <IonList>
              <IonListHeader>
                <IonText>
                  <h2 style={{ fontWeight: 800 }}>Detalle del pedido</h2>
                </IonText>
              </IonListHeader>
              {order.items.map((item) => (
                <OrderItemRow key={item.productId} item={item} readOnly />
              ))}
              <IonItem lines="none">
                <IonLabel>
                  <h2 style={{ fontWeight: 800 }}>Total</h2>
                </IonLabel>
                <IonNote slot="end" color="dark" style={{ fontSize: 20, fontWeight: 800 }}>
                  {formatCurrency(order.total)}
                </IonNote>
              </IonItem>
            </IonList>

            <div style={{ padding: '6px 16px' }}>
              <IonText>
                <h3 style={{ fontWeight: 700 }}>Metodo de pago</h3>
              </IonText>
              <IonSegment
                value={metodoPago}
                onIonChange={(e) => setMetodoPago(e.detail.value as PaymentMethod)}
              >
                <IonSegmentButton value="efectivo">Efectivo</IonSegmentButton>
                <IonSegmentButton value="tarjeta">Tarjeta</IonSegmentButton>
                <IonSegmentButton value="transferencia">Transfer.</IonSegmentButton>
              </IonSegment>
            </div>

            <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <IonButton
                expand="block"
                color="success"
                onClick={confirmarCobro}
                disabled={procesando}
              >
                {procesando ? (
                  <IonSpinner name="dots" />
                ) : (
                  <>
                    <IonIcon slot="start" icon={cashOutline} />
                    Cobrar y cerrar mesa
                  </>
                )}
              </IonButton>
              {table.estado !== 'por_cobrar' && (
                <IonButton expand="block" fill="outline" color="warning" onClick={marcarPorCobrar}>
                  <IonIcon slot="start" icon={closeCircleOutline} />
                  Marcar por cobrar
                </IonButton>
              )}
            </div>
          </>
        )}
      </IonContent>
    </IonPage>
  );
};

export default TableDetailPage;
