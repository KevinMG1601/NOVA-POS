
import React from 'react';
import { IonRouterOutlet } from '@ionic/react';
import { Redirect, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';

import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import HomePage from '../pages/HomePage';

import WaiterTablesPage from '../pages/waiter/WaiterTablesPage';
import OrderPage from '../pages/waiter/OrderPage';

import CashierTablesPage from '../pages/cashier/CashierTablesPage';
import TableDetailPage from '../pages/cashier/TableDetailPage';
import SalesSummaryPage from '../pages/cashier/SalesSummaryPage';

import KitchenPage from '../pages/kitchen/KitchenPage';

const AppRoutes: React.FC = () => (
  <IonRouterOutlet>
    
    <Route exact path="/login" component={LoginPage} />
    <Route exact path="/register" component={RegisterPage} />

    
    <ProtectedRoute exact path="/home">
      <HomePage />
    </ProtectedRoute>

    
    <ProtectedRoute exact path="/mesero" roles={['mesero']}>
      <WaiterTablesPage />
    </ProtectedRoute>
    <ProtectedRoute exact path="/mesero/mesa/:tableId" roles={['mesero']}>
      <OrderPage />
    </ProtectedRoute>

    
    <ProtectedRoute exact path="/caja" roles={['caja']}>
      <CashierTablesPage />
    </ProtectedRoute>
    <ProtectedRoute exact path="/caja/mesa/:tableId" roles={['caja']}>
      <TableDetailPage />
    </ProtectedRoute>
    <ProtectedRoute exact path="/caja/ventas" roles={['caja']}>
      <SalesSummaryPage />
    </ProtectedRoute>

    
    <ProtectedRoute exact path="/cocina" roles={['cocina']}>
      <KitchenPage />
    </ProtectedRoute>

    
    <Route exact path="/">
      <Redirect to="/home" />
    </Route>
  </IonRouterOutlet>
);

export default AppRoutes;
