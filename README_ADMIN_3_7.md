# EducSex Villa Victoria PRO 3.7

Esta entrega conserva la aplicación original y amplía el área privada del administrador.

## Cambios incluidos
- Gestión existente de contenidos educativos, centros de salud, estadísticas, recursos y preguntas frecuentes.
- Editor general de textos persistidos en Supabase.
- Gestión de perfiles: consulta, edición de nombre/grupo/turno y eliminación protegida de cuentas normales.
- Registro de auditoría de altas, modificaciones y eliminaciones en las tablas administrables.
- La cuenta administradora y la sesión activa quedan protegidas contra eliminación desde el panel.
- La autorización real se aplica en Supabase mediante RLS y funciones SQL; no depende únicamente de ocultar botones.

## Base de datos existente
Si la base ya tiene el esquema y las migraciones de roles/editor de EducSex, aplica una sola vez:
`database/actualizacion_administracion_completa_3_7.sql`

No vuelvas a ejecutar `database/esquema_supabase.sql` sobre una instalación que ya contiene datos. Guarda el archivo SQL en GitHub como parte del historial del proyecto; GitHub no ejecuta automáticamente migraciones SQL contra Supabase.

## Seguridad
- Usa únicamente la clave pública `anon`/`publishable` en `js/supabase-config.js`.
- Nunca subas `service_role`, claves secretas ni contraseñas al repositorio.
- El borrado de cuentas se realiza mediante una función SQL `SECURITY DEFINER` que verifica el rol y bloquea la eliminación del administrador y de la propia sesión.
- La bitácora guarda metadatos de operación, no copias del contenido privado.

## Publicación
El repositorio contiene el código fuente, documentación y migración. Para que los cambios de base de datos existan en el proyecto alojado, la migración debe aplicarse en Supabase; subir el archivo a GitHub por sí solo no modifica una base de datos remota.
