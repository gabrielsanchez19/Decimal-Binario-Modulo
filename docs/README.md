# Del decimal al binario · EDPE 3077

Borrador estático, original y sin dependencias de ejecución. Esta carpeta `docs/` contiene el sitio listo para GitHub Pages. Los recursos internos usan rutas relativas y la práctica no envía respuestas a un servidor.

## Archivos

- `index.html`: cinco secciones, contenidos, práctica, quiz y rúbrica.
- `styles.css`: identidad visual responsive con tipografías de sistema.
- `app.js`: explorador, práctica guiada, tres casos de error, quiz, lista y avance.
- `REGISTRO_PROMPTS.md`: registro de prompts de esta etapa; cotejar con historial antes del apéndice final.
- `VERIFICACION.md`: resultados y límites de la revisión técnica.

## Vista local

Desde la raíz del repositorio, sirve el proyecto en PowerShell:

```powershell
python -m http.server 8000
```

Abre `http://localhost:8000/docs/`. No se requiere instalar paquetes.

También puedes abrir `docs/index.html` directamente en el navegador. Si el puerto 8000 devuelve `ERR_EMPTY_RESPONSE` por un servidor anterior que quedó abierto, inicia uno nuevo en otro puerto con `python -m http.server 8765` y visita `http://localhost:8765/docs/`.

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
