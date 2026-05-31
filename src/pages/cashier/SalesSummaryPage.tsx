
import React from 'react';
import {
  IonContent,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonNote,
  IonPage,
  IonSpinner,
  IonText,
} from '@ionic/react';
import { useSales } from '../../hooks/useSales';
import { formatCurrency, formatTime } from '../../helpers/formatters';
import ModuleHeader from '../../components/ModuleHeader';

const METODO_LABEL: Record<string, string> = {
  efectivo: 'Efectivo',
  tarjeta: 'Tarjeta',
  transferencia: 'Transferencia',
};

const SalesSummaryPage: React.FC = () => {
  const { loading, resumenHoy } = useSales();
  const { ventasHoy, total, porMetodo, cantidad, unidades } = resumenHoy;

  return (
    <IonPage>
      <ModuleHeader title="Resumen de ventas" defaultBackHref="/caja" />
      <IonContent>
        {loading ? (
          <div className="nova-empty">
            <IonSpinner name="crescent" color="primary" />
          </div>
        ) : (
          <>
            
            <div
              className="nova-card"
              style={{
                margin: 16,
                padding: 22,
                color: '#fff',
                background: 'linear-gradient(135deg, #0d0d0d 0%, #1a1a1a 60%, #2a1500 100%)',
              }}
            >
              <span style={{ opacity: 0.8, fontSize: 13 }}>Total vendido hoy</span>
              <div style={{ fontSize: 38, fontWeight: 800 }}>{formatCurrency(total)}</div>
              <div style={{ display: 'flex', gap: 22, marginTop: 8, opacity: 0.9 }}>
                <span>{cantidad} ventas</span>
                <span>{unidades} productos</span>
              </div>
            </div>

            
            <IonList>
              <IonListHeader>
                <IonText>
                  <h2 style={{ fontWeight: 800 }}>Por metodo de pago</h2>
                </IonText>
              </IonListHeader>
              {Object.keys(porMetodo).length === 0 ? (
                <p className="nova-empty">Aun no hay ventas hoy.</p>
              ) : (
                Object.entries(porMetodo).map(([metodo, monto]) => (
                  <IonItem key={metodo}>
                    <IonLabel>{METODO_LABEL[metodo] ?? metodo}</IonLabel>
                    <IonNote slot="end" color="success" style={{ fontWeight: 700 }}>
                      {formatCurrency(monto)}
                    </IonNote>
                  </IonItem>
                ))
              )}
            </IonList>

            
            <IonList>
              <IonListHeader>
                <IonText>
                  <h2 style={{ fontWeight: 800 }}>Ventas de hoy</h2>
                </IonText>
              </IonListHeader>
              {ventasHoy.length === 0 ? (
                <p className="nova-empty">No se han registrado ventas todavia.</p>
              ) : (
                ventasHoy.map((venta) => (
                  <IonItem key={venta.id}>
                    <IonLabel>
                      <h3 style={{ fontWeight: 700 }}>Mesa {venta.mesaNumero}</h3>
                      <IonNote color="medium">
                        {formatTime(venta.creadoEn)} · {venta.cajeroNombre} ·{' '}
                        {METODO_LABEL[venta.metodoPago] ?? venta.metodoPago}
                      </IonNote>
                    </IonLabel>
                    <IonNote slot="end" color="dark" style={{ fontWeight: 800 }}>
                      {formatCurrency(venta.total)}
                    </IonNote>
                  </IonItem>
                ))
              )}
            </IonList>
            <div style={{ height: 24 }} />
          </>
        )}
      </IonContent>
    </IonPage>
  );
};

export default SalesSummaryPage;
