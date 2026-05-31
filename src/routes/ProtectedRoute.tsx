
import React from 'react';
import { Redirect, Route, type RouteProps } from 'react-router-dom';
import { IonSpinner } from '@ionic/react';
import { useAuth } from '../context/AuthContext';
import { ROLE_HOME } from '../helpers/constants';
import type { UserRole } from '../shared/types';

interface ProtectedRouteProps extends RouteProps {
  roles?: UserRole[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ roles, children, ...rest }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ display: 'grid', placeItems: 'center', height: '100%' }}>
        <IonSpinner name="crescent" color="primary" />
      </div>
    );
  }

  return (
    <Route
      {...rest}
      render={() => {
        if (!user) {
          return <Redirect to="/login" />;
        }

        if (roles && user.role !== 'administrador' && !roles.includes(user.role)) {
          return <Redirect to={ROLE_HOME[user.role]} />;
        }
        return <>{children}</>;
      }}
    />
  );
};

export default ProtectedRoute;
