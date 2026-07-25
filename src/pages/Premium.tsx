import { useState } from 'react';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonPage,
  IonSpinner,
  IonText,
} from '@ionic/react';
import { useLocation } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { SubscriptionBadge } from '../components/SubscriptionBadge';
import { useAuth } from '../contexts/AuthContext';
import { createCheckoutSession } from '../services/subscriptionService';
import { useToast } from '../hooks/useToast';
import { isPremiumStatus } from '../types';

export default function PremiumPage() {
  const { subscription } = useAuth();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const canceled = new URLSearchParams(location.search).get('canceled') === 'true';
  const premium = isPremiumStatus(subscription?.status);

  const startCheckout = async () => {
    setLoading(true);
    try {
      const url = await createCheckoutSession();
      window.location.href = url;
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Checkout failed', 'danger');
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <PageHeader title="Premium" />
      <IonContent className="ion-padding">
        {canceled && (
          <IonText color="warning">
            <p>Checkout canceled. You can try again anytime.</p>
          </IonText>
        )}

        <IonCard>
          <IonCardHeader>
            <IonCardSubtitle>Monthly plan</IonCardSubtitle>
            <IonCardTitle>Premium Membership</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <p className="price">$9.99<span>/month</span></p>
            <ul className="feature-list">
              <li>Full product access</li>
              <li>Priority support</li>
              <li>Billing portal self-serve</li>
              <li>Cancel anytime (incl. during trial)</li>
            </ul>
            <div className="ion-margin-vertical">
              <SubscriptionBadge status={subscription?.status} />
            </div>
            {premium ? (
              <IonButton expand="block" routerLink="/billing">
                Manage subscription
              </IonButton>
            ) : (
              <IonButton expand="block" disabled={loading} onClick={() => void startCheckout()}>
                {loading ? <IonSpinner name="crescent" /> : 'Subscribe monthly'}
              </IonButton>
            )}
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
}
