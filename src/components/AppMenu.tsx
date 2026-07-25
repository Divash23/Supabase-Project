import {
  IonContent,
  IonHeader,
  IonMenu,
  IonMenuToggle,
  IonItem,
  IonLabel,
  IonList,
  IonTitle,
  IonToolbar,
  IonIcon,
  IonAvatar,
} from '@ionic/react';
import {
  homeOutline,
  personOutline,
  diamondOutline,
  cardOutline,
  logOutOutline,
} from 'ionicons/icons';
import { useHistory } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../hooks/useToast';

const links = [
  { path: '/dashboard', label: 'Dashboard', icon: homeOutline },
  { path: '/profile', label: 'Profile', icon: personOutline },
  { path: '/premium', label: 'Premium', icon: diamondOutline },
  { path: '/billing', label: 'Billing', icon: cardOutline },
];

export function AppMenu() {
  const { profile, user, signOut } = useAuth();
  const history = useHistory();
  const { showToast } = useToast();

  const handleLogout = async () => {
    await signOut();
    showToast('Signed out', 'success');
    history.replace('/login');
  };

  return (
    <IonMenu contentId="main-content" type="overlay">
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>SaaS App</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div className="menu-user">
          <IonAvatar>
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
            <strong>{profile?.full_name || 'User'}</strong>
            <p>{user?.email}</p>
          </div>
        </div>
        <IonList>
          {links.map((link) => (
            <IonMenuToggle key={link.path} autoHide>
              <IonItem button routerLink={link.path} routerDirection="root" lines="none">
                <IonIcon slot="start" icon={link.icon} />
                <IonLabel>{link.label}</IonLabel>
              </IonItem>
            </IonMenuToggle>
          ))}
          <IonMenuToggle autoHide>
            <IonItem button lines="none" onClick={() => void handleLogout()}>
              <IonIcon slot="start" icon={logOutOutline} />
              <IonLabel>Logout</IonLabel>
            </IonItem>
          </IonMenuToggle>
        </IonList>
      </IonContent>
    </IonMenu>
  );
}
