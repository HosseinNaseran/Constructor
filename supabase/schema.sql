-- Constructor: database schema (run once in Supabase -> SQL Editor). Safe to re-run.

-- ---------- profiles ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text, first_name text, last_name text, phone text, nickname text, about text,
  height_unit text, height text, weight_unit text, weight text,
  birth_day text, birth_month text, birth_year text, gender text,
  avatar_url text
);
alter table public.profiles add column if not exists avatar_url text;
alter table public.profiles enable row level security;
drop policy if exists "own profile" on public.profiles;
create policy "own profile" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

-- ---------- newsletter and price alerts ----------
create table if not exists public.newsletter_subscribers (
  id bigint generated always as identity primary key,
  email text not null unique,
  created_at timestamptz default now(),
  constraint email_format check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$')
);
alter table public.newsletter_subscribers enable row level security;
drop policy if exists "anyone can subscribe" on public.newsletter_subscribers;
create policy "anyone can subscribe" on public.newsletter_subscribers
  for insert to anon, authenticated with check (true);

create table if not exists public.price_alerts (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  product_id int not null,
  product_title text not null,
  target_price numeric(10,2) not null check (target_price > 0),
  created_at timestamptz default now(),
  unique (user_id, product_id)
);
alter table public.price_alerts enable row level security;
drop policy if exists "own alerts" on public.price_alerts;
create policy "own alerts" on public.price_alerts
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ---------- addresses ----------
create table if not exists public.addresses (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null,
  receiver text not null,
  country text not null,
  state text not null default '',
  city text not null,
  postal_code text not null,
  address text not null,
  is_default boolean not null default false,
  created_at timestamptz default now()
);
alter table public.addresses enable row level security;
drop policy if exists "own addresses" on public.addresses;
create policy "own addresses" on public.addresses
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create or replace function public.set_default_address(p_id bigint) returns void
language sql as $$
  update public.addresses set is_default = (id = p_id) where user_id = auth.uid();
$$;

-- ---------- cart ----------
create table if not exists public.cart_items (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  product_id int not null,
  quantity int not null check (quantity between 1 and 5),
  product jsonb not null,
  created_at timestamptz default now(),
  primary key (user_id, product_id)
);
alter table public.cart_items enable row level security;
drop policy if exists "own cart" on public.cart_items;
create policy "own cart" on public.cart_items
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ---------- orders (created only through place_order) ----------
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  total numeric(10,2) not null,
  status text not null default 'Processing',
  address jsonb not null,
  contact jsonb not null,
  created_at timestamptz default now()
);
create table if not exists public.order_items (
  id bigint generated always as identity primary key,
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id int not null,
  title text not null,
  thumbnail text,
  unit_price numeric(10,2) not null,
  quantity int not null
);
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
drop policy if exists "own orders" on public.orders;
create policy "own orders" on public.orders for select using (auth.uid() = user_id);
drop policy if exists "own order items" on public.order_items;
create policy "own order items" on public.order_items for select using (
  exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid())
);

-- ---------- notifications ----------
create table if not exists public.notifications (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  type text not null default 'info',
  title text not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz default now()
);
alter table public.notifications enable row level security;
drop policy if exists "read own notifications" on public.notifications;
create policy "read own notifications" on public.notifications for select using (auth.uid() = user_id);
drop policy if exists "update own notifications" on public.notifications;
create policy "update own notifications" on public.notifications for update
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ---------- place_order: atomic order + items + empty cart + notification ----------
create or replace function public.place_order(p_address jsonb, p_contact jsonb)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order_id uuid;
  v_total numeric(10,2);
begin
  if auth.uid() is null then raise exception 'Not authenticated'; end if;

  select coalesce(sum((product->>'price')::numeric * quantity), 0)
    into v_total from cart_items where user_id = auth.uid();
  if v_total <= 0 then raise exception 'Your bag is empty.'; end if;

  insert into orders (user_id, total, address, contact)
    values (auth.uid(), v_total, p_address, p_contact)
    returning id into v_order_id;

  insert into order_items (order_id, product_id, title, thumbnail, unit_price, quantity)
    select v_order_id, product_id, product->>'title', product->>'thumbnail',
           (product->>'price')::numeric, quantity
    from cart_items where user_id = auth.uid();

  delete from cart_items where user_id = auth.uid();

  insert into notifications (user_id, type, title, message)
    values (auth.uid(), 'order', 'Order placed',
            'Your order #' || upper(left(v_order_id::text, 6)) || ' has been received.');

  return v_order_id;
end $$;

revoke all on function public.place_order(jsonb, jsonb) from public, anon;
grant execute on function public.place_order(jsonb, jsonb) to authenticated;

-- ---------- product questions (answers are written from the dashboard) ----------
create table if not exists public.product_questions (
  id bigint generated always as identity primary key,
  product_id int not null,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  author_name text not null,
  question text not null check (char_length(question) between 5 and 500),
  answer text,
  created_at timestamptz default now()
);
create index if not exists product_questions_product_id_idx on public.product_questions (product_id);
alter table public.product_questions enable row level security;
drop policy if exists "read questions" on public.product_questions;
create policy "read questions" on public.product_questions for select using (true);
drop policy if exists "ask question" on public.product_questions;
create policy "ask question" on public.product_questions for insert to authenticated
  with check (auth.uid() = user_id);

-- ---------- avatars bucket ----------
insert into storage.buckets (id, name, public) values ('avatars', 'avatars', true)
  on conflict (id) do nothing;
drop policy if exists "avatars public read" on storage.objects;
create policy "avatars public read" on storage.objects for select using (bucket_id = 'avatars');
drop policy if exists "avatars own insert" on storage.objects;
create policy "avatars own insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "avatars own update" on storage.objects;
create policy "avatars own update" on storage.objects for update to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
