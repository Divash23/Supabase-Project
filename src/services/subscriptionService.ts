import { supabase } from '../lib/supabase';
import type { Subscription } from '../types';

export async function getSubscription(userId: string): Promise<Subscription | null> {
  const { data, error } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) throw error;
  return data;
}

async function invokeFunction<T>(name: string): Promise<T> {
  const { data, error } = await supabase.functions.invoke(name, { method: 'POST' });
  if (error) throw error;
  if (data?.error) throw new Error(data.error as string);
  return data as T;
}

export async function createCheckoutSession(): Promise<string> {
  const data = await invokeFunction<{ url: string }>('create-checkout-session');
  if (!data.url) throw new Error('No checkout URL returned');
  return data.url;
}

export async function createPortalSession(): Promise<string> {
  const data = await invokeFunction<{ url: string }>('create-portal-session');
  if (!data.url) throw new Error('No portal URL returned');
  return data.url;
}
