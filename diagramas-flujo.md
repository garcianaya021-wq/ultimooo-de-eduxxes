# Diagramas de flujo propuestos

## Inicio de sesión y control de roles
```mermaid
flowchart TD
 A([Portada]) --> B[Seleccionar iniciar sesión o registro]
 B --> C[Supabase Auth valida credenciales]
 C --> D{¿Credenciales válidas?}
 D -- No --> E[Mostrar error y permitir reintento]
 E --> B
 D -- Sí --> F[Consultar perfil en profiles]
 F --> G{Rol}
 G -- usuario --> H[Panel de estudiante]
 G -- orientador --> I[Panel de orientación]
 G -- administrador --> J[Panel administrativo]
 H --> K[Consultar módulos, evaluaciones y recursos]
 I --> L[Revisar mensajes según permisos]
 J --> M[Gestionar contenidos, centros, estadísticas y biblioteca]
```

## Pregunta anónima
```mermaid
flowchart TD
 A([Ventana de orientación]) --> B[Leer aviso de privacidad]
 B --> C[Seleccionar tema y redactar duda general]
 C --> D[Confirmar que no incluyó datos identificables]
 D --> E{¿Formulario válido?}
 E -- No --> F[Mostrar validación]
 F --> C
 E -- Sí --> G[Insertar anonymous_messages]
 G --> H[Confirmación de envío anónimo]
 H --> I[Personal autorizado revisa bandeja]
 I --> J[Actualizar estado]
```

## Evaluación
```mermaid
flowchart TD
 A([Abrir evaluación]) --> B[Mostrar pregunta]
 B --> C[Seleccionar respuesta]
 C --> D{¿Hay respuesta?}
 D -- No --> E[Solicitar selección]
 E --> C
 D -- Sí --> F{¿Quedan preguntas?}
 F -- Sí --> B
 F -- No --> G[Calcular puntaje]
 G --> H[Guardar intento si inició sesión]
 H --> I[Mostrar retroalimentación]
```
