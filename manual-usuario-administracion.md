# Manual rápido de usuario

1. Abre la portada y selecciona **Entrar a la plataforma**.
2. Si ya tienes cuenta, inicia sesión. Si no, crea una cuenta con nombre, correo y contraseña.
3. Después de validar el acceso, se abre el panel correspondiente a tu rol.
4. Usa el menú lateral para abrir cada módulo en una ventana independiente.
5. En **Evaluaciones**, contesta todas las preguntas y revisa la retroalimentación.
6. En **Estadísticas locales**, consulta la comparación de 2020 y 2023.
7. En **Orientación anónima**, escribe una duda general sin incluir datos personales.
8. En **Mi perfil**, revisa tus intentos de evaluación.
9. Para terminar, selecciona **Cerrar sesión**.

# Manual rápido de administración

1. Inicia sesión con una cuenta cuyo rol haya sido asignado como `administrador` u `orientador` desde Supabase.
2. Abre el panel administrativo.
3. Usa Gestionar contenidos para guardar material y elegir si se publica.
4. Usa Gestionar centros para registrar una unidad después de verificar su información.
5. Usa Gestionar estadísticas para añadir un indicador con año, territorio, unidad y fuente.
6. Usa Gestionar biblioteca para registrar recursos y enlaces institucionales.
7. Revisa la bandeja de orientación y actualiza el estado de los mensajes.
8. No publiques teléfonos, domicilios ni horarios sin comprobarlos.

## Administración ampliada 3.7

El panel privado incorpora además:
- **Usuarios y cuentas:** consulta perfiles; permite actualizar nombre, grupo y turno; permite eliminar cuentas normales mediante la función SQL protegida `educsex_admin_delete_user`. La cuenta con rol `administrador` y la sesión actual no se pueden eliminar desde el panel.
- **Registro de actividad:** consulta operaciones INSERT, UPDATE y DELETE sobre contenidos educativos, centros de salud, estadísticas, recursos y perfiles. La bitácora almacena tabla, identificador, operación, actor y fecha; no duplica el contenido de las filas.
- **Protección en base de datos:** las operaciones siguen sujetas a RLS y a `educsex_is_admin()`. Ocultar o eliminar herramientas en la interfaz no sustituye las políticas de seguridad.

### Migración requerida
Para una base de datos que ya utiliza EducSex, aplica una sola vez `database/actualizacion_administracion_completa_3_7.sql` en Supabase SQL Editor. No vuelvas a ejecutar el esquema inicial si ya tienes las tablas y datos. El archivo SQL se conserva en el repositorio para control de versiones; subirlo a GitHub no lo ejecuta automáticamente en Supabase.
