
import React from 'react';
import { IonButton, IonIcon, IonItem, IonLabel, IonNote } from '@ionic/react';
import { addCircle, removeCircle, trashOutline } from 'ionicons/icons';
import { formatCurrency } from '../helpers/formatters';
import type { OrderItem } from '../shared/types';

interface OrderItemRowProps {
  item: OrderItem;
  readOnly?: boolean;
  onIncrease?: (item: OrderItem) => void;
  onDecrease?: (item: OrderItem) => void;
  onRemove?: (item: OrderItem) => void;
}

const OrderItemRow: React.FC<OrderItemRowProps> = ({
  item,
  readOnly = false,
  onIncrease,
  onDecrease,
  onRemove,
}) => (
  <IonItem lines="full">
    <IonLabel>
      <h3 style={{ fontWeight: 600 }}>{item.nombre}</h3>
      <IonNote color="medium">{formatCurrency(item.precio)} c/u</IonNote>
    </IonLabel>

    {readOnly ? (
      <IonNote slot="end" style={{ fontWeight: 700 }}>
        x{item.cantidad}
      </IonNote>
    ) : (
      <div slot="end" style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <IonButton fill="clear" color="medium" onClick={() => onDecrease?.(item)}>
          <IonIcon slot="icon-only" icon={removeCircle} />
        </IonButton>
        <span style={{ minWidth: 22, textAlign: 'center', fontWeight: 700 }}>
          {item.cantidad}
        </span>
        <IonButton fill="clear" color="primary" onClick={() => onIncrease?.(item)}>
          <IonIcon slot="icon-only" icon={addCircle} />
        </IonButton>
        <IonButton fill="clear" color="danger" onClick={() => onRemove?.(item)}>
          <IonIcon slot="icon-only" icon={trashOutline} />
        </IonButton>
      </div>
    )}
  </IonItem>
);

export default OrderItemRow;
