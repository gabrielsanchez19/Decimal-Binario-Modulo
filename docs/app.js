const positions = [16, 8, 4, 2, 1];
const exercises = [
  { decimal: 7, answer: '00111', hints: ['Empieza por 16: no cabe. Después revisa 8.', '7 es menor que 8. ¿Cuál es la posición mayor que sí cabe?', 'Comprueba el resto después de tu elección y decide qué bit ocupa cada posición restante.'] },
  { decimal: 19, answer: '10011', hints: ['Compara el resto con cada posición de izquierda a derecha.', '16 cabe y deja 3; compara las posiciones siguientes con ese resto.', 'Al terminar, el resto debe ser 0. Revisa las columnas de derecha a izquierda.'] },
  { decimal: 26, answer: '11010', hints: ['Después de elegir 16, actualiza el resto antes de seguir.', 'Elige la posición mayor que quepa en el resto.', 'Examina las posiciones pequeñas y conserva el lugar de cada bit, incluso si su valor es 0.'] }
];
const errorCases = [
  {
    target: 23, wrong: '10101', selected: 1,
    options: ['Activar la posición 8', 'Activar la posición 2', 'Añadir un sexto bit al final'],
    reasons: ['Activar 8 produciría 29.', 'Faltaba la posición 2: 16 + 4 + 2 + 1 = 23.', 'Añadir un bit cambia todas las posiciones y ya no sería un patrón de cinco bits.'],
    correction: 'La corrección es 10111₂: activar la posición 2 para obtener 16 + 4 + 2 + 1 = 23.'
  },
  {
    target: 18, wrong: '11000', selected: 2,
    options: ['Activar solo la posición 2', 'Desactivar la posición 4', 'Desactivar la posición 8 y activar la 2'],
    reasons: ['Activar solo 2 produciría 26.', 'La posición 4 ya está en 0; esa acción no cambia el valor 24.', 'Al quitar 8 y sumar 2 se obtiene 16 + 2 = 18.'],
    correction: 'La corrección es 10010₂: desactivar 8 y activar 2 para obtener 16 + 2 = 18.'
  },
  {
    target: 13, wrong: '01011', selected: 0,
    options: ['Activar la posición 4 y desactivar la 2', 'Activar solo la posición 4', 'Desactivar la posición 8 y activar la 16'],
    reasons: ['Cambiar 2 por 4 da 8 + 4 + 1 = 13.', 'Activar solo 4 produciría 15.', 'Quitar 8 y añadir 16 produciría 19.'],
    correction: 'La corrección es 01101₂: activar 4 y desactivar 2 para obtener 8 + 4 + 1 = 13.'
  }
];
const quizQuestions = [
  { prompt: 'Una lectura ficticia marca 27₁₀. ¿Qué patrón de cinco bits corresponde?', options: ['11011₂', '11001₂', '11101₂', '11010₂'], correct: 0, explanation: '27 = 16 + 8 + 2 + 1; por eso el patrón es 11011₂.' },
  { prompt: 'Otra lectura ficticia marca 29₁₀. ¿Qué patrón de cinco bits corresponde?', options: ['11011₂', '11101₂', '10111₂', '11110₂'], correct: 1, explanation: '29 = 16 + 8 + 4 + 1; por eso el patrón es 11101₂.' },
  { prompt: '¿Qué decimal representa 01101₂?', options: ['11', '15', '13', '21'], correct: 2, explanation: 'Los bits activos están en 8, 4 y 1: 8 + 4 + 1 = 13.' },
  { prompt: '¿Qué decimal representa 10110₂?', options: ['20', '23', '26', '22'], correct: 3, explanation: 'Los bits activos están en 16, 4 y 2: 16 + 4 + 2 = 22.' },
  { prompt: '¿Qué suma comprueba 10001₂?', options: ['16 + 2', '16 + 1', '8 + 4 + 1', '16 + 4 + 1'], correct: 1, explanation: 'Solo las posiciones 16 y 1 tienen bit 1: la suma es 17.' },
  { prompt: '¿Qué suma comprueba 01110₂?', options: ['8 + 4 + 1', '16 + 4 + 2', '8 + 4 + 2', '8 + 2 + 1'], correct: 2, explanation: 'Los bits de 8, 4 y 2 están activos: la suma es 14.' },
  { prompt: 'Para una lectura de 26, alguien propone 11000₂ y obtiene 24. ¿Qué cambio corrige el patrón?', options: ['Activar la posición 4', 'Desactivar la posición 8', 'Añadir un sexto bit', 'Activar la posición 2'], correct: 3, explanation: 'Faltan 2 para llegar a 26; al activar esa posición queda 11010₂.' },
  { prompt: 'Para una lectura de 28, alguien propone 11110₂ y obtiene 30. ¿Qué cambio corrige el patrón?', options: ['Desactivar la posición 2', 'Desactivar la posición 4', 'Activar la posición 1', 'Desactivar la posición 8'], correct: 0, explanation: 'Sobran 2; al desactivar esa posición queda 11100₂ = 16 + 8 + 4 = 28.' },
  { prompt: 'Quieres representar 18 y ya elegiste 16; resta 2. ¿Qué bits corresponden a 8, 4, 2 y 1, en ese orden?', options: ['1, 0, 1, 0', '0, 1, 0, 0', '0, 0, 1, 0', '0, 0, 0, 1'], correct: 2, explanation: 'Ni 8 ni 4 caben en el resto 2; eliges 2 y dejas 1 en 0.' },
  { prompt: '¿Por qué se conservan los ceros al escribir un patrón de cinco bits?', options: ['Cada cero añade una unidad al total', 'Mantienen la posición de los demás bits aunque no suman valor', 'Se pueden borrar sin cambiar las posiciones', 'Indican que hay que duplicar el valor anterior'], correct: 1, explanation: 'Un 0 aporta cero, pero conserva el lugar y el valor posicional de cada columna.' }
];
const $ = (selector) => document.querySelector(selector);
const bitControls = $('#bit-controls');
let bits = [1, 0, 1, 0, 1];
let exerciseIndex = 0;
let hintIndex = 0;
let attempted = false;
let errorIndex = 0;
const visited = new Set(['introduccion']);
const activityProgress = {
  audit: false,
  explorer: false,
  exercises: exercises.map(() => false),
  errorCases: errorCases.map(() => false)
};
let performanceEvidence = null;
function invalidateCertificate() {
  $('#submission-print').hidden = true;
  $('#quiz-result').hidden = true;
  $('#quiz-status').textContent = '';
}

