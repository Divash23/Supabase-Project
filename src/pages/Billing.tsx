import { useEffect, useState } from 'react';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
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
import { createPortalSession } from '../services/subscriptionService';
import { useToast } from '../hooks/useToast';
import { isPremiumStatus } from '../types';

export default function BillingPage() {
  const { subscription, refreshSubscription } = useAuth();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const success = new URLSearchParams(location.search).get('success') === 'true';

  useEffect(() => {
    if (success) {
      void refreshSubscription();
      showToast('Subscription updated — status may take a moment via webhook', 'success');
    }
  }, [success, refreshSubscription, showToast]);

  const openPortal = async () => {
    setLoading(true);
    try {
      const url = await createPortalSession();
      window.location.href = url;
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Portal failed', 'danger');
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <PageHeader title="Billing" />
      <IonContent className="ion-padding">
        {success && (
          <IonText color="success">
            <p>Payment successful. Your subscription status will refresh shortly.</p>
          </IonText>
        )}

        <IonCard>
          <IonCardHeader>
            <IonCardTitle>Current plan</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <p>
              Status: <SubscriptionBadge status={subscription?.status} />
            </p>
            {subscription?.trial_end && (
              <p>
                Trial ends: {new Date(subscription.trial_end).toLocaleString()}
              </p>
            )}
            {subscription?.current_period_end && (
              <p>
                Period end: {new Date(subscription.current_period_end).toLocaleString()}
              </p>
            )}
            {subscription?.cancel_at_period_end && (
              <p className="muted">Scheduled to cancel at period end.</p>
            )}
            {!isPremiumStatus(subscription?.status) && (
              <IonButton expand="block" routerLink="/premium" className="ion-margin-top">
                Upgrade to Premium
              </IonButton>
            )}
            <IonButton
              expand="block"
              fill="outline"
              className="ion-margin-top"
              disabled={loading || !subscription?.stripe_customer_id}
              onClick={() => void openPortal()}
            >
              {loading ? <IonSpinner name="crescent" /> : 'Open billing portal'}
            </IonButton>
            <p className="muted ion-margin-top">
              Use the Stripe Customer Portal to update payment methods, cancel (including during trial), or view invoices.
            </p>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
}
