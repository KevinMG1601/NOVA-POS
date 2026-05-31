
import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  setDoc,
} from 'firebase/firestore';
import { db, COLLECTIONS } from './firebase';
import { fireWrite } from '../helpers/offline';
import type { Sale } from '../shared/types';

export function registerSale(data: Omit<Sale, 'id' | 'creadoEn'>): string {
  const ref = doc(collection(db, COLLECTIONS.sales));
  fireWrite(
    setDoc(ref, {
      ...data,
      creadoEn: Date.now(),
    })
  );
  return ref.id;
}

export function subscribeSales(callback: (sales: Sale[]) => void): () => void {
  const q = query(collection(db, COLLECTIONS.sales), orderBy('creadoEn', 'desc'));
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Sale));
  });
}
