
import React from 'react';
import { IonChip, IonLabel } from '@ionic/react';
import { ORDER_STATUS_COLOR, ORDER_STATUS_LABEL } from '../helpers/constants';
import type { OrderStatus } from '../shared/types';

const OrderStatusBadge: React.FC<{ status: OrderStatus }> = ({ status }) => (
  <IonChip color={ORDER_STATUS_COLOR[status]}>
    <IonLabel>{ORDER_STATUS_LABEL[status]}</IonLabel>
  </IonChip>
);

export default OrderStatusBadge;
