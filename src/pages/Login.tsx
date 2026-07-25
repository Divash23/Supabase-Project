import { useState } from 'react';
import {
  IonButton,
  IonContent,
  IonInput,
  IonItem,
  IonList,
  IonPage,
  IonText,
  IonSpinner,
} from '@ionic/react';
import { Link, useHistory } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../hooks/useToast';

export default function LoginPage() {
  const { signIn } = useAuth();
  const history = useHistory();
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await signIn(email.trim(), password);
    setLoading(false);
    if (error) {
      showToast(error.message, 'danger');
      return;
    }
    showToast('Welcome back', 'success');
    history.replace('/dashboard');
  };

  return (
    <IonPage>
      <IonContent className="ion-padding auth-page">
        <div className="auth-card">
          <h1>Sign in</h1>
          <p className="muted">Access your dashboard and billing.</p>
          <form onSubmit={(e) => void onSubmit(e)}>
            <IonList lines="full">
              <IonItem>
                <IonInput
                  label="Email"
                  labelPlacement="stacked"
                  type="email"
                  required
                  value={email}
                  onIonInput={(e) => setEmail(e.detail.value ?? '')}
                />
              </IonItem>
              <IonItem>
                <IonInput
                  label="Password"
                  labelPlacement="stacked"
                  type="password"
                  required
                  value={password}
                  onIonInput={(e) => setPassword(e.detail.value ?? '')}
                />
              </IonItem>
            </IonList>
            <IonButton expand="block" type="submit" className="ion-margin-top" disabled={loading}>
              {loading ? <IonSpinner name="crescent" /> : 'Login'}
            </IonButton>
          </form>
          <IonText className="auth-links">
            <p>
              <Link to="/forgot-password">Forgot password?</Link>
            </p>
            <p>
              No account? <Link to="/signup">Sign up</Link>
            </p>
          </IonText>
        </div>
      </IonContent>
    </IonPage>
  );
}
