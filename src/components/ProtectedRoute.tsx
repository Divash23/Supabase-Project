import { Redirect, Route } from 'react-router-dom';
import type { ReactNode } from 'react';
import { IonSpinner } from '@ionic/react';
import { useAuth } from '../contexts/AuthContext';

interface ProtectedRouteProps {
  children: ReactNode;
  exact?: boolean;
  path: string;
}

export function ProtectedRoute({ children, ...rest }: ProtectedRouteProps) {
  const { user, loading } = useAuth();

  return (
    <Route
      {...rest}
      render={({ location }) => {
        if (loading) {
          return (
            <div className="page-center">
              <IonSpinner name="crescent" />
            </div>
          );
        }
        if (!user) {
          return (
            <Redirect
              to={{
                pathname: '/login',
                state: { from: location },
              }}
            />
          );
        }
        return <>{children}</>;
      }}
    />
  );
}
