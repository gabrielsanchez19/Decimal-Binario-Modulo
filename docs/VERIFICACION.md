# Verificación del módulo

Estado actualizado al 14 de diciembre de 2026: publicado en https://gabrielsanchez19.github.io/Decimal-Binario-Modulo/ desde `main`, carpeta `/docs`. El enlace público respondió HTTP 200 en una solicitud sin autenticación en esta revisión. El autor reportó que lo probaron él y su novia; ella no conocía el tema y no encontró problemas. El autor confirmó después el funcionamiento completo en su celular, antes del cambio a conversión inversa; no especificó modelo ni navegador. Las comprobaciones fechadas que siguen describen la versión y las condiciones de cada momento; algunos comportamientos se modificaron después, como se documenta en las entradas posteriores.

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

El enlace y duración del video proceden del documento de Macrotarea 1. El 14 de diciembre el autor confirmó que ese video está bien y tiene los elementos requeridos. Se registra como confirmación del autor; no representa un nuevo cotejo completo entre audio y subtítulos realizado por el asistente. Los cálculos de contraste cubren pares representativos; no certifican conformidad WCAG de todos los estilos y estados. La puntuación automática del quiz cubre solo selecciones. «Arregla el sensor» comprueba datos numéricos concretos; la explicación y la nueva ficha de evaluación se conservan para revisión docente. Guardar la ficha comprueba su integridad y formato, sin asignar nota ni afirmar que el razonamiento sea correcto.

## Estado frente a las instrucciones de Macrotarea 2

| Parte | Estado actual | Pendiente para cumplir plenamente |
| --- | --- | --- |
| Introducción | Cinco partes navegables, audiencia, tres objetivos observables, secuencia de 220 minutos, apertura propuesta y fecha de evaluación. El autor indica que ve bien los materiales y no considera necesario ajustar las fechas ficticias. | Reflejar la versión final de objetivos y tiempos en el mapa de alineación del PDF. |
| Contenido | Video propio confirmado por el autor como adecuado; guía textual, tiempo y finalidad de ambos. Recurso externo solo en «Para profundizar»; crédito institucional y licencia CC BY-SA 4.0 corroborados el 14 de diciembre. | Declarar con precisión en el PDF la ayuda de IA y qué verificó el autor. No atribuir al asistente un cotejo completo de los subtítulos. |
| Interacción | Explorador, tres conversiones con pistas, tres casos de corrección, «Arregla el sensor» con comprobación de posición y diferencia, e intercambio opcional con consigna y plan de presencia docente. El usuario confirmó que la consigna se utilizará y mantiene las fechas ficticias. | El intercambio ocurriría en el foro del curso si estuviera activo; no requiere participantes reales. La explicación del sensor queda adjunta para revisión humana, sin calificación automática. |
| Evaluación | Mini tarea contextualizada: el estudiante prepara una ficha para configurar el aviso de un prototipo, convierte los patrones ficticios 10111₂ y 11011₂ a decimal, muestra sus sumas y justifica su decisión. Incluye instrucciones, rúbrica analítica de cuatro criterios sobre 20 puntos, declaración de IA y entrega como anexo del certificado. Se conserva el quiz sobre 100 puntos con sus propios criterios. | El autor debe revisar y poder explicar las nuevas instrucciones y niveles de la rúbrica. Justificar el contexto de aplicación en el PDF. En un curso activo, la persona docente valoraría la ficha; no se simula esa valoración. |
| Cierre | Cuatro ideas, lista actualizada con ficha y sensor, entrega del certificado con anexo y canal de consultas para un curso activo. | Documentar la versión final en el PDF. |
| Publicación y PDF | GitHub Pages activo. Word editable y PDF etiquetado preparados fuera del repositorio con seis partes, capturas y 54 mensajes en el apéndice. El autor confirmó un piloto con su pareja, quien no conocía el tema y no encontró problemas. | Revisar personalmente los nuevos textos. Dispositivo, navegador, fecha exacta y alcance del piloto no especificados; no se atribuye observación directa al asistente. |

La publicación ya está resuelta y se incorporó evidencia propia de procedimiento en Evaluación con una rúbrica docente. Las fechas ficticias se conservan por decisión del autor. Los documentos Word y PDF ya están preparados e incorporan el piloto reportado por el autor. No se declara una evaluación docente ni se inventan detalles técnicos de esa prueba.

## Confirmaciones del autor y revisión documental · 14 de diciembre de 2026

El autor señaló que ve bien los materiales, confirmó que el video es el de su Macrotarea 1 y reportó: «Lo he probado y todo chillin». Se registra una revisión y prueba informada por el propio autor, sin atribuirle una prueba con lector de pantalla, teléfono físico ni participantes independientes que no haya descrito. También indicó que las fechas propuestas no requieren ajustes y que el PDF se hará después de resolver lo pendiente.

Se comprobó nuevamente el acceso público del módulo (HTTP 200 sin autenticación). El recurso «Numbers» respondió HTTP 200; su página identifica al University of Canterbury Computer Science Education Research Group y enlaza la licencia Creative Commons Attribution-ShareAlike 4.0 International. Esos datos coinciden con el crédito del apartado «Para profundizar». Esta consulta no es una nueva prueba funcional de las actividades.

Se actualizaron el README principal, el README del sitio y este registro para reflejar la publicación y separar el quiz de la explicación del sensor. Se conserva el historial de las pruebas anteriores sin presentar sus versiones antiguas como comportamiento actual.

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

