# EducSex Villa Victoria PRO

**Versión 3.3 — Plataforma educativa de salud sexual y reproductiva para la comunidad estudiantil de Villa Victoria, con enfoque inclusivo para mujeres y hombres.**

## Contenido y funciones que se conservan

- Portada y acceso a la plataforma.
- Registro, inicio de sesión y perfil de usuario mediante la configuración existente.
- Paneles y apartados educativos originales.
- Educación sexual integral, anatomía y pubertad, salud reproductiva, ITS y prevención.
- Métodos anticonceptivos ampliados, con 18 fichas, filtros y controles desplegables.
- Mitos y realidades, embarazo adolescente y estadísticas locales incluidas en el proyecto.
- Directorio de cinco establecimientos con sus enlaces directos de Google Maps.
- Encuesta educativa y funciones administrativas ya existentes.
- Espacios y carpetas para fotografías de métodos anticonceptivos y centros de salud.
- Diseño visual, navegación, estilos y recursos gráficos existentes.

## Directorio local

1. Hospital Municipal Guadalupe Victoria Bicentenario
2. Centro Médico Villa Victoria
3. Centro de Salud Rural Las Peñas
4. IMSS Bienestar - Centro de Salud Los Cedros
5. Curie Laboratorios Sucursal Villa Victoria

Los cinco lugares se muestran directamente aunque el servicio de base de datos no esté conectado. Los enlaces de Google Maps corresponden a los proporcionados para el proyecto. Confirma directamente con cada establecimiento sus servicios, horarios y disponibilidad.

## Configuración de datos

La aplicación conserva la configuración y las tablas existentes de Supabase. Para guardar enlaces de Maps desde el panel administrativo, utiliza `database/actualizacion_google_maps.sql` en Supabase SQL Editor, si corresponde a la configuración de tu proyecto.

## Orientación anónima: chat simulado local

El chat fue reemplazado por una biblioteca local de **44 preguntas y respuestas organizadas en nueve categorías**:

1. Conceptos básicos
2. Anatomía y pubertad
3. Consentimiento y relaciones saludables
4. Métodos anticonceptivos
5. Infecciones de transmisión sexual
6. Embarazo y prevención
7. Diversidad, identidad y respeto
8. Seguridad digital y violencia
9. Atención y autocuidado

El estudiante puede elegir una categoría, abrir preguntas sugeridas, buscar por palabras clave o escribir una pregunta propia. El programa compara el texto con la biblioteca y presenta la respuesta más relacionada. Si no encuentra una coincidencia suficiente, lo informa y ofrece preguntas que sí puede responder.

**Es un chat simulado, no una inteligencia artificial generativa.** Las respuestas están preparadas previamente en el archivo `js/app.js`, dentro de `EDUCSEX_FAQ`. No requiere claves API ni configuración de servicios externos. No envía preguntas a terceros y no guarda el historial en la base de datos; los mensajes se muestran temporalmente en la ventana del navegador.

Para agregar o corregir preguntas, edita el arreglo `EDUCSEX_FAQ` en `js/app.js`. Mantén cada registro con categoría, pregunta, palabras clave y respuesta.

## Instalación e inicio

1. Abre la carpeta `EducSex_Villa_Victoria_PRO` en Visual Studio Code.
2. Abre una terminal integrada.
3. Ejecuta:

```powershell
npm.cmd install
npm.cmd start
```

4. Abre `http://localhost:3000` en el navegador.
5. Mantén la terminal abierta mientras uses el programa.

No se necesita archivo `.env`, clave API ni conexión a un proveedor de IA para utilizar el chat simulado.

## Imágenes

- Métodos anticonceptivos: `assets/img/metodos/`
- Centros de salud: `assets/img/centros-salud/`

Conserva los nombres de archivo sugeridos en los archivos README de esas carpetas. Las imágenes deben ser adecuadas para un entorno escolar y contar con texto alternativo descriptivo.

## Privacidad y límites de la orientación

La conversación se procesa en el navegador y no se envía a servicios externos. Aun así, evita escribir datos personales en cualquier formulario o equipo compartido. La guía ofrece información general; no diagnostica, prescribe tratamientos ni sustituye la atención profesional. Para síntomas, pruebas, anticoncepción personalizada o posibles exposiciones, consulta a personal de salud. Ante peligro inmediato en México, llama al 911.

## Actualización de información

La información de la plataforma fue consultada en materiales educativos y páginas confiables. Los datos, servicios y recomendaciones pueden cambiar; es importante mantenerse actualizado y confirmar la información vigente con personal de salud y con cada establecimiento.


## Versión 3.5 — Panel administrativo reorganizado

- Se añadió un acceso independiente para Administrador y se conservó el acceso de Usuario normal.
- El registro público siempre crea perfiles con rol `usuario`; nunca permite elegir el rol administrador.
- El acceso administrativo comprueba el rol en la tabla `profiles` y rechaza cuentas de estudiante.
- Se añadió el editor visual general para actualizar títulos, descripciones y textos de las secciones desde la interfaz.
- Los cambios del editor se guardan en `site_content_overrides` con políticas RLS.
- Se añadieron acciones para editar registros existentes de contenidos educativos, centros de atención y estadísticas.
- Se añadió un gestor administrativo de preguntas y respuestas para crear, editar, ocultar y restaurar las entradas de la biblioteca del chat simulado.
- Se restringieron las funciones administrativas al rol `administrador`.
- Se agregaron las guías `docs/ROLES_ADMINISTRADOR_Y_EDITOR_GENERAL.md`, `database/actualizacion_roles_administrador.sql` y `database/asignar_administrador.sql`.
- Las contraseñas se administran de forma protegida por Supabase Auth; nunca se guardan como texto plano.


Cambios de interfaz 3.5:
- El administrador inicia en el inicio de EducSex y decide cuándo abrir el panel.
- El centro de administración presenta herramientas en tarjetas claras y ordenadas, sin contadores vacíos ni datos de relleno.
- Se añadió un acceso administrativo discreto en el inicio, visible únicamente para el administrador.
- Se corrigió una tarjeta duplicada del gestor de preguntas del chat.
- Se mantienen las páginas, contenidos, módulos, formularios y conexión de Supabase de la versión recibida.
