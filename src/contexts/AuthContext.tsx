import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import { getProfile } from '../services/profileService';
import { getSubscription } from '../services/subscriptionService';
import type { Profile, Subscription } from '../types';
import * as authService from '../services/authService';

interface AuthContextValue {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  subscription: Subscription | null;
  loading: boolean;
  refreshProfile: () => Promise<void>;
  refreshSubscription: () => Promise<void>;
  signUp: (email: string, password: string, fullName: string) => ReturnType<typeof authService.signUp>;
  signIn: (email: string, password: string) => ReturnType<typeof authService.signIn>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);

  const loadUserData = useCallback(async (userId: string) => {
    const [p, s] = await Promise.all([
      getProfile(userId),
      getSubscription(userId),
    ]);
    setProfile(p);
    setSubscription(s);
  }, []);

  const refreshProfile = useCallback(async () => {
    if (!session?.user?.id) return;
    setProfile(await getProfile(session.user.id));
  }, [session?.user?.id]);

  const refreshSubscription = useCallback(async () => {
    if (!session?.user?.id) return;
    setSubscription(await getSubscription(session.user.id));
  }, [session?.user?.id]);

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setSession(data.session);
      if (data.session?.user) {
        loadUserData(data.session.user.id).finally(() => {
          if (mounted) setLoading(false);
        });
      } else {
        setLoading(false);
      }
    });

    const {
      data: { subscription: authSub },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      if (nextSession?.user) {
        void loadUserData(nextSession.user.id);
      } else {
        setProfile(null);
        setSubscription(null);
      }
    });

    return () => {
      mounted = false;
      authSub.unsubscribe();
    };
  }, [loadUserData]);

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      user: session?.user ?? null,
      profile,
      subscription,
      loading,
      refreshProfile,
      refreshSubscription,
      signUp: authService.signUp,
      signIn: authService.signIn,
      signOut: async () => {
        await authService.signOut();
        setProfile(null);
        setSubscription(null);
      },
    }),
    [session, profile, subscription, loading, refreshProfile, refreshSubscription],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
