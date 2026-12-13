# Verificación del módulo

Estado al 7 de diciembre de 2026: construcción en curso; no publicado. No se realizó prueba piloto con participantes.

## Cálculos revisados

- Posiciones: 16, 8, 4, 2, 1.
- 7 = 4 + 2 + 1 = 00111₂.
- 19 = 16 + 2 + 1 = 10011₂.
- 21 = 16 + 4 + 1 = 10101₂.
- 23 = 16 + 4 + 2 + 1 = 10111₂.
- 26 = 16 + 8 + 2 = 11010₂.
- 11001₂ = 16 + 8 + 1 = 25₁₀.
- Error del borrador: 11000₂ suma 24; para 26 se activa el bit 2 y queda 11010₂.
- Nuevos casos de error: 11000₂ = 24 y 10010₂ = 18; 01011₂ = 11 y 01101₂ = 13.
- Quiz: 01101₂ = 13, 10110₂ = 22, 10001₂ = 17, 01110₂ = 14 y 11100₂ = 28.
- Lecturas nuevas del quiz: 27 = 16 + 8 + 2 + 1 = 11011₂; 29 = 16 + 8 + 4 + 1 = 11101₂.

## Pruebas realizadas en navegador

Prueba en navegador el 7 dic. 2026, incluida la ruta reubicada `/docs/`: cinco secciones y anclas presentes; los selectores 0, 7, 19, 21, 26 y 31 y cambios de bits actualizan patrón y suma; ejercicios 7, 19 y 26 aceptan sus respuestas correctas y explican la suma; entradas vacía e incorrecta y un reintento muestran retroalimentación; las tres pistas del primer ejercicio no imprimen su respuesta antes del intento; las tres opciones de análisis de error responden según el caso; la lista es reactiva y persiste localmente. En viewport emulado de 390 px se muestran los cinco enlaces sin desbordamiento horizontal; también se probó a 320 px: la navegación, el explorador y la tarjeta de evaluación caben dentro del ancho. Con Espacio el explorador cambia el bit, actualiza la suma y conserva foco. Cálculos de contraste para pares representativos: texto principal 13.55:1; etiquetas verdes en papel 6.43:1 y panel verde claro 5.84:1; texto atenuado en tarjeta blanca 6.46:1 y en ilustración verde claro 5.31:1; texto blanco en tarjeta oscura 10.61:1; bit oscuro sobre posición verde 5.00:1; órbita y flecha oscurecidas, respectivamente, 5.31:1 y 6.46:1; anillo de foco 5.86:1; mensajes de error 7.83:1 y acierto 7.86:1. Los enlaces del video y de “Numbers” respondieron HTTP 200 el 7 dic. 2026; el enlace anterior a “number-systems” dio 404 y se corrigió a `/numbers/`. La página institucional consultada describe CC BY-SA 4.0 International; confirmar crédito/licencia durante la revisión final. No se confirmó el uso con lector de pantalla en dispositivo físico ni la reproducción en redes con restricciones. No se hizo prueba piloto humana.

Tras los ajustes de la misma fecha: los tres casos de corrección muestran opciones sin resultados previos; se comprobó respuesta correcta e incorrecta y reinicio del recorrido. El quiz detectó preguntas vacías y explicación vacía; con diez respuestas correctas mostró 100/100 y con tres errores mostró 70/100; mostró diez explicaciones y permitió repetir. A 390 px y 320 px no hubo desbordamiento horizontal en la página, el quiz ni la rúbrica. `node --check docs/app.js` y `git diff --check` pasaron. El título exacto del video se consultó mediante los metadatos públicos de YouTube oEmbed.

Una comprobación independiente con Node recalculó las tres conversiones, los tres casos de corrección y las respuestas numéricas de seis preguntas del quiz. A 320 px, el encabezado, el quiz y la rúbrica permanecieron dentro del ancho; tras calificar, el foco pasó al encabezado de la puntuación. Las preguntas de método y las explicaciones de los distractores se revisaron manualmente.

## Límites

El enlace y duración del video proceden del documento de Macrotarea 1; no se hizo una nueva revisión audiovisual del archivo completo en esta etapa. La nota de trabajo previa indica que los subtítulos candidatos no fueron cotejados con el audio. El aviso visible junto al video se retiró por solicitud del autor; no se afirma que los subtítulos estén corregidos. Los cálculos de contraste cubren pares representativos; no certifican conformidad WCAG de todos los estilos y estados. La puntuación automática del quiz cubre solo selecciones; la explicación escrita necesita revisión humana.

