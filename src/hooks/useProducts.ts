
import { useEffect, useState } from 'react';
import { subscribeProducts } from '../services/productService';
import type { Product } from '../shared/types';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeProducts((data) => {
      setProducts(data);
      setLoading(false);
    });
    return unsub;
  }, []);

  return { products, loading };
}
