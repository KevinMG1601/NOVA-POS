
import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, COLLECTIONS } from './firebase';
import type { Order, OrderItem, OrderStatus } from '../shared/types';
import { calcOrderTotal } from '../helpers/formatters';
import { fireWrite } from '../helpers/offline';

export function subscribeOrders(callback: (orders: Order[]) => void): () => void {
  const q = query(collection(db, COLLECTIONS.orders), orderBy('creadoEn', 'desc'));
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Order));
  });
}

export function subscribeKitchenOrders(
  callback: (orders: Order[]) => void
): () => void {
  const q = query(
    collection(db, COLLECTIONS.orders),
    where('enviadoCocina', '==', true)
  );
  return onSnapshot(q, (snap) => {
    const orders = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }) as Order)
      .filter((o) => o.estado !== 'entregado')
      .sort((a, b) => a.creadoEn - b.creadoEn);
    callback(orders);
  });
}

export function subscribeOrderById(
  orderId: string,
  callback: (order: Order | null) => void
): () => void {
  return onSnapshot(doc(db, COLLECTIONS.orders, orderId), (snap) => {
    callback(snap.exists() ? ({ id: snap.id, ...snap.data() } as Order) : null);
  });
}

export function createOrder(
  data: Omit<Order, 'id' | 'total' | 'creadoEn' | 'actualizadoEn'>
): string {
  const now = Date.now();
  const ref = doc(collection(db, COLLECTIONS.orders));
  fireWrite(
    setDoc(ref, {
      ...data,
      total: calcOrderTotal(data.items),
      creadoEn: now,
      actualizadoEn: now,
    })
  );
  return ref.id;
}

export function updateOrderItems(orderId: string, items: OrderItem[]): void {
  fireWrite(
    updateDoc(doc(db, COLLECTIONS.orders, orderId), {
      items,
      total: calcOrderTotal(items),
      actualizadoEn: Date.now(),
    })
  );
}

export function sendOrderToKitchen(orderId: string): void {
  fireWrite(
    updateDoc(doc(db, COLLECTIONS.orders, orderId), {
      enviadoCocina: true,
      estado: 'pendiente',
      actualizadoEn: Date.now(),
    })
  );
}

export function updateOrderStatus(orderId: string, estado: OrderStatus): void {
  fireWrite(
    updateDoc(doc(db, COLLECTIONS.orders, orderId), {
      estado,
      actualizadoEn: Date.now(),
    })
  );
}

export function markOrderPaid(orderId: string): void {
  fireWrite(
    updateDoc(doc(db, COLLECTIONS.orders, orderId), {
      pagado: true,
      estado: 'entregado',
      actualizadoEn: Date.now(),
    })
  );
}
