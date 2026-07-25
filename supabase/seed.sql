-- Local seed data (runs on `supabase db reset`)
-- Creates a demo auth user + profile + inactive subscription for local testing.

do $$
declare
  demo_user_id uuid := '11111111-1111-1111-1111-111111111111';
begin
  -- auth.users (local only)
  insert into auth.users (
    instance_id,
    id,
    aud,
    role,
    email,
    encrypted_password,
    email_confirmed_at,
    raw_app_meta_data,
    raw_user_meta_data,
    created_at,
    updated_at,
    confirmation_token,
    recovery_token
  ) values (
    '00000000-0000-0000-0000-000000000000',
    demo_user_id,
    'authenticated',
    'authenticated',
    'demo@example.com',
    crypt('password123', gen_salt('bf')),
    timezone('utc', now()),
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{"full_name":"Demo User"}'::jsonb,
    timezone('utc', now()),
    timezone('utc', now()),
    '',
    ''
  )
  on conflict (id) do nothing;

  insert into auth.identities (
    id,
    user_id,
    identity_data,
    provider,
    provider_id,
    last_sign_in_at,
    created_at,
    updated_at
  ) values (
    demo_user_id,
    demo_user_id,
    format('{"sub":"%s","email":"demo@example.com"}', demo_user_id)::jsonb,
    'email',
    demo_user_id::text,
    timezone('utc', now()),
    timezone('utc', now()),
    timezone('utc', now())
  )
  on conflict do nothing;

  -- profile is usually created by trigger; upsert for safety
  insert into public.profiles (id, email, full_name)
  values (demo_user_id, 'demo@example.com', 'Demo User')
  on conflict (id) do update
    set full_name = excluded.full_name;

  insert into public.subscriptions (user_id, status)
  values (demo_user_id, 'inactive')
  on conflict (user_id) do nothing;
end $$;
