
import React from 'react';
import { IonCard, IonCardContent, IonText } from '@ionic/react';
import { formatCurrency } from '../helpers/formatters';
import type { Product } from '../shared/types';

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAdd }) => (
  <IonCard
    className="nova-card nova-pressable"
    style={{ margin: 0, opacity: product.disponible ? 1 : 0.5 }}
    onClick={() => product.disponible && onAdd(product)}
  >
    <IonCardContent style={{ padding: 14 }}>
      <div style={{ fontSize: 32, lineHeight: 1 }}>{product.emoji ?? '🍽️'}</div>
      <IonText>
        <h3 style={{ margin: '8px 0 2px', fontSize: 15, fontWeight: 700 }}>{product.nombre}</h3>
      </IonText>
      {product.descripcion && (
        <p style={{ margin: 0, fontSize: 12, color: 'var(--ion-color-medium)' }}>
          {product.descripcion}
        </p>
      )}
      <p style={{ margin: '8px 0 0', fontWeight: 800, color: 'var(--ion-color-primary)' }}>
        {formatCurrency(product.precio)}
      </p>
      {!product.disponible && (
        <span style={{ fontSize: 11, color: 'var(--ion-color-danger)' }}>No disponible</span>
      )}
    </IonCardContent>
  </IonCard>
);

export default ProductCard;
