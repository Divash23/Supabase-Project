import {
  IonButtons,
  IonHeader,
  IonMenuButton,
  IonTitle,
  IonToolbar,
  IonBackButton,
} from '@ionic/react';

interface PageHeaderProps {
  title: string;
  showBack?: boolean;
  defaultHref?: string;
}

export function PageHeader({ title, showBack = false, defaultHref = '/dashboard' }: PageHeaderProps) {
  return (
    <IonHeader>
      <IonToolbar color="primary">
        <IonButtons slot="start">
          {showBack ? (
            <IonBackButton defaultHref={defaultHref} />
          ) : (
            <IonMenuButton />
          )}
        </IonButtons>
        <IonTitle>{title}</IonTitle>
      </IonToolbar>
    </IonHeader>
  );
}
