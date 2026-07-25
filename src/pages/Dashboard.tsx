import {
  IonAvatar,
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonContent,
  IonPage,
  IonRefresher,
  IonRefresherContent,
  type RefresherCustomEvent,
} from '@ionic/react';
import { PageHeader } from '../components/PageHeader';
import { SubscriptionBadge } from '../components/SubscriptionBadge';
import { LoadingScreen } from '../components/LoadingScreen';
import { useAuth } from '../contexts/AuthContext';

export default function DashboardPage() {
  const { user, profile, subscription, loading, refreshProfile, refreshSubscription } = useAuth();

  const onRefresh = async (event: RefresherCustomEvent) => {
    await Promise.all([refreshProfile(), refreshSubscription()]);
    event.detail.complete();
  };

  if (loading) {
    return (
      <IonPage>
        <PageHeader title="Dashboard" />
        <IonContent>
          <LoadingScreen />
        </IonContent>
      </IonPage>
    );
  }

  return (
    <IonPage>
      <PageHeader title="Dashboard" />
      <IonContent className="ion-padding">
        <IonRefresher slot="fixed" onIonRefresh={(e) => void onRefresh(e)}>
          <IonRefresherContent />
        </IonRefresher>

        <div className="dash-hero">
          <IonAvatar className="dash-avatar">
            {profile?.avatar_url ? (
              <img src={profile.avatar_url} alt="Avatar" />
            ) : (
              <img
                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(profile?.full_name || user?.email || 'U')}`}
                alt="Avatar"
              />
            )}
          </IonAvatar>
          <div>
            <h2>{profile?.full_name || 'Your dashboard'}</h2>
            <p className="muted">{user?.email}</p>
            <SubscriptionBadge status={subscription?.status} />
          </div>
        </div>

        <IonCard>
          <IonCardHeader>
            <IonCardTitle>Profile</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <p>
              <strong>Name:</strong> {profile?.full_name || '—'}
            </p>
            <p>
              <strong>Email:</strong> {profile?.email || user?.email}
            </p>
            <p>
              <strong>Verified:</strong>{' '}
              {user?.email_confirmed_at ? 'Yes' : 'Pending verification'}
            </p>
            <IonButton routerLink="/profile" fill="outline" size="small">
              Edit profile
            </IonButton>
          </IonCardContent>
        </IonCard>

        <IonCard>
          <IonCardHeader>
            <IonCardTitle>Subscription</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <p>
              <strong>Status:</strong> {subscription?.status ?? 'inactive'}
            </p>
            {subscription?.current_period_end && (
              <p>
                <strong>Renews / ends:</strong>{' '}
                {new Date(subscription.current_period_end).toLocaleDateString()}
              </p>
            )}
            {subscription?.cancel_at_period_end && (
              <p className="muted">Cancels at period end</p>
            )}
            <IonButton routerLink="/billing" fill="outline" size="small">
              Manage billing
            </IonButton>
            <IonButton routerLink="/premium" size="small" className="ion-margin-start">
              Go premium
            </IonButton>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
}
