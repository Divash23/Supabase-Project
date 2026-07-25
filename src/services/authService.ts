import { supabase } from '../lib/supabase';

export async function signUp(email: string, password: string, fullName: string) {
  const redirectTo = `${import.meta.env.VITE_APP_URL ?? window.location.origin}/login`;
  return supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
      emailRedirectTo: redirectTo,
    },
  });
}

export async function signIn(email: string, password: string) {
  return supabase.auth.signInWithPassword({ email, password });
}

export async function signOut() {
  return supabase.auth.signOut();
}

export async function resetPasswordRequest(email: string) {
  const redirectTo = `${import.meta.env.VITE_APP_URL ?? window.location.origin}/reset-password`;
  return supabase.auth.resetPasswordForEmail(email, { redirectTo });
}

export async function updatePassword(password: string) {
  return supabase.auth.updateUser({ password });
}

export async function resendVerification(email: string) {
  return supabase.auth.resend({
    type: 'signup',
    email,
    options: {
      emailRedirectTo: `${import.meta.env.VITE_APP_URL ?? window.location.origin}/login`,
    },
  });
}
