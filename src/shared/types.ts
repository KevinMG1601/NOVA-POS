

export type UserRole = 'mesero' | 'caja' | 'cocina' | 'administrador';

export interface AppUser {
  uid: string;
  nombre: string;
  email: string;
  role: UserRole;
  creadoEn?: number;
}

export type TableStatus = 'libre' | 'ocupada' | 'por_cobrar';

export interface RestaurantTable {
  id: string;
  numero: number;
  nombre: string;
  capacidad: number;
  zona?: string;
  estado: TableStatus;
  
  pedidoActivoId?: string | null;
}

export type ProductCategory = 'entradas' | 'platos' | 'bebidas' | 'postres';

export interface Product {
  id: string;
  nombre: string;
  descripcion?: string;
  precio: number;
  categoria: ProductCategory;
  disponible: boolean;
  emoji?: string;
}

export type OrderStatus = 'pendiente' | 'en_preparacion' | 'listo' | 'entregado';

export interface OrderItem {
  productId: string;
  nombre: string;
  precio: number;
  cantidad: number;
  notas?: string;
}

export interface Order {
  id: string;
  mesaId: string;
  mesaNumero: number;
  meseroId: string;
  meseroNombre: string;
  items: OrderItem[];
  estado: OrderStatus;
  total: number;
  
  enviadoCocina: boolean;
  pagado: boolean;
  creadoEn: number;
  actualizadoEn: number;
}

export type PaymentMethod = 'efectivo' | 'tarjeta' | 'transferencia';

export interface Sale {
  id: string;
  orderId: string;
  mesaNumero: number;
  meseroNombre: string;
  cajeroId: string;
  cajeroNombre: string;
  metodoPago: PaymentMethod;
  total: number;
  items: OrderItem[];
  creadoEn: number;
}
