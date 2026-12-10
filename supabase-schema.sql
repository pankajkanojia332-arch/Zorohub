create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  razorpay_order_id text unique not null,
  razorpay_payment_id text,
  woo_order_id text,
  user_id uuid,
  customer jsonb not null,
  items jsonb not null,
  amount numeric not null,
  currency text not null default 'INR',
  payment_status text not null default 'pending',
  fulfillment_status text not null default 'new',
  payment_method text,
  payment_details jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz
);

alter table public.orders enable row level security;
alter table public.orders add column if not exists woo_order_id text;
alter table public.orders add column if not exists fulfillment_error text;

create index if not exists orders_user_id_idx on public.orders(user_id);
create index if not exists orders_created_at_idx on public.orders(created_at desc);
create index if not exists orders_payment_status_idx on public.orders(payment_status);

create table if not exists public.products (
  id text primary key,
  name text not null,
  category text not null,
  connector text not null default 'N/A',
  price numeric not null check (price >= 0),
  compatible_with jsonb not null default '[]'::jsonb,
  description text not null default '',
  size text not null default '',
  material text not null default '',
  weight text not null default '',
  image_url text,
  best_seller boolean not null default false,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz
);

create index if not exists products_category_idx on public.products(category);
create index if not exists products_active_idx on public.products(active);

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do update set public = excluded.public;

drop policy if exists "Public product image read" on storage.objects;
create policy "Public product image read"
on storage.objects for select
using (bucket_id = 'product-images');

drop policy if exists "Admin product image upload" on storage.objects;
create policy "Admin product image upload"
on storage.objects for insert
with check (
  bucket_id = 'product-images'
  and auth.jwt()->>'email' = 'pankajkanojia332@gmail.com'
);

drop policy if exists "Admin product image update" on storage.objects;
create policy "Admin product image update"
on storage.objects for update
using (
  bucket_id = 'product-images'
  and auth.jwt()->>'email' = 'pankajkanojia332@gmail.com'
);

drop policy if exists "Admin product image delete" on storage.objects;
create policy "Admin product image delete"
on storage.objects for delete
using (
  bucket_id = 'product-images'
  and auth.jwt()->>'email' = 'pankajkanojia332@gmail.com'
);
