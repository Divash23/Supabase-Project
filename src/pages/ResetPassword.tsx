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
import { updatePassword } from '../services/authService';
import { useToast } from '../hooks/useToast';

export default function ResetPasswordPage() {
  const { showToast } = useToast();
  const history = useHistory();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      showToast('Password must be at least 6 characters', 'warning');
      return;
    }
    if (password !== confirm) {
      showToast('Passwords do not match', 'warning');
      return;
    }
    setLoading(true);
    const { error } = await updatePassword(password);
    setLoading(false);
    if (error) {
      showToast(error.message, 'danger');
      return;
    }
    showToast('Password updated', 'success');
    history.replace('/dashboard');
  };

  return (
    <IonPage>
      <IonContent className="ion-padding auth-page">
        <div className="auth-card">
          <h1>Reset password</h1>
          <p className="muted">Choose a new password for your account.</p>
          <form onSubmit={(e) => void onSubmit(e)}>
            <IonList lines="full">
              <IonItem>
                <IonInput
                  label="New password"
                  labelPlacement="stacked"
                  type="password"
                  required
                  value={password}
                  onIonInput={(e) => setPassword(e.detail.value ?? '')}
                />
              </IonItem>
              <IonItem>
                <IonInput
                  label="Confirm password"
                  labelPlacement="stacked"
                  type="password"
                  required
                  value={confirm}
                  onIonInput={(e) => setConfirm(e.detail.value ?? '')}
                />
              </IonItem>
            </IonList>
            <IonButton expand="block" type="submit" className="ion-margin-top" disabled={loading}>
              {loading ? <IonSpinner name="crescent" /> : 'Update password'}
            </IonButton>
          </form>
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