function renderBits() {
  bitControls.replaceChildren();
  positions.forEach((value, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'bit-toggle';
    button.setAttribute('aria-pressed', String(Boolean(bits[index])));
    button.setAttribute('aria-label', `Posición ${value}, bit ${bits[index] ? 'activo' : 'inactivo'}`);
    button.innerHTML = `<strong>${bits[index]}</strong><span>valor ${value}</span>`;
    button.addEventListener('click', () => { bits[index] = bits[index] ? 0 : 1; updateExplorer(index, true); });
    bitControls.append(button);
  });
  const decimal = bits.reduce((total, bit, index) => total + bit * positions[index], 0);
  $('#explorer-bits').textContent = bits.join('');
  $('#explorer-sum').textContent = `${bits.map((bit, i) => bit ? positions[i] : null).filter(Number.isInteger).join(' + ') || '0'} = ${decimal}`;
}
function updateExplorer(restoreFocus = null, recordInteraction = false) {
  if (recordInteraction) activityProgress.explorer = true;
  renderBits();
  if (Number.isInteger(restoreFocus)) bitControls.children[restoreFocus]?.focus();
  if (recordInteraction) updatePrerequisites();
}
$('#explorer-decimal').addEventListener('change', (event) => {
  const n = Number(event.target.value);
  bits = Array(positions.length).fill(0);
  let remainder = n;
  positions.forEach((value, index) => { if (remainder >= value) { bits[index] = 1; remainder -= value; } });
  updateExplorer(null, true);
});
function showExercise() {
  const exercise = exercises[exerciseIndex];
  $('#exercise-count').textContent = `Ejercicio ${exerciseIndex + 1} de ${exercises.length}`;
  $('#attempt-count').textContent = 'Aún sin intento';
  $('#exercise-prompt').textContent = `Convierte ${exercise.decimal}₁₀ a cinco bits.`;
  $('#exercise-context').textContent = 'Resuelve en tu cabeza o en papel. Pide pistas graduadas si las necesitas.';
  $('#answer-input').value = '';
  $('#answer-input').disabled = false;
  $('#check-answer').disabled = false;
  $('#hint-button').disabled = false;
  $('#hint-level').textContent = 'Pista 1 disponible';
  $('#feedback').textContent = '';
  $('#feedback').className = 'feedback';
  $('#next-exercise').hidden = true;
  hintIndex = 0;
  attempted = false;
}
$('#hint-button').addEventListener('click', () => {
  const exercise = exercises[exerciseIndex];
  if (hintIndex < exercise.hints.length) {
    $('#exercise-context').textContent = exercise.hints[hintIndex];
    hintIndex += 1;
    $('#hint-level').textContent = hintIndex < exercise.hints.length ? `Pista ${hintIndex + 1} disponible` : 'Última pista mostrada';
  }
});
$('#check-answer').addEventListener('click', () => {
  const input = $('#answer-input').value.trim();
  const feedback = $('#feedback');
  $('#attempt-count').textContent = attempted ? 'Intento repetido' : 'Primer intento registrado';
  attempted = true;
  if (!/^[01]{5}$/.test(input)) {
    feedback.textContent = 'Escribe exactamente cinco dígitos, usando solo 0 y 1. Aún puedes corregirlo.';
    feedback.className = 'feedback error';
    $('#answer-input').focus();
    return;
  }
  const expected = exercises[exerciseIndex];
  const sum = [...input].reduce((total, bit, index) => total + Number(bit) * positions[index], 0);
  if (input === expected.answer) {
    activityProgress.exercises[exerciseIndex] = true;
    feedback.textContent = `¡Correcto! ${input}₂ = ${positions.filter((_, i) => input[i] === '1').join(' + ')} = ${sum}. La suma recupera ${expected.decimal}.`;
    feedback.className = 'feedback success';
    $('#check-answer').disabled = true;
    $('#answer-input').disabled = true;
    $('#hint-button').disabled = true;
    $('#next-exercise').hidden = false;
    updatePrerequisites();
  } else {
    const reason = sum === expected.decimal ? 'La suma coincide, pero revisa que el patrón tenga cinco posiciones.' : `Ese patrón suma ${sum}; el objetivo es ${expected.decimal}. Revisa de izquierda a derecha qué posición falta o sobra.`;
    feedback.textContent = `Todavía no. ${reason} Puedes cambiar tu respuesta o pedir otra pista.`;
    feedback.className = 'feedback error';
  }
});
$('#answer-input').addEventListener('keydown', (event) => { if (event.key === 'Enter') $('#check-answer').click(); });
$('#next-exercise').addEventListener('click', () => { if (exerciseIndex < exercises.length - 1) { exerciseIndex += 1; showExercise(); $('#answer-input').focus(); } else { $('#feedback').textContent = 'Completaste los tres ejercicios. Vuelve a probar cualquier patrón en el explorador.'; $('#next-exercise').hidden = true; } });
function showErrorCase() {
  const item = errorCases[errorIndex];
  const sum = [...item.wrong].reduce((total, bit, index) => total + Number(bit) * positions[index], 0);
  $('#error-count').textContent = `Caso ${errorIndex + 1} de ${errorCases.length}`;
  $('#error-prompt').textContent = `Una persona intenta representar ${item.target}₁₀ así, pero su comprobación da ${sum}:`;
  $('#error-bits').textContent = item.wrong.split('').join('  ');
  $('#error-sum').textContent = `${positions.filter((_, index) => item.wrong[index] === '1').join(' + ')} = ${sum}`;
  const options = $('#error-options');
  options.replaceChildren();
  item.options.forEach((label, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', () => {
      [...options.children].forEach((choice) => { choice.disabled = true; });
      const correct = index === item.selected;
      activityProgress.errorCases[errorIndex] = true;
      $('#error-feedback').textContent = `${correct ? 'Correcto.' : 'Todavía no.'} ${item.reasons[index]} ${item.correction}`;
      $('#error-feedback').className = `feedback ${correct ? 'success' : 'error'}`;
      $('#next-error').hidden = false;
      $('#next-error').textContent = errorIndex === errorCases.length - 1 ? 'Repetir los casos ↺' : 'Siguiente caso →';
      updatePrerequisites();
    });
    options.append(button);
  });
  $('#error-feedback').textContent = '';
  $('#error-feedback').className = 'feedback';
  $('#next-error').hidden = true;
}
$('#next-error').addEventListener('click', () => {
  errorIndex = (errorIndex + 1) % errorCases.length;
  showErrorCase();
  $('#error-options button').focus();
});
const quizState = quizQuestions.map(() => ({ attempts: 0, points: 0, resolved: false }));
function quizQuestionPoints(attemptNumber) { return [10, 7, 4][attemptNumber - 1] || 0; }
function updatePrerequisites() {
  const auditDone = activityProgress.audit;
  const contentDone = $('#content-reviewed').checked;
  const explorerDone = activityProgress.explorer;
  const exerciseCount = activityProgress.exercises.filter(Boolean).length;
  const errorCount = activityProgress.errorCases.filter(Boolean).length;
  const auditCount = [auditReadingVerified, auditBitsVerified, auditExplanationVerified].filter(Boolean).length;
  $('#prereq-audit').textContent = auditCount === 3 ? 'Completa (3 de 3)' : `Pendiente (${auditCount} de 3)`;
  $('#prereq-content').textContent = contentDone ? 'Completa' : 'Pendiente';
  $('#prereq-explorer').textContent = explorerDone ? 'Completa' : 'Pendiente';
  $('#prereq-exercises').textContent = exerciseCount === exercises.length ? 'Completas (3 de 3)' : `Pendientes (${exerciseCount} de ${exercises.length})`;
  $('#prereq-errors').textContent = errorCount === errorCases.length ? 'Completos (3 de 3)' : `Pendientes (${errorCount} de ${errorCases.length})`;
  $('#prereq-task').textContent = performanceEvidence ? 'Guardada para valoración docente' : 'Pendiente';

  const pendingActivities = [];
  if (!auditDone) pendingActivities.push(`completar los tres pasos de «Arregla el sensor» (${auditCount} de 3)`);
  if (!contentDone) pendingActivities.push('revisar el video o la guía y marcar la confirmación');
  if (!explorerDone) pendingActivities.push('probar el explorador de bits');
  if (exerciseCount < exercises.length) pendingActivities.push(`resolver correctamente las conversiones (${exerciseCount} de 3)`);
  if (errorCount < errorCases.length) pendingActivities.push(`responder los casos de error (${errorCount} de 3)`);
  if (!performanceEvidence) pendingActivities.push('guardar la mini tarea para el anexo');
  const nameDone = Boolean($('#learner-name').value.trim());
  const pendingQuestions = quizState.filter((state) => !state.resolved).length;
  const ready = pendingActivities.length === 0 && nameDone && pendingQuestions === 0;
  $('#quiz-submit').disabled = !ready;

  let message;
  if (pendingActivities.length) message = `Pendiente para habilitar el quiz completo: ${pendingActivities.join('; ')}.`;
  else if (!nameDone) message = 'Escribe el nombre que aparecerá en el certificado.';
  else if (pendingQuestions) message = `Actividades previas completas. Verifica las ${pendingQuestions} preguntas restantes para habilitar el certificado.`;
  else message = 'Actividades previas, nombre y quiz completos. Ya puedes verificar el quiz y generar el certificado.';
  $('#prerequisite-status').textContent = message;
}
function updateQuizPotential() {
  const possible = quizState.reduce((sum, state) => sum + (state.resolved ? state.points : quizQuestionPoints(state.attempts + 1)), 0);
  $('#quiz-live-score').textContent = `Puntaje posible con el estado actual: ${possible} de 100. Cada pregunta correcta vale 10, 7 o 4 puntos según el intento; si no se acierta en tres intentos, vale 0.`;
}
const auditPositions = [16, 8, 4, 2, 1];
let auditBits = [1, 1, 0, 0, 0];
let auditReadingVerified = false;
let auditBitsVerified = false;
let auditExplanationVerified = false;
function updateAuditProgress() {
  activityProgress.audit = auditReadingVerified && auditBitsVerified && auditExplanationVerified;
  updatePrerequisites();
}
function auditSum() {
  return auditBits.reduce((sum, bit, index) => sum + bit * auditPositions[index], 0);
}
function renderAuditBits(restoreFocus = null) {
  const controls = $('#audit-bit-controls');
  controls.replaceChildren();
  auditPositions.forEach((value, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'bit-toggle';
    button.setAttribute('aria-pressed', String(Boolean(auditBits[index])));
    button.setAttribute('aria-label', 'Posición ' + value + ', bit ' + (auditBits[index] ? 'activo' : 'inactivo') + '; pulsa para cambiar');
    button.innerHTML = '<strong>' + auditBits[index] + '</strong><span>valor ' + value + '</span>';
    button.disabled = auditBitsVerified;
    button.addEventListener('click', () => {
      auditBits[index] = auditBits[index] ? 0 : 1;
      renderAuditBits(index);
    });
    controls.append(button);
  });
  $('#audit-check-bits').disabled = auditBitsVerified;
  if (Number.isInteger(restoreFocus)) controls.children[restoreFocus]?.focus();
}
$('#audit-check-reading').addEventListener('click', () => {
  const input = $('#audit-reading');
  if (input.value === '') {
    $('#audit-reading-feedback').textContent = 'Escribe el resultado de tu suma primero.';
    $('#audit-reading-feedback').className = 'feedback error';
    input.focus();
    return;
  }
  if (Number(input.value) !== 24) {
    $('#audit-reading-feedback').textContent = 'Revisa los dos bits en 1: suma sus posiciones y vuelve a intentarlo.';
    $('#audit-reading-feedback').className = 'feedback error';
    input.focus();
    return;
  }
  auditReadingVerified = true;
  $('#audit-reading-feedback').textContent = 'Correcto: 11000 representa 24.';
  $('#audit-reading-feedback').className = 'feedback success';
  $('#audit-reading').disabled = true;
  $('#audit-check-reading').disabled = true;
  updateAuditProgress();
});
$('#audit-check-bits').addEventListener('click', () => {
  if (auditSum() !== 26) {
    $('#audit-bits-feedback').textContent = 'Ese patrón todavía no representa 26. Cambia alguna posición y vuelve a comprobar.';
    $('#audit-bits-feedback').className = 'feedback error';
    return;
  }
  auditBitsVerified = true;
  $('#audit-bits-feedback').textContent = '¡Correcto! Tu patrón representa 26.';
  $('#audit-bits-feedback').className = 'feedback success';
  renderAuditBits();
  updateAuditProgress();
});
$('#audit-finish').addEventListener('click', () => {
  const explanation = $('#audit-explanation').value.trim();
  const position = $('#audit-position');
  const difference = $('#audit-difference');
  if (!position.value || difference.value === '' || !explanation) {
    $('#audit-feedback').textContent = 'Elige la posición, escribe cuánto falta y explica por qué harías ese cambio.';
    $('#audit-feedback').className = 'feedback error';
    (!position.value ? position : difference.value === '' ? difference : $('#audit-explanation')).focus();
    return;
  }
  if (Number(position.value) !== 2 || Number(difference.value) !== 2) {
    $('#audit-feedback').textContent = 'La posición elegida y la diferencia no coinciden con el cambio necesario. Calcula cuánto falta desde el patrón inicial hasta 26 y revisa qué posición aporta esa cantidad.';
    $('#audit-feedback').className = 'feedback error';
    (Number(position.value) !== 2 ? position : difference).focus();
    return;
  }
  auditExplanationVerified = true;
  $('#audit-feedback').textContent = 'Posición y diferencia correctas. Explicación guardada para revisión docente; este paso está completo. La página no califica tu redacción.';
  $('#audit-feedback').className = 'feedback success';
  [position, difference, $('#audit-explanation')].forEach((field) => { field.disabled = true; });
  $('#audit-finish').disabled = true;
  $('#audit-edit').hidden = false;
  $('#audit-download').hidden = false;
  updateAuditProgress();
});
$('#audit-edit').addEventListener('click', () => {
  auditExplanationVerified = false;
  ['#audit-position', '#audit-difference', '#audit-explanation', '#audit-finish'].forEach((selector) => { $(selector).disabled = false; });
  $('#audit-edit').hidden = true;
  $('#audit-download').hidden = true;
  $('#audit-feedback').textContent = 'Edita y vuelve a guardar la explicación antes de generar el certificado.';
  invalidateCertificate();
  updateAuditProgress();
  $('#audit-position').focus();
});
$('#audit-download').addEventListener('click', () => {
  const report = [
    'Actividad: Arregla el sensor',
    'Valor indicado por el estudiante para 11000₂: ' + $('#audit-reading').value,
    'Patrón seleccionado por el estudiante: ' + auditBits.join('') + '₂',
    'Posición elegida para activar: ' + $('#audit-position').value,
    'Diferencia indicada: ' + $('#audit-difference').value,
    'Explicación: ' + $('#audit-explanation').value.trim()
  ].join('\n');
  const url = URL.createObjectURL(new Blob([report], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'actividad-arregla-el-sensor.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
renderAuditBits();
const taskDecisionLabels = { a: 'Solo el sensor A', b: 'Solo el sensor B', both: 'Ambos sensores', neither: 'Ninguno' };
function validPositionSum(value) {
  // Solo se valida el formato. La exactitud se valora con la rúbrica docente.
  return /^(16|8|4|2|1)(\s*\+\s*(16|8|4|2|1))*(\s*=\s*\d{1,2})?$/.test(value.trim());
}
function invalidateTask() {
  performanceEvidence = null;
  $('#performance-status').textContent = 'Hay cambios sin guardar. Guarda la ficha para actualizar el anexo.';
  $('#performance-status').className = 'feedback';
  invalidateCertificate();
  updatePrerequisites();
}
$('#performance-form').addEventListener('input', invalidateTask);
$('#performance-form').addEventListener('change', invalidateTask);
$('#task-ai-use').addEventListener('change', () => {
  const usesAI = $('#task-ai-use').value === 'yes';
  $('#task-ai-details-wrap').hidden = !usesAI;
  $('#task-ai-details').required = usesAI;
});
$('#performance-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = ['task-decimal-a', 'task-sum-a', 'task-decimal-b', 'task-sum-b', 'task-decision', 'task-reason', 'task-ai-use'];
  if ($('#task-ai-use').value === 'yes') fields.push('task-ai-details');
  const missing = fields.find((id) => !$('#' + id).value.trim());
  const invalidDecimal = ['task-decimal-a', 'task-decimal-b'].find((id) => !/^(?:[0-9]|[12][0-9]|3[01])$/.test($('#' + id).value.trim()));
  const invalidSum = ['task-sum-a', 'task-sum-b'].find((id) => !validPositionSum($('#' + id).value));
  const invalid = missing || invalidDecimal || invalidSum;
  if (invalid) {
    performanceEvidence = null;
    $('#performance-status').textContent = missing ? 'Completa todos los campos, incluida la declaración de uso de IA.' : invalidDecimal ? 'Escribe cada lectura decimal como un número entero de 0 a 31, sin signos ni fracciones.' : 'Escribe las posiciones separadas por +. Puedes añadir = y el total; no escribas otras operaciones.';
    $('#performance-status').className = 'feedback error';
    $('#' + invalid).focus();
    invalidateCertificate();
    updatePrerequisites();
    return;
  }
  performanceEvidence = Object.fromEntries(fields.map((id) => [id, $('#' + id).value.trim()]));
  $('#performance-status').textContent = 'Ficha guardada para el anexo. Se comprobó que está completa y tiene el formato solicitado; su exactitud y explicación quedan pendientes de valoración docente sobre 20 puntos. Puedes editarla y volver a guardarla.';
  $('#performance-status').className = 'feedback success';
  updatePrerequisites();
});
function addEvidenceLine(container, label, value) {
  const paragraph = document.createElement('p');
  const heading = document.createElement('strong');
  heading.textContent = label + ': ';
  paragraph.append(heading, document.createTextNode(value));
  container.append(paragraph);
}
function renderEvidenceAnnex(learnerName) {
  $('#annex-name').textContent = 'Estudiante: ' + learnerName;
  const task = $('#annex-task');
  task.replaceChildren();
  addEvidenceLine(task, 'Sensor A · patrón dado 10111₂ · decimal escrito', performanceEvidence['task-decimal-a']);
  addEvidenceLine(task, 'Suma escrita para A', performanceEvidence['task-sum-a']);
  addEvidenceLine(task, 'Sensor B · patrón dado 11011₂ · decimal escrito', performanceEvidence['task-decimal-b']);
  addEvidenceLine(task, 'Suma escrita para B', performanceEvidence['task-sum-b']);
  addEvidenceLine(task, 'Decisión del estudiante', taskDecisionLabels[performanceEvidence['task-decision']]);
  addEvidenceLine(task, 'Explicación y comprobación del estudiante', performanceEvidence['task-reason']);
  addEvidenceLine(task, 'Uso de IA declarado', performanceEvidence['task-ai-use'] === 'yes' ? performanceEvidence['task-ai-details'] : 'El estudiante declara que no usó IA para esta tarea.');
  const audit = $('#annex-audit');
  audit.replaceChildren();
  addEvidenceLine(audit, 'Valor indicado para el patrón inicial 11000', $('#audit-reading').value);
  addEvidenceLine(audit, 'Patrón corregido por el estudiante', auditBits.join(''));
  addEvidenceLine(audit, 'Posición elegida / diferencia indicada', $('#audit-position').value + ' / ' + $('#audit-difference').value);
  addEvidenceLine(audit, 'Explicación del estudiante', $('#audit-explanation').value.trim());
}
function renderQuiz() {
  const container = $('#quiz-questions');
  container.replaceChildren();
  quizQuestions.forEach((question, index) => {
    const fieldset = document.createElement('fieldset');
    fieldset.className = 'quiz-question';
    const legend = document.createElement('legend');
    legend.textContent = `${index + 1}. ${question.prompt}`;
    fieldset.append(legend);
    question.options.forEach((option, optionIndex) => {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = `quiz-${index}`;
      input.value = String(optionIndex);
      input.setAttribute('aria-describedby', `quiz-feedback-${index}`);
      const span = document.createElement('span');
      span.textContent = option;
      label.append(input, span);
      fieldset.append(label);
    });
    const controls = document.createElement('div');
    controls.className = 'quiz-question-controls';
    const verify = document.createElement('button');
    verify.type = 'button';
    verify.className = 'quiet-button';
    verify.textContent = 'Verificar pregunta';
    verify.setAttribute('aria-label', `Verificar respuesta de la pregunta ${index + 1}`);
    const attempts = document.createElement('span');
    attempts.id = `quiz-attempts-${index}`;
    attempts.className = 'quiz-attempts';
    attempts.textContent = '3 intentos disponibles';
    controls.append(verify, attempts);
    const feedback = document.createElement('p');
    feedback.id = `quiz-feedback-${index}`;
    feedback.className = 'feedback';
    feedback.setAttribute('role', 'status');
    feedback.setAttribute('aria-live', 'polite');
    fieldset.append(controls, feedback);
    verify.addEventListener('click', () => {
      const state = quizState[index];
      const selected = fieldset.querySelector(`input[name="quiz-${index}"]:checked`);
      if (!selected) {
        feedback.textContent = 'Selecciona una opción antes de verificar.';
        feedback.className = 'feedback error';
        fieldset.querySelector('input[type="radio"]')?.focus();
        return;
      }
      if (state.resolved) return;
      state.attempts += 1;
      fieldset.classList.remove('quiz-question-correct', 'quiz-question-incorrect');
      const correct = Number(selected.value) === question.correct;
      fieldset.querySelectorAll('input[type="radio"]').forEach((input) => { input.disabled = true; });
      verify.disabled = true;
      attempts.textContent = `Intentos usados: ${state.attempts} de 3`;
      if (correct) {
        state.points = quizQuestionPoints(state.attempts);
        state.resolved = true;
        feedback.textContent = `Correcto. Obtienes ${state.points} de 10 puntos en esta pregunta. ${question.explanation}`;
        feedback.className = 'feedback success';
        fieldset.classList.add('quiz-question-correct');
      } else if (state.attempts >= 3) {
        state.points = 0;
        state.resolved = true;
        feedback.textContent = `Respuesta incorrecta. Se agotaron los tres intentos; esta pregunta vale 0 puntos. La respuesta correcta era: ${question.options[question.correct]}. ${question.explanation}`;
        feedback.className = 'feedback error';
        fieldset.classList.add('quiz-question-incorrect');
      } else {
        state.points = 0;
        const retriesLeft = 3 - state.attempts;
        feedback.textContent = `Respuesta incorrecta. El puntaje posible de esta pregunta baja a ${quizQuestionPoints(state.attempts + 1)} de 10. Puedes corregirla; te queda${retriesLeft === 1 ? '' : 'n'} ${retriesLeft} reintento${retriesLeft === 1 ? '' : 's'}.`;
        feedback.className = 'feedback error';
        fieldset.querySelectorAll('input[type="radio"]').forEach((input) => { input.disabled = false; input.checked = false; });
        verify.disabled = false;
        fieldset.classList.add('quiz-question-incorrect');
      }
      updateQuizPotential();
      updatePrerequisites();
    });
    container.append(fieldset);
  });
  updateQuizPotential();
}
$('#quiz-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const learnerName = $('#learner-name').value.trim();
  if (!learnerName) {
    $('#quiz-status').textContent = 'Escribe el nombre que aparecerá en el certificado.';
    $('#quiz-status').className = 'feedback error';
    $('#learner-name').focus();
    updatePrerequisites();
    return;
  }
  const pendingIndex = quizState.findIndex((state) => !state.resolved);
  if (pendingIndex !== -1) {
    $('#quiz-status').textContent = `Todavía falta verificar la pregunta ${pendingIndex + 1}. Resuélvela o agota sus tres intentos para continuar.`;
    $('#quiz-status').className = 'feedback error';
    $('#quiz-questions').children[pendingIndex]?.querySelector('input[type="radio"]')?.focus();
    return;
  }
  // Comprobar de nuevo los requisitos aunque se envíe el formulario sin pulsar el botón.
  updatePrerequisites();
  if ($('#quiz-submit').disabled) {
    $('#quiz-status').textContent = $('#prerequisite-status').textContent;
    $('#quiz-status').className = 'feedback error';
    return;
  }
  const score = quizState.reduce((sum, state) => sum + state.points, 0);
  const correctCount = quizState.filter((state) => state.points > 0).length;
  $('#quiz-score').textContent = `Resultado del quiz: ${score} de 100 puntos`;
  const review = $('#quiz-review');
  review.replaceChildren();
  quizQuestions.forEach((question, index) => {
    const item = document.createElement('p');
    item.textContent = `Pregunta ${index + 1}: ${quizState[index].points} de 10 puntos (${quizState[index].attempts} intento${quizState[index].attempts === 1 ? '' : 's'}). ${question.explanation}`;
    review.append(item);
  });
  $('#certificate-points').textContent = `Calificación del quiz: ${score} / 100 puntos`;
  $('#certificate-name').textContent = learnerName;
  $('#certificate-percent').textContent = `${correctCount} de ${quizQuestions.length} preguntas resueltas con acierto`;
  $('#certificate-date').textContent = `Fecha de finalización: ${new Intl.DateTimeFormat('es-PR', { dateStyle: 'long' }).format(new Date())}`;
  renderEvidenceAnnex(learnerName);
  $('#submission-print').hidden = false;
  $('#quiz-submit').disabled = true;
  $('#quiz-status').textContent = 'Quiz completado. Imprime o guarda un único PDF con el certificado y su anexo. La mini tarea queda pendiente de valoración docente.';
  $('#quiz-status').className = 'feedback success';
  $('#quiz-result').hidden = false;
  $('#quiz-score').focus();
});
$('#certificate-print').addEventListener('click', () => { if (!$('#submission-print').hidden) window.print(); });
$('#learner-name').addEventListener('input', () => { invalidateCertificate(); updatePrerequisites(); });
$('#content-reviewed').addEventListener('change', () => { invalidateCertificate(); updatePrerequisites(); });
updatePrerequisites();
const checkboxes = [...document.querySelectorAll('[data-check]')];
function updateChecklist() { const count = checkboxes.filter((box) => box.checked).length; $('#checklist-status').textContent = `${count} de ${checkboxes.length} pasos marcados. Esta lista vive en tu navegador.`; try { localStorage.setItem('decimal-binario-checklist', JSON.stringify(checkboxes.map((box) => box.checked))); } catch {} }
try { const saved = JSON.parse(localStorage.getItem('decimal-binario-checklist') || '[]'); checkboxes.forEach((box, index) => { box.checked = Boolean(saved[index]); }); } catch {}
checkboxes.forEach((box) => box.addEventListener('change', updateChecklist)); updateChecklist();
const navLinks = [...document.querySelectorAll('.section-nav a')];
const sections = [...document.querySelectorAll('.page-section')];
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => { if (entry.isIntersecting) visited.add(entry.target.id); });
  const active = sections.filter((section) => visited.has(section.id)).length;
  $('.progress-track').setAttribute('aria-valuenow', String(active));
  $('#progress-bar').style.width = `${active * 20}%`;
  $('#progress-label').textContent = `Ruta: ${active} de 5 visitadas`;
  let current = sections.find((section) => { const rect = section.getBoundingClientRect(); return rect.top < innerHeight * 0.45 && rect.bottom > 130; }) || sections[0];
  navLinks.forEach((link) => { if (link.hash === `#${current.id}`) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); });
}, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
sections.forEach((section) => observer.observe(section));
renderBits(); showExercise(); showErrorCase(); renderQuiz();
