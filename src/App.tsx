import type { ReactNode } from 'react';
import { Redirect, Route } from 'react-router-dom';
import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';

import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AppMenu } from './components/AppMenu';
import { LoadingScreen } from './components/LoadingScreen';

import LoginPage from './pages/Login';
import SignupPage from './pages/Signup';
import ForgotPasswordPage from './pages/ForgotPassword';
import ResetPasswordPage from './pages/ResetPassword';
import DashboardPage from './pages/Dashboard';
import ProfilePage from './pages/Profile';
import PremiumPage from './pages/Premium';
import BillingPage from './pages/Billing';
import NotFoundPage from './pages/NotFound';

/* Core CSS required for Ionic components */
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';
import '@ionic/react/css/palettes/dark.class.css';

import './theme/variables.css';
import './theme/global.css';

setupIonicReact({ mode: 'ios' });

function PublicOnly({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  if (user) return <Redirect to="/dashboard" />;
  return <>{children}</>;
}

function AppRoutes() {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingScreen message="Restoring session…" />;
  }

  return (
    <IonReactRouter>
      {user && <AppMenu />}
      <IonRouterOutlet id="main-content">
        <Route
          exact
          path="/login"
          render={() => (
            <PublicOnly>
              <LoginPage />
            </PublicOnly>
          )}
        />
        <Route
          exact
          path="/signup"
          render={() => (
            <PublicOnly>
              <SignupPage />
            </PublicOnly>
          )}
        />
        <Route
          exact
          path="/forgot-password"
          render={() => (
            <PublicOnly>
              <ForgotPasswordPage />
            </PublicOnly>
          )}
        />
        <Route exact path="/reset-password" component={ResetPasswordPage} />

        <ProtectedRoute exact path="/dashboard">
          <DashboardPage />
        </ProtectedRoute>
        <ProtectedRoute exact path="/profile">
          <ProfilePage />
        </ProtectedRoute>
        <ProtectedRoute exact path="/premium">
          <PremiumPage />
        </ProtectedRoute>
        <ProtectedRoute exact path="/billing">
          <BillingPage />
        </ProtectedRoute>

        <Route exact path="/">
          <Redirect to={user ? '/dashboard' : '/login'} />
        </Route>
        <Route component={NotFoundPage} />
      </IonRouterOutlet>
    </IonReactRouter>
  );
}

export default function App() {
  return (
    <IonApp>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </IonApp>
  );
}
