-- Schema cho cơ sở dữ liệu Pow trên Supabase
-- Tham chiếu: DESIGN.md mục 5

create table if not exists public.procedures (
  id text primary key check (id in ('dtm', 'gpmt', 'dkmt')),
  ten text not null,
  tom_tat text not null,
  can_cu text not null,
  tham_quyen jsonb not null check (jsonb_typeof(tham_quyen) = 'array'),
  ho_so jsonb not null check (jsonb_typeof(ho_so) = 'array'),
  quy_trinh jsonb not null check (jsonb_typeof(quy_trinh) = 'array'),
  thoi_han text not null,
  mau_van_ban text not null,
  cap_nhat date not null
);

create table if not exists public.emission_factors (
  id text primary key,
  loai text not null check (loai in ('nhien_lieu', 'luoi_dien')),
  ten text not null,
  don_vi_nhap text not null,
  nguon text not null,
  ef_co2 numeric check (ef_co2 is null or ef_co2 >= 0),
  ef_ch4 numeric check (ef_ch4 is null or ef_ch4 >= 0),
  ef_n2o numeric check (ef_n2o is null or ef_n2o >= 0),
  ncv numeric check (ncv is null or ncv > 0),
  khoi_luong_rieng numeric check (khoi_luong_rieng is null or khoi_luong_rieng > 0),
  he_so_dien numeric check (he_so_dien is null or he_so_dien >= 0),
  nam int,
  ghi_chu text,
  check (
    (loai = 'nhien_lieu' and ef_co2 is not null and ef_ch4 is not null and ef_n2o is not null and ncv is not null and he_so_dien is null)
    or
    (loai = 'luoi_dien' and he_so_dien is not null and nam is not null and ef_co2 is null and ef_ch4 is null and ef_n2o is null and ncv is null and khoi_luong_rieng is null)
  )
);

create table if not exists public.estimates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  ten_co_so text not null check (char_length(btrim(ten_co_so)) between 1 and 100),
  nam int not null check (nam between 2023 and 2026),
  dau_vao jsonb not null check (jsonb_typeof(dau_vao) = 'object'),
  scope1 numeric not null check (scope1 >= 0),
  scope2 numeric not null check (scope2 >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_estimates_user_updated
  on public.estimates (user_id, updated_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_estimates_updated_at on public.estimates;
create trigger trg_estimates_updated_at
  before update on public.estimates
  for each row
  execute function public.set_updated_at();

-- Bật Row Level Security (RLS) cho cả ba bảng
alter table public.procedures enable row level security;
alter table public.emission_factors enable row level security;
alter table public.estimates enable row level security;

-- Chính sách RLS cho procedures (anon và authenticated chỉ được đọc)
drop policy if exists "procedures_select_public" on public.procedures;
create policy "procedures_select_public"
  on public.procedures
  for select
  to anon, authenticated
  using (true);

-- Chính sách RLS cho emission_factors (anon và authenticated chỉ được đọc)
drop policy if exists "emission_factors_select_public" on public.emission_factors;
create policy "emission_factors_select_public"
  on public.emission_factors
  for select
  to anon, authenticated
  using (true);

-- Chính sách RLS cho estimates (chỉ authenticated được đọc, thêm, sửa, xóa bản của mình)
drop policy if exists "estimates_select_own" on public.estimates;
create policy "estimates_select_own"
  on public.estimates
  for select
  to authenticated
  using (user_id = auth.uid());

drop policy if exists "estimates_insert_own" on public.estimates;
create policy "estimates_insert_own"
  on public.estimates
  for insert
  to authenticated
  with check (user_id = auth.uid());

drop policy if exists "estimates_update_own" on public.estimates;
create policy "estimates_update_own"
  on public.estimates
  for update
  to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists "estimates_delete_own" on public.estimates;
create policy "estimates_delete_own"
  on public.estimates
  for delete
  to authenticated
  using (user_id = auth.uid());

-- Phân quyền rõ ràng (GRANT đúng quyền cần thiết và không hơn)
revoke all on table public.procedures from public, anon, authenticated;
grant select on table public.procedures to anon, authenticated;

revoke all on table public.emission_factors from public, anon, authenticated;
grant select on table public.emission_factors to anon, authenticated;

revoke all on table public.estimates from public, anon, authenticated;
grant select, insert, update, delete on table public.estimates to authenticated;
