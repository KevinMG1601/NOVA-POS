
import { useEffect, useState } from 'react';
import {
  subscribeKitchenOrders,
  subscribeOrderById,
  subscribeOrders,
} from '../services/orderService';
import type { Order } from '../shared/types';

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeOrders((data) => {
      setOrders(data);
      setLoading(false);
    });
    return unsub;
  }, []);

  return { orders, loading };
}

export function useKitchenOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeKitchenOrders((data) => {
      setOrders(data);
      setLoading(false);
    });
    return unsub;
  }, []);

  return { orders, loading };
}

export function useOrder(orderId: string | null | undefined) {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(Boolean(orderId));

  useEffect(() => {
    if (!orderId) {
      setOrder(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    const unsub = subscribeOrderById(orderId, (data) => {
      setOrder(data);
      setLoading(false);
    });
    return unsub;
  }, [orderId]);

  return { order, loading };
}
