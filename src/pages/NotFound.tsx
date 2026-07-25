import { IonButton, IonContent, IonPage, IonText } from '@ionic/react';
import { PageHeader } from '../components/PageHeader';

export default function NotFoundPage() {
  return (
    <IonPage>
      <PageHeader title="Not found" showBack defaultHref="/dashboard" />
      <IonContent className="ion-padding page-center">
        <IonText>
          <h1>404</h1>
          <p>That page does not exist.</p>
        </IonText>
        <IonButton routerLink="/dashboard">Go to dashboard</IonButton>
      </IonContent>
    </IonPage>
  );
}
