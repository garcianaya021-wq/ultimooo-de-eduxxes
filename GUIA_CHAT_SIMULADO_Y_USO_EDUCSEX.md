# EducSex 3.3 — Guía de uso de la orientación simulada

## Qué incluye

El apartado Orientación anónima funciona como una biblioteca local de preguntas y respuestas preparadas e incorporadas en `js/app.js`. Incluye 44 preguntas organizadas en nueve categorías:

- Conceptos básicos
- Anatomía y pubertad
- Consentimiento y relaciones saludables
- Métodos anticonceptivos
- Infecciones de transmisión sexual
- Embarazo y prevención
- Diversidad, identidad y respeto
- Seguridad digital y violencia
- Atención y autocuidado

El estudiante puede seleccionar una categoría, abrir una pregunta, buscar palabras clave o escribir una pregunta propia. El programa intenta encontrar la coincidencia más relacionada en la biblioteca. Si no encuentra una respuesta suficiente, lo dice claramente y sugiere consultar las preguntas disponibles.

## Importante: no es una inteligencia artificial

Esta función es un chat simulado. No se conecta a servicios externos de inteligencia artificial, ChatGPT ni otro servicio, no requiere claves API, no necesita archivo `.env` y no genera respuestas nuevas. Las respuestas provienen del contenido editorial incluido en `js/app.js`. Para agregar o corregir información, edita el arreglo `EDUCSEX_FAQ` en ese archivo.

## Cómo iniciar EducSex

1. Abre Visual Studio Code en la carpeta `EducSex_Villa_Victoria_PRO`.
2. Abre una terminal integrada.
3. Ejecuta:

```powershell
npm.cmd install
npm.cmd start
```

4. Entra desde el navegador a `http://localhost:3000`.
5. Abre el apartado Orientación anónima.

La terminal debe permanecer abierta mientras se utiliza el programa.

## Privacidad

Las preguntas y respuestas se procesan localmente en el navegador. El chat no envía texto a un servicio de IA y no guarda intencionalmente el historial en la base de datos. La conversación solo permanece en la ventana actual y se borra al limpiar o recargar.

## Alcance y seguridad

La guía brinda información general y educativa. No diagnostica, prescribe, evalúa síntomas ni sustituye la consulta con personal de salud. Si la pregunta requiere una valoración clínica, recomienda acudir a una unidad de salud. Ante peligro inmediato en México, llama al 911.

## Carpetas de imágenes

- Métodos anticonceptivos: `assets/img/metodos/`
- Centros de salud: `assets/img/centros-salud/`

Conserva los nombres de archivo y los espacios previstos en la página al incorporar tus fotografías.
