
import React from 'react';
import { IonCard, IonCardContent, IonIcon, IonText } from '@ionic/react';
import { peopleOutline, restaurantOutline } from 'ionicons/icons';
import { TABLE_STATUS_COLOR, TABLE_STATUS_LABEL } from '../helpers/constants';
import type { RestaurantTable } from '../shared/types';

interface TableCardProps {
  table: RestaurantTable;
  onClick?: (table: RestaurantTable) => void;
}

const TableCard: React.FC<TableCardProps> = ({ table, onClick }) => {
  const color = TABLE_STATUS_COLOR[table.estado];
  return (
    <IonCard
      className="nova-card nova-pressable"
      onClick={() => onClick?.(table)}
      style={{
        margin: 0,
        borderTop: `5px solid var(--ion-color-${color})`,
      }}
    >
      <IonCardContent style={{ padding: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <IonText>
            <h2 style={{ margin: 0, fontWeight: 800, fontSize: 26 }}>{table.numero}</h2>
          </IonText>
          <IonIcon
            icon={restaurantOutline}
            style={{ fontSize: 22, color: `var(--ion-color-${color})` }}
          />
        </div>
        <p style={{ margin: '6px 0 4px', color: 'var(--ion-color-medium)', fontSize: 13 }}>
          {table.nombre}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
          <IonIcon icon={peopleOutline} style={{ fontSize: 14, color: 'var(--ion-color-medium)' }} />
          <span style={{ fontSize: 12, color: 'var(--ion-color-medium)' }}>
            {table.capacidad} pers.
          </span>
        </div>
        <span
          style={{
            display: 'inline-block',
            padding: '3px 10px',
            borderRadius: 999,
            fontSize: 12,
            fontWeight: 700,
            color: `var(--ion-color-${color}-contrast)`,
            background: `var(--ion-color-${color})`,
          }}
        >
          {TABLE_STATUS_LABEL[table.estado]}
        </span>
      </IonCardContent>
    </IonCard>
  );
};

export default TableCard;
