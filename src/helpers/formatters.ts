
import type { OrderItem } from '../shared/types';

export function formatCurrency(value: number, currency = 'COP'): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(value || 0);
}

export function formatTime(timestamp: number): string {
  return new Date(timestamp).toLocaleTimeString('es-CO', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString('es-CO', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export function calcOrderTotal(items: OrderItem[]): number {
  return items.reduce((sum, item) => sum + item.precio * item.cantidad, 0);
}

export function countItems(items: OrderItem[]): number {
  return items.reduce((sum, item) => sum + item.cantidad, 0);
}

export function minutesSince(timestamp: number): number {
  return Math.floor((Date.now() - timestamp) / 60000);
}

export function isToday(timestamp: number): boolean {
  const d = new Date(timestamp);
  const now = new Date();
  return (
    d.getDate() === now.getDate() &&
    d.getMonth() === now.getMonth() &&
    d.getFullYear() === now.getFullYear()
  );
}
