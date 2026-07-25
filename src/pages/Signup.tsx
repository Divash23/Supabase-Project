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

export default function SignupPage() {
  const { signUp } = useAuth();
  const history = useHistory();
  const { showToast } = useToast();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      showToast('Password must be at least 6 characters', 'warning');
      return;
    }
    setLoading(true);
    const { data, error } = await signUp(email.trim(), password, fullName.trim());
    setLoading(false);
    if (error) {
      showToast(error.message, 'danger');
      return;
    }
    if (data.user && !data.session) {
      showToast('Check your email to verify your account', 'success');
      history.push('/login');
      return;
    }
    showToast('Account created', 'success');
    history.replace('/dashboard');
  };

  return (
    <IonPage>
      <IonContent className="ion-padding auth-page">
        <div className="auth-card">
          <h1>Create account</h1>
          <p className="muted">Email verification is required before full access.</p>
          <form onSubmit={(e) => void onSubmit(e)}>
            <IonList lines="full">
              <IonItem>
                <IonInput
                  label="Full name"
                  labelPlacement="stacked"
                  required
                  value={fullName}
                  onIonInput={(e) => setFullName(e.detail.value ?? '')}
                />
              </IonItem>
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
              {loading ? <IonSpinner name="crescent" /> : 'Sign up'}
            </IonButton>
          </form>
          <IonText className="auth-links">
            <p>
              Already have an account? <Link to="/login">Login</Link>
            </p>
          </IonText>
        </div>
      </IonContent>
    </IonPage>
  );
}
