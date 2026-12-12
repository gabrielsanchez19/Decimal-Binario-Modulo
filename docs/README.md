# Del decimal al binario · EDPE 3077

Borrador estático, original y sin dependencias de ejecución. Esta carpeta `docs/` contiene el sitio listo para GitHub Pages. Los recursos internos usan rutas relativas y la práctica no envía respuestas a un servidor.

## Archivos

- `index.html`: cinco secciones, contenidos, práctica, quiz y rúbrica.
- `styles.css`: identidad visual responsive con tipografías de sistema.
- `app.js`: explorador, práctica guiada, tres casos de error, quiz, lista y avance.
- `REGISTRO_PROMPTS.md`: registro de prompts de esta etapa; cotejar con historial antes del apéndice final.
- `VERIFICACION.md`: resultados y límites de la revisión técnica.

## Vista local

Desde la raíz del repositorio, inicia la vista local en PowerShell con Node.js (ya instalado en este equipo):

```powershell
node .\preview.cjs
```

Abre `http://127.0.0.1:8765/`. Mantén abierta la terminal mientras navegas y presiona `Ctrl+C` para detener el servidor. No se requiere instalar paquetes. Si ese puerto ya está ocupado, usa `node .\preview.cjs 8766` y abre `http://127.0.0.1:8766/`.

Como alternativa rápida, `Invoke-Item .\docs\index.html` abre el archivo directamente en tu navegador. El comando `python -m http.server` solo funciona si Python está instalado; en este equipo `python.exe` es el alias de Microsoft Store y no inicia un servidor.

## Publicación posterior en GitHub Pages

Después de la revisión y autorización expresa del autor:

1. Confirma que esta carpeta `docs/` esté en la rama que se acuerde.
2. En GitHub, abre **Settings → Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch**, la rama y `/docs`.
4. Guarda y espera el estado de Pages.
5. Prueba la URL pública en una ventana privada y en un teléfono antes de compartirla.

Esta revisión está en el repositorio remoto para revisión. GitHub Pages no está activado y el sitio sigue sin publicarse.

## Autoría y revisión

Los objetivos y el alcance matemático se basan en la Macrotarea 1 del autor. La guía, las preguntas del quiz, el caso y la rúbrica siguen marcados como borradores asistidos por IA para revisión y reescritura del autor. La apertura es una fecha ficticia propuesta. El texto de transparencia indica herramienta, uso y verificaciones realizadas. No se declara prueba piloto humana ni revisión humana.
