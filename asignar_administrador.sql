-- EducSex 3.4 | Asignar la cuenta administradora
-- PASO PREVIO OBLIGATORIO:
-- 1) En Supabase Dashboard abre Authentication > Users > Add user.
-- 2) Registra el correo y la contraseña permanentes que hayas elegido.
-- 3) Activa Auto Confirm User y crea la cuenta.
-- 4) Sustituye el correo de la variable siguiente por el mismo correo.
-- 5) Ejecuta este archivo en SQL Editor.
--
-- La contraseña NO se escribe aquí. Supabase Auth la almacena mediante hash seguro.
-- No compartas la contraseña con estudiantes ni la pegues en el código fuente.

do $$
declare
  v_admin_email text := lower('CORREO_ADMINISTRADOR@EJEMPLO.COM');
  v_admin_id uuid;
begin
  select id into v_admin_id
  from auth.users
  where lower(email) = v_admin_email
  limit 1;

  if v_admin_id is null then
    raise exception 'No existe esa cuenta en Supabase Auth. Créala primero en Authentication > Users y vuelve a ejecutar este archivo.';
  end if;

  if exists (
    select 1 from public.profiles
    where role = 'administrador'::public.educsex_role
      and id <> v_admin_id
  ) then
    raise exception 'Ya existe otra cuenta administradora. Revisa el administrador actual antes de reemplazarlo.';
  end if;

  insert into public.profiles(id, full_name, email, role)
  values (v_admin_id, 'Administrador EducSex', v_admin_email, 'administrador')
  on conflict (id) do update
    set email = excluded.email,
        role = 'administrador',
        updated_at = now();
end $$;

-- Comprueba que quedó asignado:
select id, full_name, email, role
from public.profiles
where role = 'administrador'::public.educsex_role;
