
import type { OrderStatus, TableStatus, UserRole, ProductCategory } from '../shared/types';

export const ORDER_STATUS_LABEL: Record<OrderStatus, string> = {
  pendiente: 'Pendiente',
  en_preparacion: 'En preparacion',
  listo: 'Listo',
  entregado: 'Entregado',
};

export const ORDER_STATUS_COLOR: Record<OrderStatus, string> = {
  pendiente: 'medium',
  en_preparacion: 'warning',
  listo: 'success',
  entregado: 'tertiary',
};

export const TABLE_STATUS_LABEL: Record<TableStatus, string> = {
  libre: 'Libre',
  ocupada: 'Ocupada',
  por_cobrar: 'Por cobrar',
};

export const TABLE_STATUS_COLOR: Record<TableStatus, string> = {
  libre: 'success',
  ocupada: 'warning',
  por_cobrar: 'danger',
};

export const ROLE_LABEL: Record<UserRole, string> = {
  mesero: 'Mesero',
  caja: 'Caja',
  cocina: 'Cocina',
  administrador: 'Administrador',
};

export const CATEGORY_LABEL: Record<ProductCategory, string> = {
  entradas: 'Entradas',
  platos: 'Platos fuertes',
  bebidas: 'Bebidas',
  postres: 'Postres',
};

export const CATEGORY_ORDER: ProductCategory[] = [
  'entradas',
  'platos',
  'bebidas',
  'postres',
];

export const ROLE_HOME: Record<UserRole, string> = {
  mesero: '/mesero',
  caja: '/caja',
  cocina: '/cocina',
  administrador: '/home',
};
