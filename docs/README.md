# Del decimal al binario · EDPE 3077

Sitio estático, original y sin dependencias de ejecución, publicado en [GitHub Pages](https://gabrielsanchez19.github.io/Decimal-Binario-Modulo/). Esta carpeta `docs/` contiene el módulo. Los recursos internos usan rutas relativas y la práctica no envía respuestas a un servidor.

## Archivos

- `index.html`: cinco secciones, contenidos, práctica, mini tarea con rúbrica y quiz con sus criterios.
- `styles.css`: identidad visual responsive con tipografías de sistema.
- `app.js`: explorador, práctica guiada, tres casos de error, «Arregla el sensor», ficha de evaluación, quiz con intentos, certificado con anexo, lista y avance.
- `REGISTRO_PROMPTS.md`: registro de prompts de esta etapa; cotejar con historial antes del apéndice final.
- `VERIFICACION.md`: resultados y límites de la revisión técnica.

## Vista local

Desde la raíz del repositorio, inicia la vista local en PowerShell con Node.js (ya instalado en este equipo):

```powershell
node .\preview.cjs
```

Abre `http://127.0.0.1:8765/`. Mantén abierta la terminal mientras navegas y presiona `Ctrl+C` para detener el servidor. No se requiere instalar paquetes. Si ese puerto ya está ocupado, usa `node .\preview.cjs 8766` y abre `http://127.0.0.1:8766/`.

Como alternativa rápida, `Invoke-Item .\docs\index.html` abre el archivo directamente en tu navegador. El comando `python -m http.server` solo funciona si Python está instalado; en este equipo `python.exe` es el alias de Microsoft Store y no inicia un servidor.

## Publicación en GitHub Pages

URL pública: https://gabrielsanchez19.github.io/Decimal-Binario-Modulo/

La publicación ya fue autorizada y activada con **Settings → Pages → Deploy from a branch → main → /docs**. Cada actualización de `main` que active una compilación de Pages vuelve a desplegar el sitio; los cambios del módulo deben estar dentro de `docs/` para aparecer en la página.

Después de subir cambios, revisa el resultado de **pages build and deployment** en **Actions** y espera a que termine. Comprueba la URL pública; si el navegador conserva una versión anterior, recarga sin caché. El 14 de diciembre de 2026 el enlace público respondió HTTP 200 en una solicitud sin autenticación. El registro de verificación conserva las comprobaciones anteriores y sus límites.

## Autoría y revisión

Los objetivos y el alcance matemático se basan en la Macrotarea 1 del autor. El 14 de diciembre de 2026 el autor indicó que ve bien los materiales actuales, confirmó que su video de Macrotarea 1 está bien y reportó haber probado el módulo sin problemas. Las notas de transparencia de los materiales identifican la herramienta de IA, su uso y las verificaciones documentadas. La apertura y las fechas del intercambio siguen presentadas como propuestas ficticias; el autor no solicita ajustarlas.

El 14 de diciembre el autor confirmó que lo probaron él y su novia. Indicó que ella no conocía el tema previamente y no encontró problemas. El dispositivo, navegador, fecha exacta y alcance de ese recorrido no se especificaron; tampoco se reportaron cambios derivados de la prueba. Se registra como piloto informado por el autor, sin atribuir al asistente una observación directa de esa prueba. Más tarde, el autor confirmó que comprobó el funcionamiento completo en su celular; no indicó modelo ni navegador y su reporte precede al cambio a conversión inversa. No consta una prueba con lector de pantalla.

La evaluación ahora incluye una mini tarea de 15 minutos en la que el estudiante interpreta los patrones dados 10111₂ y 11011₂, calcula sus decimales y muestra sus sumas y decide cuál activa un aviso. Una rúbrica de cuatro criterios permite una valoración docente sobre 20 puntos, separada de los 100 puntos automáticos del quiz. El certificado incorpora un anexo con la ficha, la explicación del sensor y la declaración de IA del estudiante. La ruta obligatoria suma 220 minutos; el intercambio opcional de 15 minutos queda fuera de ese total.

«Arregla el sensor» comprueba la posición que se debe activar y la diferencia numérica antes de guardar la explicación para revisión humana. La ficha verifica campos completos y formato; no atribuye una nota automática al razonamiento. Editar la ficha, el nombre o la explicación del sensor retira el certificado anterior para que deba regenerarse con los datos actuales. Los datos de identificación y las respuestas permanecen en memoria durante la sesión y se pierden al recargar; solo la lista de cierre usa almacenamiento local.

El 14 de diciembre de 2026 pasaron 50 comprobaciones de flujo en Chromium, incluyendo vista emulada a 320 y 390 px y exportación de un certificado con anexo de dos páginas. Los documentos de entrega de la Macrotarea, Word editable y PDF etiquetado, se prepararon en una carpeta dedicada de Documents, fuera de este repositorio. Incluyen las seis partes, capturas, el piloto reportado y 54 mensajes en el apéndice de prompts; queda la revisión personal del autor de los textos nuevos. Los datos técnicos no especificados del piloto se identifican como tales.
