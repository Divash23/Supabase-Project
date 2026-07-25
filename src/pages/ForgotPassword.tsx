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
import { Link } from 'react-router-dom';
import { resetPasswordRequest } from '../services/authService';
import { useToast } from '../hooks/useToast';

export default function ForgotPasswordPage() {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await resetPasswordRequest(email.trim());
    setLoading(false);
    if (error) {
      showToast(error.message, 'danger');
      return;
    }
    setSent(true);
    showToast('Password reset email sent', 'success');
  };

  return (
    <IonPage>
      <IonContent className="ion-padding auth-page">
        <div className="auth-card">
          <h1>Forgot password</h1>
          <p className="muted">We will email you a reset link.</p>
          {sent ? (
            <IonText color="success">
              <p>Check your inbox for the reset link.</p>
            </IonText>
          ) : (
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
              </IonList>
              <IonButton expand="block" type="submit" className="ion-margin-top" disabled={loading}>
                {loading ? <IonSpinner name="crescent" /> : 'Send reset link'}
              </IonButton>
            </form>
          )}
          <IonText className="auth-links">
            <p>
              <Link to="/login">Back to login</Link>
            </p>
          </IonText>
        </div>
      </IonContent>
    </IonPage>
  );
}
