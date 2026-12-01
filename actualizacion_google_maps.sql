-- EducSex Villa Victoria PRO
-- Agrega el campo para guardar el enlace directo de Google Maps de cada unidad.
-- Ejecutar en Supabase > SQL Editor una sola vez (es seguro volver a ejecutarlo).
alter table public.health_centers
  add column if not exists google_maps_url text;
