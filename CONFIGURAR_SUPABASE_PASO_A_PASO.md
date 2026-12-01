# Configuración completa de Supabase para EducSex

Esta guía es necesaria para que funcionen el registro, inicio de sesión, perfiles, panel administrativo y formularios. El ZIP contiene el código, pero la base de datos debe crearse en TU proyecto de Supabase. No es posible conectarlo a una cuenta sin que tú pegues las credenciales privadas/públicas de tu proyecto en tu copia local.

## A. Crear el proyecto de base de datos

1. Entra a https://supabase.com/ y crea una cuenta o inicia sesión.
2. Selecciona **New project**.
3. Nombre sugerido: `educsex-villa-victoria`.
4. Crea una contraseña segura para la base de datos y guárdala en un lugar privado.
5. Selecciona una región cercana a México si está disponible.
6. Espera a que el proyecto termine de crearse.

## B. Crear las tablas y políticas

1. En el menú del proyecto entra a **SQL Editor**.
2. Selecciona **New query**.
3. Abre el archivo `database/esquema_supabase.sql` de este ZIP.
4. Copia TODO su contenido y pégalo en SQL Editor.
5. Presiona **Run**.
6. Debe terminar sin errores. Si aparece un error rojo, no sigas con el acceso: copia el mensaje exacto para corregirlo.
7. Abre **Table Editor** y comprueba que aparezcan, como mínimo, estas tablas:
   - `profiles`
   - `educational_contents`
   - `health_centers`
   - `local_statistics`
   - `library_resources`
   - `anonymous_messages`
   - `educational_surveys`
   - `quiz_attempts`
   - `user_bookmarks`

El SQL crea las tablas, activa Row Level Security (RLS), agrega las políticas de permisos, crea el perfil automáticamente al registrarse una cuenta y carga los datos municipales iniciales de Villa Victoria (2020 y 2023). También repara perfiles de cuentas que ya existían antes de instalar el esquema.

## C. Copiar URL y clave pública

1. En Supabase abre **Project Settings → API** (en algunas versiones aparece como **API Keys**).
2. Copia **Project URL**.
3. Copia la clave pública **anon** o **publishable**.
4. Abre en tu computadora `js/supabase-config.js`.
5. Sustituye los dos valores de ejemplo:

```js
window.EDUCSEX_SUPABASE_URL = "https://TU-PROYECTO.supabase.co";
window.EDUCSEX_SUPABASE_ANON_KEY = "PEGA-AQUI-TU-CLAVE-PUBLICA";
```

No escribas los signos `<` ni `>` ni espacios extra. Conserva las comillas. La URL debe terminar en `.supabase.co`. Guarda el archivo.

**Seguridad:** en el navegador solo se utiliza la clave pública anon/publishable. Nunca pegues `service_role`, `secret key` ni la contraseña de la base de datos en `supabase-config.js`, HTML o JavaScript.

## D. Habilitar el registro por correo

1. Abre **Authentication → Providers → Email**.
2. Comprueba que Email provider esté habilitado.
3. Comprueba que **Allow new users to sign up** esté habilitado en la configuración de Auth.
4. Para permitir acceso sin verificación, desactiva **Confirm email** en Authentication → Providers → Email. Si se deja activado, Supabase exigirá confirmar el correo.
5. Para una prueba escolar local puedes desactivar temporalmente la confirmación de correo y probar el registro inmediato. Antes de publicar el sistema, vuelve a evaluar esta decisión y configura un proveedor SMTP confiable.

Supabase puede limitar el envío de correos con su SMTP predeterminado. Para una plataforma real con varios estudiantes, configura SMTP propio desde Authentication → SMTP Settings.

## E. Configurar las direcciones permitidas

1. Abre **Authentication → URL Configuration**.
2. Para probar con VS Code Live Server, añade como Site URL la dirección exacta que muestra Live Server, normalmente `http://127.0.0.1:5500` o `http://localhost:5500`.
3. Añade esa misma dirección a **Redirect URLs**. Incluye también la ruta del proyecto si Supabase te la solicita.
4. Si usas el servidor incluido, ejecuta `npm install` y `npm start`; después añade `http://localhost:3000` como Site URL/Redirect URL.
5. No abras `index.html` con doble clic (`file://`); usa Live Server o `http://localhost`.

## F. Probar el registro y el inicio de sesión

1. Abre la aplicación desde Live Server o `http://localhost:3000`.
2. En la portada pulsa **Crear una cuenta**.
3. Registra nombre, correo válido, contraseña de al menos 8 caracteres y grupo/turno si corresponde.
4. Si la confirmación de correo está activa, abre el correo de Supabase y confirma la cuenta.
5. Regresa a EducSex e inicia sesión con ese correo y contraseña.
6. Debe abrirse el panel de estudiante.
7. En Supabase → Authentication → Users debe aparecer la cuenta.
8. En Table Editor → `profiles` debe existir una fila con el mismo UUID de usuario.

