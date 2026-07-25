import { useEffect, useRef, useState } from 'react';
import {
  IonAvatar,
  IonButton,
  IonContent,
  IonInput,
  IonItem,
  IonList,
  IonPage,
  IonSpinner,
} from '@ionic/react';
import { PageHeader } from '../components/PageHeader';
import { useAuth } from '../contexts/AuthContext';
import { deleteAvatar, updateProfile, uploadAvatar } from '../services/profileService';
import { useToast } from '../hooks/useToast';

export default function ProfilePage() {
  const { user, profile, refreshProfile } = useAuth();
  const { showToast } = useToast();
  const fileRef = useRef<HTMLInputElement>(null);
  const [fullName, setFullName] = useState(profile?.full_name ?? '');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    setFullName(profile?.full_name ?? '');
  }, [profile?.full_name]);

  const onSave = async () => {
    if (!user) return;
    setSaving(true);
    try {
      await updateProfile(user.id, { full_name: fullName.trim() });
      await refreshProfile();
      showToast('Profile updated', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Update failed', 'danger');
    } finally {
      setSaving(false);
    }
  };

  const onUpload = async (file: File | undefined) => {
    if (!user || !file) return;
    setUploading(true);
    try {
      await uploadAvatar(user.id, file);
      await refreshProfile();
      showToast('Avatar uploaded', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Upload failed', 'danger');
    } finally {
      setUploading(false);
    }
  };

  const onDeleteAvatar = async () => {
    if (!user) return;
    setUploading(true);
    try {
      await deleteAvatar(user.id, profile?.avatar_url ?? null);
      await refreshProfile();
      showToast('Avatar removed', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Delete failed', 'danger');
    } finally {
      setUploading(false);
    }
  };

  return (
    <IonPage>
      <PageHeader title="Profile" />
      <IonContent className="ion-padding">
        <div className="profile-avatar-block">
          <IonAvatar className="dash-avatar">
            {profile?.avatar_url ? (
              <img src={profile.avatar_url} alt="Avatar" />
            ) : (
              <img
                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(fullName || user?.email || 'U')}`}
                alt="Avatar"
              />
            )}
          </IonAvatar>
          <input
            ref={fileRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            hidden
            onChange={(e) => void onUpload(e.target.files?.[0])}
          />
          <IonButton
            size="small"
            fill="outline"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
          >
            {uploading ? <IonSpinner name="crescent" /> : 'Upload avatar'}
          </IonButton>
          {profile?.avatar_url && (
            <IonButton size="small" color="medium" fill="clear" disabled={uploading} onClick={() => void onDeleteAvatar()}>
              Remove
            </IonButton>
          )}
        </div>

        <IonList lines="full">
          <IonItem>
            <IonInput
              label="Full name"
              labelPlacement="stacked"
              value={fullName}
              onIonInput={(e) => setFullName(e.detail.value ?? '')}
            />
          </IonItem>
          <IonItem>
            <IonInput label="Email" labelPlacement="stacked" value={user?.email ?? ''} readonly />
          </IonItem>
        </IonList>

        <IonButton expand="block" className="ion-margin-top" disabled={saving} onClick={() => void onSave()}>
          {saving ? <IonSpinner name="crescent" /> : 'Save changes'}
        </IonButton>
      </IonContent>
    </IonPage>
  );
}
