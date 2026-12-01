# EducSex 3.5 — Roles, administrador y editor general

## 1. Los dos roles de acceso

### Usuario normal / estudiante
- Puede crear su cuenta desde el formulario público.
- Al registrarse, el trigger de Supabase asigna automáticamente `role = 'usuario'`.
- Puede consultar las secciones educativas, utilizar la guía de orientación, responder encuestas y realizar evaluaciones.
- No puede acceder al panel administrativo ni escribir en las tablas de administración.

### Administrador
- Tiene un acceso separado en la pantalla inicial: pestaña **Administrador**.
- Requiere un correo y una contraseña que se configuran una sola vez en Supabase.
- Al iniciar sesión se comprueba que el perfil tenga exactamente el rol `administrador`.
- Después de iniciar sesión entra primero al inicio normal de EducSex; no se le redirige automáticamente al panel administrativo. Desde el inicio dispone de un acceso visible al centro de administración.
- Si un usuario normal intenta entrar por la pestaña de administrador, se cierra su sesión y se rechaza el acceso.
- Es el único rol con permisos administrativos. Las cuentas nuevas nunca reciben este rol desde el registro público.

## 2. Crear la cuenta permanente de administrador

No se debe guardar una contraseña en texto plano dentro de una tabla ni dentro de `index.html`, `app.js` o un archivo `.env`. Supabase Auth almacena la contraseña de forma protegida mediante hash.

1. Abre tu proyecto de Supabase.
2. Entra a **Authentication → Users**.
3. Selecciona **Add user**.
4. Escribe el correo que utilizará siempre la persona administradora.
5. Define una contraseña segura y guárdala en un lugar privado y seguro.
6. Activa **Auto Confirm User** para confirmar la cuenta.
7. Crea el usuario.
8. Abre el archivo `database/asignar_administrador.sql`.
9. Sustituye `CORREO_ADMINISTRADOR@EJEMPLO.COM` por el correo exacto que acabas de registrar.
10. Copia el contenido del archivo y ejecútalo en **SQL Editor** de Supabase.
11. La consulta final debe mostrar el correo con el rol `administrador`.

La contraseña no se incluye en el archivo SQL ni se comparte en el chat. Se puede cambiar posteriormente desde los mecanismos de administración de Supabase; no es recomendable considerar ninguna contraseña inmutable para siempre.

## 3. Actualizar las tablas y permisos

Si ya instalaste el esquema de EducSex 3.3:

1. Abre Supabase → SQL Editor.
2. Abre `database/actualizacion_roles_administrador.sql`.
3. Copia y ejecuta el archivo completo.
4. Después ejecuta `database/asignar_administrador.sql` con el correo real ya sustituido.

La migración crea `site_content_overrides`, configura sus políticas RLS y deja solamente al rol `administrador` con permisos de administración. Los perfiles heredados de `orientador` pasan a `usuario` para mantener los dos roles solicitados.

Si estás instalando EducSex desde cero, ejecuta primero `database/esquema_supabase.sql` y después la migración anterior. Finalmente crea y asigna la cuenta administradora.

## 4. Qué puede editar el administrador

### Editor general de la página
En el menú administrativo aparece **Editor general de la página**.

1. Entra al editor.
2. Pulsa **Activar modo edición**.
3. Navega por las secciones del menú.
4. Los títulos, subtítulos, párrafos y textos informativos editables se mostrarán con un contorno verde.
5. Selecciona el texto y escribe la nueva versión.
6. Utiliza la barra inferior para guardar todos los cambios, deshacer los cambios no guardados o salir del modo edición.

Los cambios se guardan en `public.site_content_overrides` y se aplican a los visitantes en las siguientes cargas de página.

Los botones, formularios, controles de navegación, código, lógica de las evaluaciones, archivos de imagen y configuración de la base de datos no se convierten en texto editable. Se mantienen protegidos para evitar que una modificación accidental rompa el sitio.

### Contenidos educativos
Desde **Gestionar contenidos**, el administrador puede:
- Crear contenidos con título, categoría, resumen y explicación completa.
- Consultar los contenidos registrados.
- Editar registros existentes.
- Publicar o retirar contenidos.
- Eliminar registros.

### Centros de atención
Desde **Gestionar centros**, puede:
- Registrar nombre oficial, institución, dirección y localidad.
- Actualizar teléfono, servicios, horario y enlace de Google Maps.
- Capturar coordenadas.
- Marcar la unidad como verificada y decidir si se publica.
- Editar o eliminar los registros.

La verificación debe realizarse directamente con cada institución antes de publicar horarios, servicios o teléfonos.

### Estadísticas
Desde **Gestionar estadísticas**, puede:
- Registrar año, territorio, indicador, valor y unidad.
- Añadir grupo de edad, fuente, enlace y notas metodológicas.
- Editar o eliminar indicadores existentes.

No se deben cambiar cifras sin conservar la fuente y el periodo correspondiente.

### Biblioteca de orientación simulada
Desde **Preguntas del chat**, el administrador puede:
- Crear preguntas nuevas y asignarlas a una categoría existente o nueva.
- Modificar la pregunta, sus palabras clave y la respuesta extensa.
- Ocultar temporalmente una pregunta sin borrarla.
- Eliminar una personalización y recuperar el contenido original incluido en el programa.
- Los cambios se guardan en `orientation_faq_entries` y el chat carga las versiones publicadas.

### Supervisión
El administrador también puede:
- Consultar indicadores generales del panel.
- Revisar y actualizar el estado de las preguntas anónimas que se hayan registrado en la bandeja.
- Consultar las respuestas de encuestas.
- Exportar los resultados de encuestas a CSV.

## 5. Seguridad y restricciones

- El registro público crea exclusivamente usuarios normales.
- El navegador nunca recibe la contraseña del administrador ni un hash de contraseña.
- La asignación del rol administrador se realiza desde SQL Editor, con permisos de propietario del proyecto.
- La tabla `profiles` no permite que un usuario normal modifique su propio rol.
- Las políticas RLS verifican el rol en la base de datos; ocultar botones no es la única protección.
- Se utiliza un índice único para impedir que haya más de una cuenta con el rol de administrador principal.
- No guardes contraseñas en el código fuente, en archivos compartidos ni en capturas.

## 6. Iniciar el proyecto

En Visual Studio Code abre la carpeta `EducSex_Villa_Victoria_PRO` y ejecuta:

```powershell
npm.cmd install
npm.cmd start
```

Abre `http://localhost:3000`.

La guía de orientación simulada local de EducSex 3.3 se conserva y no requiere Gemini ni claves API.


## 7. Cambios de presentación de la versión 3.5

- El panel administrativo se reorganizó en tarjetas amplias, con títulos y descripciones legibles.
- Se eliminaron los indicadores vacíos y los valores de ejemplo que podían parecer datos reales.
- Las herramientas se agruparon en contenido y presentación, e información y seguimiento.
- Se corrigió la tarjeta duplicada de preguntas del chat.
- El acceso al panel es voluntario: el administrador inicia en la página principal y abre el centro de administración cuando lo necesita.
- En la página principal aparece un acceso discreto que solo ve el rol administrador.
- Se conservaron las páginas educativas, formularios, base de datos, editor general y demás herramientas existentes.
