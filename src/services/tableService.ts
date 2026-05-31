
import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { db, COLLECTIONS } from './firebase';
import { fireWrite } from '../helpers/offline';
import type { RestaurantTable, TableStatus } from '../shared/types';

export function subscribeTables(
  callback: (tables: RestaurantTable[]) => void
): () => void {
  const q = query(collection(db, COLLECTIONS.tables), orderBy('numero', 'asc'));
  return onSnapshot(q, (snap) => {
    const tables = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as RestaurantTable);
    callback(tables);
  });
}

export function updateTableStatus(
  tableId: string,
  estado: TableStatus,
  pedidoActivoId: string | null = undefined as unknown as string | null
): void {
  const payload: Partial<RestaurantTable> = { estado };
  if (pedidoActivoId !== undefined) {
    payload.pedidoActivoId = pedidoActivoId;
  }
  fireWrite(updateDoc(doc(db, COLLECTIONS.tables, tableId), payload));
}

export function upsertTable(table: RestaurantTable): Promise<void> {
  return setDoc(doc(db, COLLECTIONS.tables, table.id), table);
}
