-- EDUCSEX: ejecutar en Supabase > SQL Editor después de esquema_supabase.sql

-- 1. Comprobar que existen las tablas principales.
select
  to_regclass('public.profiles') as perfiles,
  to_regclass('public.educational_contents') as contenidos,
  to_regclass('public.health_centers') as centros,
  to_regclass('public.local_statistics') as estadisticas,
  to_regclass('public.library_resources') as biblioteca,
  to_regclass('public.anonymous_messages') as orientacion,
  to_regclass('public.educational_surveys') as encuestas,
  to_regclass('public.quiz_attempts') as evaluaciones,
  to_regclass('public.user_bookmarks') as favoritos;

-- 2. Comparar cuentas Auth con perfiles.
select (select count(*) from auth.users) as usuarios_auth,
       (select count(*) from public.profiles) as perfiles_creados;

-- 3. Revisar los perfiles creados.
select id, email, full_name, group_name, turno, role, created_at
from public.profiles
order by created_at desc;

-- 4. Comprobar que existe el trigger de creación automática de perfil.
select trigger_name, event_manipulation, action_timing, action_statement
from information_schema.triggers
where event_object_schema = 'auth'
  and event_object_table = 'users'
  and trigger_name = 'on_auth_user_created_educsex';

-- 5. Comprobar que existen datos iniciales de Villa Victoria.
select year, territory, indicator, value, unit, source
from public.local_statistics
where territory = 'Villa Victoria'
order by year, indicator;

-- 6. Verificar el tipo de rol.
select enumlabel as rol_disponible
from pg_enum e
join pg_type t on t.oid = e.enumtypid
join pg_namespace n on n.oid = t.typnamespace
where n.nspname = 'public' and t.typname = 'educsex_role'
order by e.enumsortorder;