## Estado frente a las instrucciones de Macrotarea 2

| Parte | Estado actual | Pendiente para cumplir plenamente |
| --- | --- | --- |
| Introducción | Cinco partes navegables, audiencia, tres objetivos observables, secuencia de 205 minutos, apertura propuesta y fecha de evaluación. | El autor debe confirmar la apertura y revisar objetivos y tiempos. |
| Contenido | Video propio, guía textual, tiempo y finalidad de ambos; recurso externo solo en «Para profundizar». | Confirmar subtítulos corregidos con el audio, revisar crédito/licencia del recurso y reescribir el texto asistido con la voz del autor. |
| Interacción | Explorador, tres conversiones con pistas, tres casos de corrección, actividad constructiva «Arregla el sensor» e intercambio opcional con consigna y plan de presencia docente. | Revisar y reescribir la consigna opcional y confirmar sus fechas ficticias. El foro se propone para un curso activo; no se creó un foro ni se simularon participantes. |
| Evaluación | Quiz contextualizado con diez selecciones, puntuación automática, explicación breve y rúbrica analítica visible. | La explicación no se califica automáticamente. El autor debe desarrollar y aprobar tarea, preguntas y rúbrica; revisar que el caso alcance el nivel 3 de contextualización y que la evidencia escrita tenga una forma de valoración/entrega suficiente en un curso activo. |
| Cierre | Cuatro ideas, lista, siguiente paso y canal de consultas para un curso activo. | El autor debe revisar la redacción. |
| Publicación y PDF | Carpeta `docs/` lista para una revisión local. | Aún no se autorizó GitHub Pages, no hay enlace público probado en ventana privada ni PDF etiquetado con sus seis partes. No hay prueba piloto humana. El registro literal de prompts debe cotejarse y completarse antes del apéndice. |

**Conclusión:** la versión actual es revisable, pero no cumple todos los requisitos de Macrotarea 2. La actividad y el intercambio son borradores que el autor debe revisar. También siguen pendientes requisitos de evaluación, publicación y documentación para el PDF.

## Verificación del quiz por pregunta · 12 de diciembre de 2026

En la vista local se comprobó el flujo interactivo nuevo en navegador: diez preguntas con verificación individual; verificar sin seleccionar no consume intento; una respuesta incorrecta permite corregir y reduce el puntaje posible; una respuesta correcta en el segundo intento suma 7/10; una respuesta correcta en el tercero suma 4/10; tres errores agotan la pregunta, fijan 0 puntos y muestran la respuesta y explicación. El botón de resultado final no permite continuar mientras haya preguntas pendientes. Al completar todas, se genera un certificado local con calificación, cantidad de respuestas resueltas y fecha; incluye la acción de imprimir/guardar como PDF y explica que debe subirse manualmente a la plataforma. Se comprobó la vista a 390 px: el documento no desborda el ancho. No se generó un PDF de muestra ni se probó su carga en una plataforma.

La rúbrica se actualizó para los puntajes por intento: 10 puntos al acertar en el primero, 7 en el segundo, 4 en el tercero y 0 si se agotan los intentos. Cada criterio agrupa dos preguntas. Se quitó el reinicio global para que no permita evadir el límite de dos reintentos por pregunta.

## Identificación y prerrequisitos del certificado · 12 de diciembre de 2026

Se añadió al inicio un campo obligatorio para el nombre que aparecerá en el certificado. En navegador se comprobó que el nombre entra al certificado y no queda en `localStorage`. El cierre permanece deshabilitado al inicio y después de escribir solo el nombre. Se habilita únicamente después de confirmar la lectura del video o guía, usar el explorador, resolver correctamente las tres conversiones, responder los tres casos de error, completar las diez preguntas y escribir el nombre. Al faltar requisitos, la página los indica en una región de estado accesible. Se simuló completar las actividades previas y contestar el quiz; se generó el certificado con el nombre indicado y 100/100. A 390 px, los campos y el certificado no causaron desbordamiento horizontal. La confirmación de haber revisado el video o guía es autorreportada; las otras actividades se registran mediante interacción completada en la sesión del navegador. No se persisten ni se envían respuestas o nombre.

## Bitácora constructiva y requisito visual del quiz · 12 de diciembre de 2026

