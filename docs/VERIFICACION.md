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

## Pruebas realizadas en navegador

Prueba en navegador el 7 dic. 2026, incluida la ruta reubicada `/docs/`: cinco secciones y anclas presentes; los selectores 0, 7, 19, 21, 26 y 31 y cambios de bits actualizan patrón y suma; ejercicios 7, 19 y 26 aceptan sus respuestas correctas y explican la suma; entradas vacía e incorrecta y un reintento muestran retroalimentación; las tres pistas del primer ejercicio no imprimen su respuesta antes del intento; las tres opciones de análisis de error responden según el caso; la lista es reactiva y persiste localmente. En viewport emulado de 390 px se muestran los cinco enlaces sin desbordamiento horizontal; también se probó a 320 px: la navegación, el explorador y la tarjeta de evaluación caben dentro del ancho. Con Espacio el explorador cambia el bit, actualiza la suma y conserva foco. Cálculos de contraste para pares representativos: texto principal 13.55:1; etiquetas verdes en papel 6.43:1 y panel verde claro 5.84:1; texto atenuado en tarjeta blanca 6.46:1 y en ilustración verde claro 5.31:1; texto blanco en tarjeta oscura 10.61:1; bit oscuro sobre posición verde 5.00:1; órbita y flecha oscurecidas, respectivamente, 5.31:1 y 6.46:1; anillo de foco 5.86:1; mensajes de error 7.83:1 y acierto 7.86:1. Los enlaces del video y de “Numbers” respondieron HTTP 200 el 7 dic. 2026; el enlace anterior a “number-systems” dio 404 y se corrigió a `/numbers/`. La página institucional consultada describe CC BY-SA 4.0 International; confirmar crédito/licencia durante la revisión final. No se confirmó el uso con lector de pantalla en dispositivo físico ni la reproducción en redes con restricciones. No se hizo prueba piloto humana.

## Límites

El enlace y duración del video proceden del documento de Macrotarea 1; no se hizo una nueva revisión audiovisual del archivo completo en esta etapa. La nota de trabajo previa indica que los subtítulos candidatos no fueron cotejados con el audio. El sitio lo declara expresamente. Los cálculos de contraste cubren pares representativos; no certifican conformidad WCAG de todos los estilos y estados.
