
import type { Product, RestaurantTable } from '../shared/types';

export const SEED_TABLES: RestaurantTable[] = Array.from({ length: 12 }, (_, i) => {
  const numero = i + 1;
  return {
    id: `mesa-${numero}`,
    numero,
    nombre: numero <= 8 ? `Salon ${numero}` : `Terraza ${numero}`,
    capacidad: numero % 3 === 0 ? 6 : 4,
    zona: numero <= 8 ? 'Salon' : 'Terraza',
    estado: 'libre',
    pedidoActivoId: null,
  };
});

export const SEED_PRODUCTS: Product[] = [

  { id: 'p-nachos', nombre: 'Nachos con queso', descripcion: 'Tortilla, queso fundido y guacamole', precio: 18000, categoria: 'entradas', disponible: true, emoji: '🧀' },
  { id: 'p-alitas', nombre: 'Alitas BBQ', descripcion: '8 alitas en salsa de la casa', precio: 24000, categoria: 'entradas', disponible: true, emoji: '🍗' },
  { id: 'p-ensalada', nombre: 'Ensalada Cesar', descripcion: 'Lechuga, crutones y aderezo cesar', precio: 16000, categoria: 'entradas', disponible: true, emoji: '🥗' },

  { id: 'p-burger', nombre: 'Hamburguesa NOVA', descripcion: 'Doble carne, queso y tocineta', precio: 32000, categoria: 'platos', disponible: true, emoji: '🍔' },
  { id: 'p-pasta', nombre: 'Pasta Alfredo', descripcion: 'Fettuccine en salsa cremosa', precio: 28000, categoria: 'platos', disponible: true, emoji: '🍝' },
  { id: 'p-pizza', nombre: 'Pizza Margarita', descripcion: 'Tomate, mozzarella y albahaca', precio: 30000, categoria: 'platos', disponible: true, emoji: '🍕' },
  { id: 'p-steak', nombre: 'Lomo a la parrilla', descripcion: 'Lomo 250g con papas', precio: 42000, categoria: 'platos', disponible: true, emoji: '🥩' },

  { id: 'p-limonada', nombre: 'Limonada natural', precio: 8000, categoria: 'bebidas', disponible: true, emoji: '🍋' },
  { id: 'p-gaseosa', nombre: 'Gaseosa', precio: 6000, categoria: 'bebidas', disponible: true, emoji: '🥤' },
  { id: 'p-cerveza', nombre: 'Cerveza artesanal', precio: 12000, categoria: 'bebidas', disponible: true, emoji: '🍺' },
  { id: 'p-cafe', nombre: 'Cafe', precio: 5000, categoria: 'bebidas', disponible: true, emoji: '☕' },

  { id: 'p-brownie', nombre: 'Brownie con helado', precio: 14000, categoria: 'postres', disponible: true, emoji: '🍫' },
  { id: 'p-cheesecake', nombre: 'Cheesecake', precio: 13000, categoria: 'postres', disponible: true, emoji: '🍰' },
];