Se añadió «Audita una lectura» como actividad constructiva aparte de la práctica automática. La bitácora guía al estudiante con propósito, acciones, producto, lugar y plazo, criterio de avance, tiempo estimado y orientación si se atasca. Incluye tres lecturas ficticias: 13 con 01101₂, 22 con 10110₂ y 26 con la propuesta errónea 11000₂, que debe corregirse a 11010₂. Al verificar una respuesta incompleta o errónea, se conserva el formulario para corregir; con respuestas correctas aparece la opción de descargar la bitácora en texto. La secuencia de trabajo se actualizó a 205 minutos (3 h 25 min).

Las actividades que habilitan el quiz llevan la marca «REQUISITO PARA EL QUIZ», y la lista de evaluación enlaza a cada una. El botón «Verificar quiz completo» inicia deshabilitado. En navegador se confirmó que sigue deshabilitado tras completar solo la bitácora; después se completaron la revisión de contenido, el explorador, las tres conversiones, los tres casos de error, la bitácora y el nombre. Se contestaron las diez preguntas: una incorrecta habilitó corrección en dos reintentos y redujo el puntaje posible de 10 a 7; las demás se acertaron al primer intento. El botón se habilitó al completarse todo y generó un certificado de prueba con «Ana M. Rivera» y 97/100. La puntuación y el nombre se comprobaron en la página; no se guardó ni subió un PDF.

A 390 px, los cinco enlaces de navegación caben y `document.documentElement.scrollWidth` no supera el ancho disponible (375 CSS px en el viewport emulado de 390 px). La vista del certificado no produjo desbordamiento horizontal. Esta comprobación es emulada en navegador, no una prueba en teléfono físico.

## Rediseño de la actividad constructiva · 12 de diciembre de 2026

Se reemplazó «Audita una lectura» por «Arregla el sensor», una misión guiada en tres pasos: calcular qué representa 11000₂, cambiar bits para que el patrón represente 26 y explicar qué posición cambió y por qué. La explicación se puede descargar como archivo de texto y la actividad sigue siendo requisito para habilitar el quiz.

En la vista previa local se probó una entrada vacía y una lectura incorrecta; ambas pidieron corregir sin avanzar. Se comprobó que los bits empiezan bloqueados, se habilitan al calcular 24 y actualizan su suma al cambiar posiciones. Una combinación que sumaba 18 recibió retroalimentación; al ajustar el patrón a 11010₂, el paso de explicación se habilitó. La explicación completa marcó la actividad como completada y mostró la descarga; el navegador confirmó el archivo `actividad-arregla-el-sensor.txt`. El quiz siguió deshabilitado porque faltaban otros requisitos. A 390 px no hubo desbordamiento horizontal. Esta prueba se hizo en navegador emulado, no en un teléfono físico.

## Pasos independientes y práctica sin spoiler · 12 de diciembre de 2026

Se quitó la dependencia entre los tres pasos: leer el valor, corregir los bits y explicar el cambio. Cada paso se puede completar por separado y en cualquier orden; el quiz requiere los tres. La pantalla ya no muestra el patrón ni la suma debajo de los controles de bits. Una respuesta incorrecta solo pide revisar el patrón, sin revelar su suma.

En navegador se completaron los pasos en este orden: corregir los bits, explicar el cambio y leer el valor inicial. Los controles y campos de los tres pasos estaban disponibles desde el inicio. El paso de corrección rechazó el patrón inicial sin mostrar el total; tras activarse el bit de valor 2, confirmó que la selección representaba 26. El indicador mostró 3 de 3, mientras el quiz siguió deshabilitado por otros requisitos pendientes. Se descargó el archivo de explicación. A 390 px los tres pasos y los cinco enlaces de navegación caben sin desbordamiento horizontal. `node --check docs/app.js` y `git diff --check` pasaron.

## Intercambio opcional entre pares · 12 de diciembre de 2026

Se añadió a Interacción una consigna opcional de 15 minutos, fuera de los 205 minutos obligatorios. Pide publicar una conversión decimal a binario de cinco bits con su suma posicional, responder a una publicación con una comprobación concreta y seguir un criterio de exactitud y respeto. Propone publicación hasta el 13 de diciembre y respuesta hasta el 14 de diciembre de 2026, ambas fechas ficticias marcadas para revisión. Indica que el intercambio ocurriría en el foro del curso si estuviera activo, que no requiere participantes reales y que no afecta el quiz ni el certificado. Incluye un párrafo sobre la presencia docente los días 13 y 14 y el cierre el 15 de diciembre. En vista previa se comprobó que la consigna y la nota opcional aparecen en Interacción; a 390 px no hubo desbordamiento horizontal. Las fechas y la redacción siguen pendientes de aprobación y reescritura del autor.
