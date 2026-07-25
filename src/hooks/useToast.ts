import { useIonToast } from '@ionic/react';
import { useCallback } from 'react';

export function useToast() {
  const [present] = useIonToast();

  const showToast = useCallback(
    (message: string, color: 'success' | 'danger' | 'warning' | 'primary' = 'primary') => {
      void present({
        message,
        duration: 2800,
        color,
        position: 'top',
      });
    },
    [present],
  );

  return { showToast };
}
