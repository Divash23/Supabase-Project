import { IonBadge } from '@ionic/react';
import type { SubscriptionStatus } from '../types';
import { isPremiumStatus } from '../types';

interface Props {
  status?: SubscriptionStatus | null;
}

export function SubscriptionBadge({ status }: Props) {
  if (!status || status === 'inactive') {
    return <IonBadge color="medium">Free</IonBadge>;
  }
  if (isPremiumStatus(status)) {
    return <IonBadge color="success">{status === 'trialing' ? 'Trial' : 'Premium'}</IonBadge>;
  }
  return <IonBadge color="warning">{status}</IonBadge>;
}
