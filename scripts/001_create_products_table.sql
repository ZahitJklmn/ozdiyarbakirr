-- Ürünler tablosunu oluştur
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null,
  price numeric(10,2) not null,
  image_url text not null,
  category text not null check (category in ('kebaplar', 'specialler', 'tavuk-menu', 'pideler', 'icecekler')),
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- RLS'yi etkinleştir
alter table public.products enable row level security;

-- Herkes ürünleri görebilir
create policy "products_select_all"
  on public.products for select
  using (true);

-- Sadece admin kullanıcısı ürün ekleyebilir
create policy "products_insert_admin"
  on public.products for insert
  with check (auth.jwt() ->> 'email' = 'ozdiyarbakirtokat@gmail.com');

-- Sadece admin kullanıcısı ürün güncelleyebilir
create policy "products_update_admin"
  on public.products for update
  using (auth.jwt() ->> 'email' = 'ozdiyarbakirtokat@gmail.com');

-- Sadece admin kullanıcısı ürün silebilir
create policy "products_delete_admin"
  on public.products for delete
  using (auth.jwt() ->> 'email' = 'ozdiyarbakirtokat@gmail.com');

-- Updated_at otomatik güncellemesi için trigger
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger products_updated_at
  before update on public.products
  for each row
  execute function public.handle_updated_at();
