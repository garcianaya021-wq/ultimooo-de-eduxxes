-- EducSex 3.7 | Administración ampliada
-- Migración para el proyecto Supabase existente. No elimina tablas ni datos.
-- Aplicar una sola vez desde Supabase SQL Editor antes de publicar la versión 3.7.

create or replace function public.educsex_is_admin()
returns boolean language sql stable security definer set search_path=public as $$
  select exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='administrador'::public.educsex_role);
$$;
revoke all on function public.educsex_is_admin() from public;
grant execute on function public.educsex_is_admin() to anon, authenticated;

-- Bitácora: registra tipo de operación, tabla, identificador y actor; no copia el contenido privado de las filas.
create table if not exists public.admin_audit_log (
  id bigint generated always as identity primary key,
  table_name text not null,
  record_id text,
  operation text not null check (operation in ('INSERT','UPDATE','DELETE')),
  actor_id uuid,
  actor_email text,
  created_at timestamptz not null default now()
);
alter table public.admin_audit_log enable row level security;
drop policy if exists "admin_audit_read_admin" on public.admin_audit_log;
create policy "admin_audit_read_admin" on public.admin_audit_log for select to authenticated using (public.educsex_is_admin());
revoke all on public.admin_audit_log from anon, authenticated;
grant select on public.admin_audit_log to authenticated;

create or replace function public.educsex_write_audit_log()
returns trigger language plpgsql security definer set search_path=public as $$
declare
  v_id text;
  v_actor_email text;
begin
  if TG_OP='DELETE' then v_id := coalesce(to_jsonb(OLD)->>'id','');
  else v_id := coalesce(to_jsonb(NEW)->>'id',''); end if;
  select email into v_actor_email from auth.users where id=auth.uid();
  insert into public.admin_audit_log(table_name,record_id,operation,actor_id,actor_email)
  values(TG_TABLE_NAME,v_id,TG_OP,auth.uid(),v_actor_email);
  if TG_OP='DELETE' then return OLD; else return NEW; end if;
end;
$$;

-- Reemplaza triggers de auditoría para que la migración sea repetible.
do $$
declare t text;
begin
  foreach t in array array['educational_contents','health_centers','local_statistics','library_resources','profiles'] loop
    if to_regclass('public.'||t) is not null then
      execute format('drop trigger if exists educsex_audit_change on public.%I',t);
      execute format('create trigger educsex_audit_change after insert or update or delete on public.%I for each row execute function public.educsex_write_audit_log()',t);
    end if;
  end loop;
end $$;

-- Eliminación de cuenta Auth desde una función protegida. No permite borrar al administrador
-- principal ni la propia sesión. La eliminación de auth.users activa las reglas FK existentes.
create or replace function public.educsex_admin_delete_user(target_user_id uuid)
returns text language plpgsql security definer set search_path=public,auth as $$
declare target_role public.educsex_role;
begin
  if not public.educsex_is_admin() then raise exception 'Operación exclusiva del administrador.'; end if;
  if target_user_id is null or target_user_id=auth.uid() then raise exception 'No puedes eliminar tu propia cuenta.'; end if;
  select role into target_role from public.profiles where id=target_user_id;
  if target_role is null then raise exception 'No se encontró el perfil solicitado.'; end if;
  if target_role='administrador'::public.educsex_role then raise exception 'La cuenta administradora está protegida.'; end if;
  delete from auth.users where id=target_user_id;
  if not found then raise exception 'No se encontró la cuenta de autenticación.'; end if;
  return 'Cuenta eliminada correctamente.';
end;
$$;
revoke all on function public.educsex_admin_delete_user(uuid) from public;
grant execute on function public.educsex_admin_delete_user(uuid) to authenticated;

-- Los usuarios autenticados solo pueden actualizar sus datos personales no sensibles.
revoke update on public.profiles from authenticated;
grant update(full_name,group_name,turno) on public.profiles to authenticated;
drop policy if exists "profiles_admin_update" on public.profiles;
create policy "profiles_admin_update" on public.profiles for update to authenticated
using(public.educsex_is_admin()) with check(public.educsex_is_admin());

-- Asegura permisos de lectura de perfiles para la pantalla administrativa (RLS restringe a admin).
grant select on public.profiles to authenticated;

comment on table public.admin_audit_log is 'Bitácora de operaciones administrativas de EducSex; solo lectura para administrador.';