## G. Convertir tu cuenta en administradora

Primero crea tu cuenta normal desde EducSex y confirma el correo. Después:

1. Abre Supabase → SQL Editor → New query.
2. Sustituye el correo del ejemplo por el correo exacto de tu cuenta.
3. Ejecuta:

```sql
update public.profiles
set role = 'administrador'
where lower(email) = lower('TU_CORREO_REAL');
```

4. Comprueba que se actualizó una fila.
5. Cierra sesión en EducSex e inicia sesión nuevamente. El menú administrativo debe aparecer.

Para una persona de orientación usa `role = 'orientador'`. No habilites un selector público de roles: cualquier estudiante podría hacerse administrador.

## H. Qué hace cada tabla

| Tabla | Información guardada |
|---|---|
| `profiles` | Perfil, grupo, turno y rol de cada cuenta |
| `educational_contents` | Contenidos educativos creados por administración |
| `health_centers` | Centros de atención verificados y sus datos |
| `local_statistics` | Indicadores con año, territorio, unidad y fuente |
| `library_resources` | Recursos, documentos y enlaces educativos |
| `anonymous_messages` | Preguntas sin vincularlas a la cuenta del alumno |
| `educational_surveys` | Respuestas anónimas a la encuesta educativa |
| `quiz_attempts` | Calificaciones e intentos vinculados al alumno |
| `user_bookmarks` | Favoritos de cada usuario (estructura preparada) |

## I. Diagnóstico de errores comunes

- **“Falta configurar URL y clave”**: aún dejaste los textos de ejemplo en `js/supabase-config.js`.
- **“No se pudo contactar con Supabase”**: URL incorrecta, proyecto pausado, internet/CDN bloqueado o dominio no accesible.
- **“Invalid API key”**: copiaste una clave de otro proyecto o una clave secreta no compatible; usa anon/publishable.
- **“Invalid login credentials”**: correo/contraseña incorrectos, o la cuenta no terminó el registro.
- **“Email not confirmed”**: desactiva **Confirm email** en Authentication → Providers → Email si tu política permite el registro sin verificación.
- **“User already registered”**: el correo ya existe; inicia sesión o restablece la contraseña.
- **“Database error saving new user”**: el trigger de perfil no está creado o el SQL dio error. Vuelve a ejecutar el SQL actualizado y revisa Authentication → Logs.
- **“Faltan tablas” / “relation does not exist”**: no se ejecutó el SQL completo en el proyecto correcto.
- **“row-level security” / “permission denied”**: vuelve a ejecutar el SQL actualizado para aplicar políticas y permisos.
- **La cuenta existe pero no entra al panel**: ejecuta el SQL actualizado; incluye reparación/backfill de perfiles faltantes. Después vuelve a iniciar sesión.

## J. Revisión de la instalación

En SQL Editor ejecuta:

```sql
select id, email, full_name, role, created_at
from public.profiles
order by created_at desc;

select count(*) as total_usuarios from auth.users;
select count(*) as total_perfiles from public.profiles;

select to_regclass('public.educational_contents') as contenidos,
       to_regclass('public.health_centers') as centros,
       to_regclass('public.local_statistics') as estadisticas,
       to_regclass('public.library_resources') as biblioteca,
       to_regclass('public.anonymous_messages') as orientacion,
       to_regclass('public.educational_surveys') as encuestas,
       to_regclass('public.quiz_attempts') as evaluaciones;
```

El número de perfiles debe coincidir con el de usuarios Auth después de ejecutar el esquema/backfill. Si no coincide, comparte el resultado sin incluir contraseñas ni claves.

## K. Conservación de la información educativa

Este arreglo no elimina los módulos, explicaciones, métodos anticonceptivos, espacios para imágenes, estadísticas municipales, evaluaciones, mitos y realidades ni la estructura por ventanas de EducSex. El SQL inserta los datos iniciales de Villa Victoria de 2020 y 2023 con una clave única para evitar duplicarlos al volver a ejecutar el script.


## Permitir crear cuentas sin confirmar el correo

Para que el registro no solicite abrir un enlace de verificación, entra al proyecto Supabase que utiliza EducSex y abre **Authentication → Providers → Email**. Desactiva **Confirm email** y guarda los cambios. Esta opción se controla en Supabase, no desde HTML/JavaScript; el código de la plataforma ya está preparado para iniciar sesión inmediatamente cuando Supabase entregue una sesión. Mantén la contraseña como requisito de acceso.

**Importante sobre cuentas de otros programas:** el proyecto de Supabase configurado en `js/supabase-config.js` es el origen de las cuentas. Si EducSex y otro programa usan el mismo proyecto Supabase, comparten el directorio de usuarios. Para tener cuentas completamente independientes, cada programa debe utilizar un proyecto Supabase distinto y su propio esquema de base de datos. El botón Comenzar ahora limpia la sesión local anterior y no muestra automáticamente el usuario que estaba conectado; no elimina ninguna cuenta ni sus datos.
