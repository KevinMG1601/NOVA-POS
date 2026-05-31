
import { useEffect, useMemo, useState } from 'react';
import { subscribeSales } from '../services/salesService';
import { isToday } from '../helpers/formatters';
import type { Sale } from '../shared/types';

export function useSales() {
  const [sales, setSales] = useState<Sale[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeSales((data) => {
      setSales(data);
      setLoading(false);
    });
    return unsub;
  }, []);

  const resumenHoy = useMemo(() => {
    const ventasHoy = sales.filter((s) => isToday(s.creadoEn));
    const total = ventasHoy.reduce((sum, s) => sum + s.total, 0);
    const porMetodo = ventasHoy.reduce<Record<string, number>>((acc, s) => {
      acc[s.metodoPago] = (acc[s.metodoPago] || 0) + s.total;
      return acc;
    }, {});
    const unidades = ventasHoy.reduce(
      (sum, s) => sum + s.items.reduce((a, i) => a + i.cantidad, 0),
      0
    );
    return { ventasHoy, total, porMetodo, cantidad: ventasHoy.length, unidades };
  }, [sales]);

  return { sales, loading, resumenHoy };
}
