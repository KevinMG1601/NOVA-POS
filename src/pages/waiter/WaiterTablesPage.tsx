
import React from 'react';
import {
  IonContent,
  IonPage,
  IonSpinner,
  useIonRouter,
} from '@ionic/react';
import { useTables } from '../../hooks/useTables';
import ModuleHeader from '../../components/ModuleHeader';
import TableCard from '../../components/TableCard';
import type { RestaurantTable } from '../../shared/types';

const WaiterTablesPage: React.FC = () => {
  const { tables, loading } = useTables();
  const router = useIonRouter();

  const seleccionarMesa = (table: RestaurantTable) => {
    router.push(`/mesero/mesa/${table.id}`, 'forward', 'push');
  };

  return (
    <IonPage>
      <ModuleHeader title="Mesas · Mesero" defaultBackHref="/home" />
      <IonContent>
        {loading ? (
          <div className="nova-empty">
            <IonSpinner name="crescent" color="primary" />
          </div>
        ) : tables.length === 0 ? (
          <div className="nova-empty">
            <p>No hay mesas registradas todavia.</p>
          </div>
        ) : (
          <div className="nova-grid">
            {tables.map((table) => (
              <TableCard key={table.id} table={table} onClick={seleccionarMesa} />
            ))}
          </div>
        )}
      </IonContent>
    </IonPage>
  );
};

export default WaiterTablesPage;
