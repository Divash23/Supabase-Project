import { IonSpinner } from '@ionic/react';

export function LoadingScreen({ message = 'Loading…' }: { message?: string }) {
  return (
    <div className="page-center">
      <IonSpinner name="crescent" />
      <p>{message}</p>
    </div>
  );
}
