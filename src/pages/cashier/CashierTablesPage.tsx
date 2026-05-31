
import React, { useMemo } from 'react';
import {
  IonButton,
  IonContent,
  IonIcon,
  IonPage,
  IonSpinner,
  useIonRouter,
} from '@ionic/react';
import { receiptOutline } from 'ionicons/icons';
import { useTables } from '../../hooks/useTables';
import { TABLE_STATUS_COLOR, TABLE_STATUS_LABEL } from '../../helpers/constants';
import ModuleHeader from '../../components/ModuleHeader';
import TableCard from '../../components/TableCard';
import type { RestaurantTable, TableStatus } from '../../shared/types';

const CashierTablesPage: React.FC = () => {
  const { tables, loading } = useTables();
  const router = useIonRouter();

  const conteo = useMemo(() => {
    return tables.reduce<Record<TableStatus, number>>(
      (acc, t) => {
        acc[t.estado] += 1;
        return acc;
      },
      { libre: 0, ocupada: 0, por_cobrar: 0 }
    );
  }, [tables]);

  const abrirMesa = (table: RestaurantTable) => {
    router.push(`/caja/mesa/${table.id}`, 'forward', 'push');
  };

  return (
    <IonPage>
      <ModuleHeader
        title="Caja · Mesas"
        defaultBackHref="/home"
        endSlot={
          <IonButton routerLink="/caja/ventas">
            <IonIcon slot="icon-only" icon={receiptOutline} />
          </IonButton>
        }
      />
      <IonContent>
        
        <div
          style={{
            display: 'flex',
            gap: 10,
            padding: '14px 14px 0',
            flexWrap: 'wrap',
          }}
        >
          {(Object.keys(TABLE_STATUS_LABEL) as TableStatus[]).map((estado) => (
            <div
              key={estado}
              className="nova-card"
              style={{ flex: '1 1 90px', padding: '10px 12px', textAlign: 'center' }}
            >
              <div
                style={{
                  fontSize: 26,
                  fontWeight: 800,
                  color: `var(--ion-color-${TABLE_STATUS_COLOR[estado]})`,
                }}
              >
                {conteo[estado]}
              </div>
              <div style={{ fontSize: 12, color: 'var(--ion-color-medium)' }}>
                {TABLE_STATUS_LABEL[estado]}
              </div>
            </div>
          ))}
        </div>

        {loading ? (
          <div className="nova-empty">
            <IonSpinner name="crescent" color="primary" />
          </div>
        ) : (
          <div className="nova-grid">
            {tables.map((table) => (
              <TableCard key={table.id} table={table} onClick={abrirMesa} />
            ))}
          </div>
        )}
      </IonContent>
    </IonPage>
  );
};

export default CashierTablesPage;
