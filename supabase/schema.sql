-- MOUNJET SEMBALUN - database schema and Row Level Security
-- Run this entire file in Supabase Dashboard > SQL Editor > New query.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default 'Mounjet Admin',
  role text not null default 'customer' check (role in ('admin', 'customer')),
  created_at timestamptz not null default now()
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  booking_code text not null unique,
  full_name text not null check (char_length(full_name) between 2 and 100),
  phone text not null check (char_length(phone) between 8 and 24),
  email text,
  service_type text not null check (service_type in ('Penginapan & Vila', 'Trip & Wisata', 'Petik Stroberi', 'Foto & Video')),
  start_date date not null,
  end_date date,
  guests integer not null default 1 check (guests between 1 and 100),
  notes text,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'rejected', 'completed', 'cancelled')),
  payment_status text not null default 'unpaid' check (payment_status in ('unpaid', 'waiting_verification', 'paid', 'refunded')),
  payment_method text not null default 'not_selected' check (payment_method in ('not_selected', 'manual_transfer', 'cash', 'other')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint bookings_valid_dates check (end_date is null or end_date >= start_date)
);

create index if not exists bookings_created_at_idx on public.bookings (created_at desc);
create index if not exists bookings_status_idx on public.bookings (status);
create index if not exists bookings_code_idx on public.bookings (booking_code);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists bookings_set_updated_at on public.bookings;
create trigger bookings_set_updated_at
before update on public.bookings
for each row execute procedure public.set_updated_at();

-- SECURITY DEFINER avoids recursive RLS checks when a policy checks admin role.
create or replace function public.is_mounjet_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

revoke all on function public.is_mounjet_admin() from public;
grant execute on function public.is_mounjet_admin() to authenticated;

grant usage on schema public to anon, authenticated;
grant insert on public.bookings to anon, authenticated;
grant select, update, delete on public.bookings to authenticated;
grant select on public.profiles to authenticated;

alter table public.profiles enable row level security;
alter table public.bookings enable row level security;

drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile"
on public.profiles for select
to authenticated
using (id = auth.uid() or public.is_mounjet_admin());

drop policy if exists "Public can submit pending booking requests" on public.bookings;
create policy "Public can submit pending booking requests"
on public.bookings for insert
to anon, authenticated
with check (
  status = 'pending'
  and payment_status = 'unpaid'
  and payment_method = 'not_selected'
);

drop policy if exists "Admins can read all bookings" on public.bookings;
create policy "Admins can read all bookings"
on public.bookings for select
to authenticated
using (public.is_mounjet_admin());

drop policy if exists "Admins can update bookings" on public.bookings;
create policy "Admins can update bookings"
on public.bookings for update
to authenticated
using (public.is_mounjet_admin())
with check (public.is_mounjet_admin());

drop policy if exists "Admins can delete bookings" on public.bookings;
create policy "Admins can delete bookings"
on public.bookings for delete
to authenticated
using (public.is_mounjet_admin());

-- IMPORTANT: after creating an admin user in Authentication > Users,
-- run the INSERT statement in README.md to grant that account the admin role.
-- Never expose a Supabase secret key in browser code or NEXT_PUBLIC variables.
