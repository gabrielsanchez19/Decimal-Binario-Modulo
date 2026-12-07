const positions = [16, 8, 4, 2, 1];
const exercises = [
  { decimal: 7, answer: '00111', hints: ['Empieza por 16: no cabe. Después revisa 8.', '7 es menor que 8. ¿Cuál es la posición mayor que sí cabe?', 'Comprueba el resto después de tu elección y decide qué bit ocupa cada posición restante.'] },
  { decimal: 19, answer: '10011', hints: ['Compara el resto con cada posición de izquierda a derecha.', '16 cabe y deja 3; compara las posiciones siguientes con ese resto.', 'Al terminar, el resto debe ser 0. Revisa las columnas de derecha a izquierda.'] },
  { decimal: 26, answer: '11010', hints: ['Después de elegir 16, actualiza el resto antes de seguir.', 'Elige la posición mayor que quepa en el resto.', 'Examina las posiciones pequeñas y conserva el lugar de cada bit, incluso si su valor es 0.'] }
];
const $ = (selector) => document.querySelector(selector);
const bitControls = $('#bit-controls');
let bits = [1, 0, 1, 0, 1];
let exerciseIndex = 0;
let hintIndex = 0;
let attempted = false;
const visited = new Set(['introduccion']);

function renderBits() {
  bitControls.replaceChildren();
  positions.forEach((value, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'bit-toggle';
    button.setAttribute('aria-pressed', String(Boolean(bits[index])));
    button.setAttribute('aria-label', `Posición ${value}, bit ${bits[index] ? 'activo' : 'inactivo'}`);
    button.innerHTML = `<strong>${bits[index]}</strong><span>valor ${value}</span>`;
    button.addEventListener('click', () => { bits[index] = bits[index] ? 0 : 1; updateExplorer(index); });
    bitControls.append(button);
  });
  const decimal = bits.reduce((total, bit, index) => total + bit * positions[index], 0);
  $('#explorer-bits').textContent = bits.join('');
  $('#explorer-sum').textContent = `${bits.map((bit, i) => bit ? positions[i] : null).filter(Number.isInteger).join(' + ') || '0'} = ${decimal}`;
}
function updateExplorer(restoreFocus = null) { renderBits(); if (Number.isInteger(restoreFocus)) bitControls.children[restoreFocus]?.focus(); }
$('#explorer-decimal').addEventListener('change', (event) => {
  const n = Number(event.target.value);
  bits = Array(positions.length).fill(0);
  let remainder = n;
  positions.forEach((value, index) => { if (remainder >= value) { bits[index] = 1; remainder -= value; } });
  updateExplorer();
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
    feedback.textContent = `¡Correcto! ${input}₂ = ${positions.filter((_, i) => input[i] === '1').join(' + ')} = ${sum}. La suma recupera ${expected.decimal}.`;
    feedback.className = 'feedback success';
    $('#check-answer').disabled = true;
    $('#answer-input').disabled = true;
    $('#hint-button').disabled = true;
    $('#next-exercise').hidden = false;
  } else {
    const reason = sum === expected.decimal ? 'La suma coincide, pero revisa que el patrón tenga cinco posiciones.' : `Ese patrón suma ${sum}; el objetivo es ${expected.decimal}. Revisa de izquierda a derecha qué posición falta o sobra.`;
    feedback.textContent = `Todavía no. ${reason} Puedes cambiar tu respuesta o pedir otra pista.`;
    feedback.className = 'feedback error';
  }
});
$('#answer-input').addEventListener('keydown', (event) => { if (event.key === 'Enter') $('#check-answer').click(); });
$('#next-exercise').addEventListener('click', () => { if (exerciseIndex < exercises.length - 1) { exerciseIndex += 1; showExercise(); $('#answer-input').focus(); } else { $('#feedback').textContent = 'Completaste los tres ejercicios. Vuelve a probar cualquier patrón en el explorador.'; $('#next-exercise').hidden = true; } });
document.querySelectorAll('[data-error]').forEach((button) => button.addEventListener('click', () => {
  document.querySelectorAll('[data-error]').forEach((b) => b.removeAttribute('aria-pressed'));
  button.setAttribute('aria-pressed', 'true');
  const target = $('#error-feedback');
  if (button.dataset.error === 'b') { target.textContent = 'Correcto. 23 = 16 + 4 + 2 + 1, así que el patrón es 10111₂. La posición de 8 permanece en 0; faltaba activar la de 2.'; target.className = 'feedback success'; }
  else if (button.dataset.error === 'a') { target.textContent = 'Activar 8 da 11101₂, cuya suma es 16 + 8 + 4 + 1 = 29. Para llegar a 23, conserva 8 en 0 y activa 2: 10111₂.'; target.className = 'feedback error'; }
  else { target.textContent = 'Agregar un bit cambia la cantidad de posiciones y no corresponde a esta representación de cinco bits. Mantén los valores 16, 8, 4, 2 y 1.'; target.className = 'feedback error'; }
}));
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
renderBits(); showExercise();
