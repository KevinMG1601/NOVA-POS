
import { useEffect, useState } from 'react';
import { subscribeTables } from '../services/tableService';
import type { RestaurantTable } from '../shared/types';

export function useTables() {
  const [tables, setTables] = useState<RestaurantTable[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeTables((data) => {
      setTables(data);
      setLoading(false);
    });
    return unsub;
  }, []);

  return { tables, loading };
}
