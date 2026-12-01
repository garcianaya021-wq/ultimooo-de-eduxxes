-- EducSex 3.4 | Roles de acceso y editor general de contenido
-- Ejecutar DESPUÉS de database/esquema_supabase.sql en Supabase SQL Editor.
-- No guarda contraseñas en texto plano. La autenticación y el hash de contraseña
-- los administra Supabase Auth.

-- 1. Solamente el rol administrador tiene permisos de administración.
create or replace function public.educsex_is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles p
    where p.id = auth.uid()
      and p.role = 'administrador'::public.educsex_role
  );
$$;

revoke all on function public.educsex_is_admin() from public;
grant execute on function public.educsex_is_admin() to anon, authenticated;

-- Los perfiles heredados de orientador pasan al rol de usuario normal.
update public.profiles set role = 'usuario' where role = 'orientador'::public.educsex_role;

-- 2. Un solo administrador principal a la vez.
-- Si ya existen varios administradores, primero revisa y corrige sus roles manualmente.
create unique index if not exists educsex_single_administrator_idx
on public.profiles ((role))
where role = 'administrador'::public.educsex_role;

-- 3. Sobrescrituras de texto del sitio.
create table if not exists public.site_content_overrides (
  content_key text primary key,
  content_text text not null,
  updated_by uuid references public.profiles(id) on delete set null,
  updated_at timestamptz not null default now(),
  constraint site_content_key_length check (char_length(content_key) between 1 and 240),
  constraint site_content_text_length check (char_length(content_text) <= 12000)
);

alter table public.site_content_overrides enable row level security;

drop policy if exists "site_content_public_read" on public.site_content_overrides;
create policy "site_content_public_read"
on public.site_content_overrides
for select
to anon, authenticated
using (true);

drop policy if exists "site_content_admin_insert" on public.site_content_overrides;
create policy "site_content_admin_insert"
on public.site_content_overrides
for insert
to authenticated
with check (public.educsex_is_admin());

drop policy if exists "site_content_admin_update" on public.site_content_overrides;
create policy "site_content_admin_update"
on public.site_content_overrides
for update
to authenticated
using (public.educsex_is_admin())
with check (public.educsex_is_admin());

drop policy if exists "site_content_admin_delete" on public.site_content_overrides;
create policy "site_content_admin_delete"
on public.site_content_overrides
for delete
to authenticated
using (public.educsex_is_admin());

grant select on public.site_content_overrides to anon, authenticated;
grant insert, update, delete on public.site_content_overrides to authenticated;

-- 4. Protección adicional: las altas públicas siempre reciben rol usuario.
-- El trigger existente handle_new_educsex_user ya establece ese rol.
-- No se concede a usuarios autenticados permiso para modificar la columna role.
revoke update on public.profiles from authenticated;
grant update(full_name, group_name, turno) on public.profiles to authenticated;

-- 5. Promoción de la cuenta administradora:
-- Primero crea la cuenta en Supabase Dashboard > Authentication > Users > Add user.
-- Activa Auto Confirm User y define allí el correo y la contraseña permanentes.
-- Después sustituye el correo de abajo y ejecuta el bloque en SQL Editor.
-- El correo y el rol se guardan en profiles; la contraseña queda protegida en Supabase Auth.

-- do $$
-- declare
--   v_admin_email text := lower('CORREO_ADMINISTRADOR@EJEMPLO.COM');
--   v_admin_id uuid;
-- begin
--   select id into v_admin_id
--   from auth.users
--   where lower(email) = v_admin_email
--   limit 1;
--
--   if v_admin_id is null then
--     raise exception 'No existe esa cuenta en Supabase Auth. Créala primero en Authentication > Users.';
--   end if;
--
--   insert into public.profiles(id, full_name, email, role)
--   values (v_admin_id, 'Administrador EducSex', v_admin_email, 'administrador')
--   on conflict (id) do update
--     set email = excluded.email,
--         role = 'administrador',
--         updated_at = now();
-- end $$;

-- Verificación:
-- select p.id, p.full_name, p.email, p.role
-- from public.profiles p
-- where p.role = 'administrador';

-- 6. Biblioteca del chat simulado: el administrador puede crear, editar, ocultar y eliminar preguntas.
create table if not exists public.orientation_faq_entries (
  faq_key text primary key,
  category text not null,
  question text not null,
  keywords text[] not null default '{}',
  answer text not null,
  published boolean not null default true,
  updated_by uuid references public.profiles(id) on delete set null,
  updated_at timestamptz not null default now(),
  constraint orientation_faq_key_length check (char_length(faq_key) between 1 and 240),
  constraint orientation_faq_question_length check (char_length(question) between 3 and 240),
  constraint orientation_faq_answer_length check (char_length(answer) between 30 and 12000)
);

alter table public.orientation_faq_entries enable row level security;

drop policy if exists "faq_public_read_published" on public.orientation_faq_entries;
create policy "faq_public_read_published"
on public.orientation_faq_entries
for select
to anon, authenticated
using (published = true or public.educsex_is_admin());

drop policy if exists "faq_admin_insert" on public.orientation_faq_entries;
create policy "faq_admin_insert"
on public.orientation_faq_entries
for insert
to authenticated
with check (public.educsex_is_admin());

drop policy if exists "faq_admin_update" on public.orientation_faq_entries;
create policy "faq_admin_update"
on public.orientation_faq_entries
for update
to authenticated
using (public.educsex_is_admin())
with check (public.educsex_is_admin());

drop policy if exists "faq_admin_delete" on public.orientation_faq_entries;
create policy "faq_admin_delete"
on public.orientation_faq_entries
for delete
to authenticated
using (public.educsex_is_admin());

grant select on public.orientation_faq_entries to anon, authenticated;
grant insert, update, delete on public.orientation_faq_entries to authenticated;