Se añadió a Interacción una consigna opcional de 15 minutos, fuera de los 205 minutos obligatorios. Pide publicar una conversión decimal a binario de cinco bits con su suma posicional, responder a una publicación con una comprobación concreta y seguir un criterio de exactitud y respeto. Propone publicación hasta el 13 de diciembre y respuesta hasta el 14 de diciembre de 2026; son fechas ficticias que permanecen identificadas como propuestas. Indica que el intercambio ocurriría en el foro del curso si estuviera activo, que no requiere participantes reales y que no afecta el quiz ni el certificado. Incluye un párrafo sobre la presencia docente los días 13 y 14 y el cierre el 15 de diciembre. El usuario confirmó que usará la consigna. En vista previa se comprobó que aparece en Interacción; a 390 px no hubo desbordamiento horizontal.


## Mini tarea y evidencia de procedimiento · 14 de diciembre de 2026

Se incorporó «¿Cuándo debe encenderse el aviso?», una ficha de 15 minutos para un club de electrónica: lecturas ficticias A = 23 y B = 27; aviso desde 26. Las conversiones verificadas son 10111₂ = 16 + 4 + 2 + 1 = 23 y 11011₂ = 16 + 8 + 2 + 1 = 27. La decisión correcta es activar el aviso solo para B. El estudiante escribe los bits, las sumas, la decisión, una explicación y su declaración de uso de IA. La rúbrica docente distingue cuatro criterios con niveles observables de 5, 3 y 0 puntos; total 20 puntos. Se conserva separada de la nota automática del quiz. La secuencia suma 220 minutos obligatorios y el intercambio conserva sus 15 minutos opcionales.

«Arregla el sensor» ya no se completa por superar una longitud mínima de texto. La página exige seleccionar la posición 2, indicar una diferencia de 2 y escribir una explicación. Se comprueban los datos numéricos; la calidad del texto permanece sujeta a revisión humana. Los tres pasos siguen disponibles en cualquier orden. La nota de transparencia ya no muestra la solución numérica antes de responder. La descarga utiliza los datos escritos y seleccionados por el estudiante.

Pasaron 43 comprobaciones de flujo con Playwright y Chromium headless: campos vacíos y formatos incompletos; posición y diferencia incorrectas; pasos en distinto orden; patrón incorrecto; foco con Espacio y Tab; declaración de IA condicional; guardado repetido; ficha con contenido incorrecto conservada sin afirmar acierto para su revisión docente; requisitos del certificado; intentos del quiz y penalizaciones; edición de ficha, explicación y nombre; regeneración del anexo y pérdida de nombre y respuestas al recargar. Un caso con aciertos de 7 y 4 puntos y una pregunta agotada produjo 81/100. No hubo excepciones JavaScript. Se comprobaron anchos emulados de 390 y 320 px sin desbordamiento horizontal. Los recursos externos se bloquearon durante estas pruebas para aislar el flujo local.

Se generó un certificado de muestra con identidad ficticia mediante impresión de Chromium: dos páginas A4, certificado y anexo. Se extrajo el texto y se renderizaron ambas páginas con Poppler; la inspección visual mostró textos legibles, sin solapamiento ni recorte. El anexo contiene la ficha y explicación reales de la sesión, declaración de IA y valoración docente pendiente /20. No se cargó un archivo en la plataforma ni se realizó una prueba con dispositivo físico. Este PDF de muestra es una comprobación técnica del certificado, no el PDF final de documentación de la Macrotarea.

También pasaron `node --check docs/app.js` y `git diff --check`.


## Confirmación del piloto por el autor · 14 de diciembre de 2026

El autor aclaró: «Lo probé yo y mi novia también». A la pregunta sobre el conocimiento previo de ella y las dificultades, respondió: «No, y no encontró ningun problema». Se registra que la pareja del autor participó sin conocer previamente el tema y que, según lo informado, no encontró problemas. No se reportaron cambios derivados de su prueba. No se especificaron dispositivo, navegador, fecha exacta de realización ni alcance del recorrido. Esta entrada amplía la información disponible en las notas anteriores: no representa una observación directa del asistente ni una prueba adicional con lector de pantalla o teléfono físico.

Se actualizaron los documentos locales Word y PDF y su apéndice con estas dos aclaraciones; el apéndice reúne ahora 50 mensajes. El piloto ya no figura como no realizado.


## Conversión inversa y comprobación del autor en celular · 14 de diciembre de 2026

El autor confirmó el funcionamiento completo en su celular y pidió presentar la mini tarea con datos binarios para que la decisión requiera interpretarlos. La ficha da A = 10111₂ y B = 11011₂, sin mostrar sus decimales antes de responder. Pide el decimal de cada sensor, suma posicional y explicación de cuál alcanza el límite de 26. Los valores revisados son A = 16 + 4 + 2 + 1 = 23 y B = 16 + 8 + 2 + 1 = 27; solo B activa el aviso. Se actualizaron la rúbrica y el anexo para distinguir los patrones dados de los decimales escritos por el estudiante.

Pasaron 50 comprobaciones en Chromium: las del flujo completo anterior, más campos decimales vacíos, ausencia de respuestas adelantadas, rechazo de fuera de rango, negativos, fracciones y letras, y conservación del decimal escrito junto al patrón dado en el anexo. Se volvió a comprobar la puntuación 81/100 con penalizaciones, requisitos, edición y regeneración, teclado, impresión y anchos de 320 y 390 px sin desbordamiento. La ficha mantiene valoración docente: el guardado valida formato y completitud, sin atribuir aciertos a una respuesta matemáticamente incorrecta. La prueba física reportada por el autor corresponde a la versión previa a este ajuste; no se atribuye al asistente ni se inventa un modelo de teléfono.
