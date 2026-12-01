-- EducSex Villa Victoria PRO | PostgreSQL / Supabase
-- Ejecutar en Supabase SQL Editor. Revisar políticas antes de publicar.

create extension if not exists pgcrypto;
do $$ begin
  create type public.educsex_role as enum ('usuario','orientador','administrador');
exception when duplicate_object then null; end $$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default 'Usuario',
  email text,
  group_name text,
  turno text,
  role public.educsex_role not null default 'usuario',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Completa columnas faltantes si la tabla profiles ya existía de una versión anterior.
alter table public.profiles add column if not exists full_name text not null default 'Usuario';
alter table public.profiles add column if not exists email text;
alter table public.profiles add column if not exists group_name text;
alter table public.profiles add column if not exists turno text;
alter table public.profiles add column if not exists role public.educsex_role not null default 'usuario';
alter table public.profiles add column if not exists created_at timestamptz not null default now();
alter table public.profiles add column if not exists updated_at timestamptz not null default now();

create or replace function public.handle_new_educsex_user()
returns trigger language plpgsql security definer set search_path=public
as $$
begin
  insert into public.profiles(id,full_name,email,group_name,turno,role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name','Usuario'),
    new.email,
    nullif(new.raw_user_meta_data->>'group_name',''),
    nullif(new.raw_user_meta_data->>'turno',''),
    'usuario'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_educsex on auth.users;
create trigger on_auth_user_created_educsex
after insert on auth.users
for each row execute procedure public.handle_new_educsex_user();

-- Repara perfiles faltantes y permite recuperar cuentas creadas antes de instalar este esquema.
insert into public.profiles(id,full_name,email,group_name,turno,role)
select
  u.id,
  coalesce(nullif(u.raw_user_meta_data->>'full_name',''),'Usuario'),
  u.email,
  nullif(u.raw_user_meta_data->>'group_name',''),
  nullif(u.raw_user_meta_data->>'turno',''),
  'usuario'::public.educsex_role
from auth.users u
on conflict (id) do nothing;

-- Función segura para que un usuario autenticado pueda reparar su propio perfil.
create or replace function public.ensure_educsex_profile()
returns public.profiles
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_profile public.profiles;
  v_claims jsonb;
begin
  if auth.uid() is null then
    raise exception 'Se requiere una sesión autenticada para crear el perfil.';
  end if;
  v_claims := auth.jwt();
  insert into public.profiles(id,full_name,email,group_name,turno,role)
  values (
    auth.uid(),
    coalesce(nullif(v_claims->'user_metadata'->>'full_name',''),'Usuario'),
    v_claims->>'email',
    nullif(v_claims->'user_metadata'->>'group_name',''),
    nullif(v_claims->'user_metadata'->>'turno',''),
    'usuario'::public.educsex_role
  )
  on conflict (id) do update
    set email = coalesce(public.profiles.email, excluded.email),
        full_name = case when public.profiles.full_name = 'Usuario' then excluded.full_name else public.profiles.full_name end
  returning * into v_profile;
  return v_profile;
end;
$$;
revoke all on function public.ensure_educsex_profile() from public;
grant execute on function public.ensure_educsex_profile() to authenticated;

create or replace function public.educsex_is_admin()
returns boolean language sql stable security definer set search_path=public
as $$ select exists(select 1 from public.profiles p where p.id=auth.uid() and p.role in ('administrador','orientador')) $$;

create table if not exists public.educational_contents (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  summary text,
  body text not null,
  source_url text,
  image_path text,
  published boolean not null default false,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.health_centers (
  id uuid primary key default gen_random_uuid(),
  official_name text not null,
  institution text,
  address text not null,
  locality text not null,
  phone text,
  services text[] not null default '{}',
  opening_hours text,
  source_url text,
  latitude numeric(10,7),
  longitude numeric(10,7),
  verified boolean not null default false,
  verified_at date,
  published boolean not null default false,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

alter table public.health_centers add column if not exists google_maps_url text;

create table if not exists public.local_statistics (
  id uuid primary key default gen_random_uuid(),
  year integer not null check(year between 1900 and 2100),
  territory text not null,
  indicator text not null,
  value numeric not null,
  unit text not null,
  age_group text,
  source text not null,
  source_url text,
  methodological_notes text,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.library_resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  resource_type text not null,
  description text,
  url text,
  file_path text,
  source_name text,
  published boolean not null default false,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.anonymous_messages (
  id uuid primary key default gen_random_uuid(),
  topic text not null,
  message text not null check(char_length(message) between 10 and 2000),
  status text not null default 'new' check(status in ('new','reviewing','closed')),
  reviewed_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.educational_surveys (
  id uuid primary key default gen_random_uuid(),
  group_name text,
  age_group text,
  topic_interest text not null,
  preferred_source text not null,
  importance text,
  suggestion text,
  knowledge_level text,
  confidence_level text,
  preferred_format text,
  access_barrier text,
  created_at timestamptz not null default now()
);
-- Extensión compatible: agrega campos del cuestionario ampliado sin borrar respuestas anteriores.
alter table public.educational_surveys add column if not exists knowledge_level text;
alter table public.educational_surveys add column if not exists confidence_level text;
alter table public.educational_surveys add column if not exists preferred_format text;
alter table public.educational_surveys add column if not exists access_barrier text;

create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  quiz_title text not null,
  score numeric(5,2) not null check(score between 0 and 100),
  correct_count integer not null,
  total_questions integer not null,
  answers jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.user_bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  content_id uuid references public.educational_contents(id) on delete cascade,
  resource_id uuid references public.library_resources(id) on delete cascade,
  created_at timestamptz not null default now(),
  constraint one_bookmark_target check (
    ((content_id is not null)::int + (resource_id is not null)::int) = 1
  )
);

-- Enable RLS
alter table public.profiles enable row level security;
alter table public.educational_contents enable row level security;
alter table public.health_centers enable row level security;
alter table public.local_statistics enable row level security;
alter table public.library_resources enable row level security;
alter table public.anonymous_messages enable row level security;
alter table public.educational_surveys enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.user_bookmarks enable row level security;

-- Profile: a user may read their own profile; staff can read all.
drop policy if exists "profile_read_self_or_staff" on public.profiles;
create policy "profile_read_self_or_staff" on public.profiles for select to authenticated
using(id=auth.uid() or public.educsex_is_admin());

-- Users can update only non-role fields; role changes are done in SQL by an authorized operator.
revoke update on public.profiles from authenticated;
grant update(full_name,group_name,turno) on public.profiles to authenticated;
drop policy if exists "profile_update_self" on public.profiles;
create policy "profile_update_self" on public.profiles for update to authenticated
using(id=auth.uid()) with check(id=auth.uid());

-- Published educational content is public; staff may manage all.
drop policy if exists "content_read_published" on public.educational_contents;
create policy "content_read_published" on public.educational_contents for select
using(published=true or public.educsex_is_admin());
drop policy if exists "content_staff_insert" on public.educational_contents;
create policy "content_staff_insert" on public.educational_contents for insert to authenticated
with check(public.educsex_is_admin());
drop policy if exists "content_staff_update" on public.educational_contents;
create policy "content_staff_update" on public.educational_contents for update to authenticated
using(public.educsex_is_admin()) with check(public.educsex_is_admin());
drop policy if exists "content_staff_delete" on public.educational_contents;
create policy "content_staff_delete" on public.educational_contents for delete to authenticated
using(public.educsex_is_admin());

-- Health centers: only verified and published records are visible to the public.
drop policy if exists "centers_read_published" on public.health_centers;
create policy "centers_read_published" on public.health_centers for select
using((published=true and verified=true) or public.educsex_is_admin());
drop policy if exists "centers_staff_insert" on public.health_centers;
create policy "centers_staff_insert" on public.health_centers for insert to authenticated
with check(public.educsex_is_admin());
drop policy if exists "centers_staff_update" on public.health_centers;
create policy "centers_staff_update" on public.health_centers for update to authenticated
using(public.educsex_is_admin()) with check(public.educsex_is_admin());
drop policy if exists "centers_staff_delete" on public.health_centers;
create policy "centers_staff_delete" on public.health_centers for delete to authenticated
using(public.educsex_is_admin());

-- Public statistics are readable; staff may manage.
drop policy if exists "stats_read_all" on public.local_statistics;
create policy "stats_read_all" on public.local_statistics for select using(true);
drop policy if exists "stats_staff_insert" on public.local_statistics;
create policy "stats_staff_insert" on public.local_statistics for insert to authenticated
with check(public.educsex_is_admin());
drop policy if exists "stats_staff_update" on public.local_statistics;
create policy "stats_staff_update" on public.local_statistics for update to authenticated
using(public.educsex_is_admin()) with check(public.educsex_is_admin());
drop policy if exists "stats_staff_delete" on public.local_statistics;
create policy "stats_staff_delete" on public.local_statistics for delete to authenticated
using(public.educsex_is_admin());

-- Library: only published resources are public.
drop policy if exists "resources_read_published" on public.library_resources;
create policy "resources_read_published" on public.library_resources for select
using(published=true or public.educsex_is_admin());
drop policy if exists "resources_staff_insert" on public.library_resources;
create policy "resources_staff_insert" on public.library_resources for insert to authenticated
with check(public.educsex_is_admin());
drop policy if exists "resources_staff_update" on public.library_resources;
create policy "resources_staff_update" on public.library_resources for update to authenticated
using(public.educsex_is_admin()) with check(public.educsex_is_admin());
drop policy if exists "resources_staff_delete" on public.library_resources;
create policy "resources_staff_delete" on public.library_resources for delete to authenticated
using(public.educsex_is_admin());

-- Anonymous orientation: insert only from anon/authenticated, no public select.
drop policy if exists "anonymous_message_insert" on public.anonymous_messages;
create policy "anonymous_message_insert" on public.anonymous_messages for insert to anon,authenticated
with check(status='new' and reviewed_by is null);
drop policy if exists "anonymous_message_staff_read" on public.anonymous_messages;
create policy "anonymous_message_staff_read" on public.anonymous_messages for select to authenticated
using(public.educsex_is_admin());
drop policy if exists "anonymous_message_staff_update" on public.anonymous_messages;
create policy "anonymous_message_staff_update" on public.anonymous_messages for update to authenticated
using(public.educsex_is_admin()) with check(public.educsex_is_admin());

-- Survey: anonymous insertion, no public reading.
drop policy if exists "survey_insert_public" on public.educational_surveys;
create policy "survey_insert_public" on public.educational_surveys for insert to anon,authenticated
with check(true);
drop policy if exists "survey_staff_read" on public.educational_surveys;
create policy "survey_staff_read" on public.educational_surveys for select to authenticated
using(public.educsex_is_admin());

-- Quiz results: users see and insert only their own records.
drop policy if exists "quiz_attempt_own_read" on public.quiz_attempts;
create policy "quiz_attempt_own_read" on public.quiz_attempts for select to authenticated
using(user_id=auth.uid() or public.educsex_is_admin());
drop policy if exists "quiz_attempt_own_insert" on public.quiz_attempts;
create policy "quiz_attempt_own_insert" on public.quiz_attempts for insert to authenticated
with check(user_id=auth.uid());
drop policy if exists "quiz_attempt_staff_delete" on public.quiz_attempts;
create policy "quiz_attempt_staff_delete" on public.quiz_attempts for delete to authenticated
using(public.educsex_is_admin());

-- Bookmarks: only owner.
drop policy if exists "bookmarks_owner_all" on public.user_bookmarks;
create policy "bookmarks_owner_all" on public.user_bookmarks for all to authenticated
using(user_id=auth.uid()) with check(user_id=auth.uid());

-- Grants used by Supabase REST API.
grant usage on schema public to anon, authenticated;
grant select on public.educational_contents,public.health_centers,public.local_statistics,public.library_resources to anon,authenticated;
grant insert on public.anonymous_messages,public.educational_surveys to anon,authenticated;
grant select,insert,update,delete on public.educational_contents,public.health_centers,public.local_statistics,public.library_resources to authenticated;
grant select,update on public.anonymous_messages to authenticated;
grant select on public.educational_surveys to authenticated;
grant select,insert,delete on public.quiz_attempts to authenticated;
grant select,insert,update,delete on public.user_bookmarks to authenticated;
grant select on public.profiles to authenticated;

create unique index if not exists local_statistics_unique_indicator on public.local_statistics(year,territory,indicator);

-- Datos municipales iniciales del material de investigación proporcionado para el proyecto.
-- Son NACIMIENTOS REGISTRADOS por madres adolescentes, no una tasa por cada 1,000 adolescentes.
insert into public.local_statistics(year,territory,indicator,value,unit,age_group,source,methodological_notes)
values
(2020,'Villa Victoria','Nacimientos registrados por madres adolescentes',424,'Número de registros','10 a 19 años','Material de investigación proporcionado para el proyecto, 2020','El porcentaje municipal reportado en la tabla es 18.56%.'),
(2020,'Villa Victoria','Nacimientos registrados por madres menores de 15 años',3,'Número de registros','Menores de 15 años','Material de investigación proporcionado para el proyecto, 2020','Conteo incluido dentro del total de 424.'),
(2020,'Villa Victoria','Nacimientos registrados por madres de 15 a 19 años',421,'Número de registros','15 a 19 años','Material de investigación proporcionado para el proyecto, 2020','Conteo incluido dentro del total de 424.'),
(2020,'Villa Victoria','Porcentaje de nacimientos registrados por madres adolescentes',18.56,'Porcentaje','10 a 19 años','Material de investigación proporcionado para el proyecto, 2020','Porcentaje publicado por municipio; no es tasa por cada 1,000 adolescentes.'),
(2023,'Villa Victoria','Nacimientos registrados por madres adolescentes',402,'Número de registros','10 a 19 años','Material de investigación proporcionado para el proyecto, 2023','El porcentaje municipal reportado en la tabla es 17.75%.'),
(2023,'Villa Victoria','Nacimientos registrados por madres menores de 15 años',7,'Número de registros','Menores de 15 años','Material de investigación proporcionado para el proyecto, 2023','Conteo incluido dentro del total de 402.'),
(2023,'Villa Victoria','Nacimientos registrados por madres de 15 a 19 años',395,'Número de registros','15 a 19 años','Material de investigación proporcionado para el proyecto, 2023','Conteo incluido dentro del total de 402.'),
(2023,'Villa Victoria','Porcentaje de nacimientos registrados por madres adolescentes',17.75,'Porcentaje','10 a 19 años','Material de investigación proporcionado para el proyecto, 2023','Porcentaje publicado por municipio; no es tasa por cada 1,000 adolescentes.')
on conflict (year,territory,indicator) do update set value=excluded.value,unit=excluded.unit,age_group=excluded.age_group,source=excluded.source,methodological_notes=excluded.methodological_notes;

-- Para asignar administración: ejecutar desde SQL Editor como propietario del proyecto,
-- sustituyendo el correo por la cuenta real autorizada. No se ofrece registro público de admins.
-- update public.profiles set role='administrador' where email='CORREO_ADMIN_AUTORIZADO';
