
import React, { useEffect, useMemo, useState } from 'react';
import {
  IonButton,
  IonContent,
  IonFooter,
  IonIcon,
  IonList,
  IonListHeader,
  IonPage,
  IonSegment,
  IonSegmentButton,
  IonSpinner,
  IonText,
  IonToolbar,
  useIonRouter,
  useIonToast,
} from '@ionic/react';
import { useParams } from 'react-router-dom';
import { paperPlaneOutline } from 'ionicons/icons';
import { useAuth } from '../../context/AuthContext';
import { useTables } from '../../hooks/useTables';
import { useProducts } from '../../hooks/useProducts';
import { useOrder } from '../../hooks/useOrders';
import {
  createOrder,
  sendOrderToKitchen,
  updateOrderItems,
} from '../../services/orderService';
import { updateTableStatus } from '../../services/tableService';
import {
  CATEGORY_LABEL,
  CATEGORY_ORDER,
} from '../../helpers/constants';
import { calcOrderTotal, formatCurrency } from '../../helpers/formatters';
import ModuleHeader from '../../components/ModuleHeader';
import ProductCard from '../../components/ProductCard';
import OrderItemRow from '../../components/OrderItemRow';
import OrderStatusBadge from '../../components/OrderStatusBadge';
import type { OrderItem, Product, ProductCategory } from '../../shared/types';

const OrderPage: React.FC = () => {
  const { tableId } = useParams<{ tableId: string }>();
  const { user } = useAuth();
  const router = useIonRouter();
  const [presentToast] = useIonToast();

  const { tables } = useTables();
  const { products, loading: loadingProducts } = useProducts();
  const table = tables.find((t) => t.id === tableId);
  const { order } = useOrder(table?.pedidoActivoId);

  const [items, setItems] = useState<OrderItem[]>([]);
  const [categoria, setCategoria] = useState<ProductCategory>('platos');
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    if (order) {
      setItems(order.items);
    }
  }, [order?.id]);

  const productosFiltrados = useMemo(
    () => products.filter((p) => p.categoria === categoria),
    [products, categoria]
  );

  const total = calcOrderTotal(items);

  const agregarProducto = (product: Product) => {
    setItems((prev) => {
      const existente = prev.find((i) => i.productId === product.id);
      if (existente) {
        return prev.map((i) =>
          i.productId === product.id ? { ...i, cantidad: i.cantidad + 1 } : i
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          nombre: product.nombre,
          precio: product.precio,
          cantidad: 1,
        },
      ];
    });
  };

  const cambiarCantidad = (item: OrderItem, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) =>
          i.productId === item.productId ? { ...i, cantidad: i.cantidad + delta } : i
        )
        .filter((i) => i.cantidad > 0)
    );
  };

  const quitarItem = (item: OrderItem) => {
    setItems((prev) => prev.filter((i) => i.productId !== item.productId));
  };

  const enviarComanda = () => {
    if (!user || !table || items.length === 0) return;
    setEnviando(true);
    try {
      const orderId = table.pedidoActivoId ?? null;
      if (orderId && order) {
        updateOrderItems(orderId, items);
        sendOrderToKitchen(orderId);
      } else {
        const nuevoId = createOrder({
          mesaId: table.id,
          mesaNumero: table.numero,
          meseroId: user.uid,
          meseroNombre: user.nombre,
          items,
          estado: 'pendiente',
          enviadoCocina: true,
          pagado: false,
        });
        updateTableStatus(table.id, 'ocupada', nuevoId);
      }
      presentToast({
        message: navigator.onLine
          ? 'Comanda enviada a cocina'
          : 'Comanda guardada sin conexion, se enviara al reconectar',
        duration: 1800,
        color: navigator.onLine ? 'success' : 'warning',
      });
      router.push('/mesero', 'back', 'pop');
    } catch (err) {
      presentToast({ message: 'Error al enviar la comanda.', duration: 2000, color: 'danger' });
    } finally {
      setEnviando(false);
    }
  };

  if (!table) {
    return (
      <IonPage>
        <ModuleHeader title="Pedido" defaultBackHref="/mesero" />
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
        defaultBackHref="/mesero"
        endSlot={order && order.enviadoCocina ? <OrderStatusBadge status={order.estado} /> : undefined}
      />
      <IonContent>
        
        <IonSegment
          value={categoria}
          scrollable
          onIonChange={(e) => setCategoria(e.detail.value as ProductCategory)}
        >
          {CATEGORY_ORDER.map((c) => (
            <IonSegmentButton key={c} value={c}>
              {CATEGORY_LABEL[c]}
            </IonSegmentButton>
          ))}
        </IonSegment>

        
        {loadingProducts ? (
          <div className="nova-empty">
            <IonSpinner name="crescent" color="primary" />
          </div>
        ) : (
          <div className="nova-grid">
            {productosFiltrados.map((p) => (
              <ProductCard key={p.id} product={p} onAdd={agregarProducto} />
            ))}
          </div>
        )}

        
        <IonList>
          <IonListHeader>
            <IonText>
              <h2 style={{ fontWeight: 800 }}>Pedido actual</h2>
            </IonText>
          </IonListHeader>
          {items.length === 0 ? (
            <p className="nova-empty">Agrega productos del menu para iniciar el pedido.</p>
          ) : (
            items.map((item) => (
              <OrderItemRow
                key={item.productId}
                item={item}
                onIncrease={(i) => cambiarCantidad(i, 1)}
                onDecrease={(i) => cambiarCantidad(i, -1)}
                onRemove={quitarItem}
              />
            ))
          )}
        </IonList>
        <div style={{ height: 90 }} />
      </IonContent>

      
      <IonFooter>
        <IonToolbar color="dark">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '6px 14px',
              gap: 12,
            }}
          >
            <div>
              <span style={{ fontSize: 12, opacity: 0.7 }}>Total</span>
              <div style={{ fontSize: 22, fontWeight: 800 }}>{formatCurrency(total)}</div>
            </div>
            <IonButton
              color="primary"
              onClick={enviarComanda}
              disabled={items.length === 0 || enviando}
            >
              {enviando ? (
                <IonSpinner name="dots" />
              ) : (
                <>
                  <IonIcon slot="start" icon={paperPlaneOutline} />
                  Enviar a cocina
                </>
              )}
            </IonButton>
          </div>
        </IonToolbar>
      </IonFooter>
    </IonPage>
  );
};

export default OrderPage;
