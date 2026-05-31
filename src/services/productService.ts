
import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  setDoc,
} from 'firebase/firestore';
import { db, COLLECTIONS } from './firebase';
import type { Product } from '../shared/types';

export function subscribeProducts(
  callback: (products: Product[]) => void
): () => void {
  const q = query(collection(db, COLLECTIONS.products), orderBy('categoria', 'asc'));
  return onSnapshot(q, (snap) => {
    const products = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Product);
    callback(products);
  });
}

export async function upsertProduct(product: Product): Promise<void> {
  await setDoc(doc(db, COLLECTIONS.products, product.id), product);
}
