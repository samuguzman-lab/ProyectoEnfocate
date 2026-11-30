/* ===================== 1. CONFIGURACIÓN Y DATOS EDITABLES ===================== */
const CONFIG = {
  GEMINI_API_KEY: '',               // Pega tu clave de Gemini. Vacía = se usa la revisión local.
  GEMINI_MODEL: 'gemini-2.0-flash', // Cambia el modelo si Google lo actualiza.
  PALABRAS_POR_FRAGMENTO: 170,      // Tamaño de cada cápsula (150 a 200 palabras).
  MIN_ENFOQUE: 15, MIN_PAUSA: 2,    // Minutos de enfoque y de pausa.
  MENSAJE_MS: 6000                  // Cuánto dura el mensaje de la foca (antes 4000).
};
const FELICITACIONES = ['¡Muy bien!', '¡Eso es, sigue así!', '¡Qué buen resumen!', '¡Tú puedes con esto!', '¡Vas genial!'];
/* Cursos: cada uno tiene 5 pasos (información + pregunta de opción múltiple) */
const CURSOS = [
   { id: 'estres', titulo: 'Maneja el estrés al leer', emoji: 'estres2.avif', pasos: [
    { emoji: 'respirar.gif', titulo: 'Respira antes de empezar', info: 'Antes de empezar a leer, respira profundamente. Una exhalación larga activa el sistema que calma el cuerpo. Un consejo útil: inhala 4 segundos, sostén 4 y exhala 6.',
      pregunta: '¿Por qué es mejor exhalar más largo de lo que inhalas?', opciones: ['Porque ayuda a bajar la activación del cuerpo', 'Porque se llena más el pecho', 'Porque se gasta más aire'], correcta: 0, explicacion: 'La exhalación lenta le indica al cuerpo que puede relajarse.' },
    { emoji: 'memoria.gif', titulo: 'Cuida tu memoria de trabajo', info: 'Tu memoria de trabajo guarda pocas cosas a la vez. Si intentas retener todo un texto, se satura y llega el cansancio.',
      pregunta: 'Si sientes que el texto "no te cabe en la cabeza" y te satura. ¿Qué es lo más útil?', opciones: ['Releer todo desde el inicio', 'Reducir lo que intentas retener: un bloque a la vez', 'Leer más rápido'], correcta: 1, explicacion: 'Menos información simultánea evita la saturación.' },
    { emoji: 'pausaF.gif', titulo: 'Pausa antes de agotarte', info: 'Los ciclos cortos de enfoque con pausas planificadas previenen el agotamiento. Pausar antes de cansarte rinde más que pausar cuando ya no puedes.',
      pregunta: '¿Cuándo es más útil hacer una pausa?', opciones: ['Antes de agotarte, de forma planificada', 'Solo cuando ya no puedes más', 'Nunca, para no perder el ritmo'], correcta: 0, explicacion: 'La pausa planificada protege tu atención.' },
    { emoji: 'dialogo.gif', titulo: 'Cambia tu diálogo interno', info: 'Las frases como "nunca voy a terminar" aumentan el estrés. Cambiarlas por frases realistas baja la presión.',
      pregunta: '¿Cuál es una reformulación más útil de "nunca voy a terminar"?', opciones: ['Terminaré mañana sin falta', 'Ahora solo me ocupo de este bloque', 'No importa si no termino'], correcta: 1, explicacion: 'Enfocarte en lo inmediato reduce la sensación de carga.' },
    { emoji: 'metas.gif', titulo: 'Define metas pequeñas', info: 'Antes de leer, decide cuántos bloques harás y cuándo descansarás. Una meta concreta reduce la procrastinación.',
      pregunta: '¿Cuál es una meta concreta?', opciones: ['Estudiar mucho hoy', 'Leer 3 bloques y luego descansar 2 minutos', 'Ver qué pasa'], correcta: 1, explicacion: 'Una meta medible te dice cuándo terminaste.' } ] },
  { id: 'sintesis', titulo: '¿Cómo sintetizar un texto?', emoji: 'texto.avif', pasos: [
    { emoji: 'tema.gif', titulo: 'Tema e idea principal', info: 'Para sintetizar un texto debes identificar el tema y la idea principal. El tema dice de qué trata el texto. “La idea principal es lo más importante que el texto quiere decir sobre el tema.',
      pregunta: 'Por ejemplo: Un párrafo habla del sueño y afirma que dormir bien mejora la memoria. ¿Cuál es tema y la idea principal?', opciones: ['Tema: El sueño. Idea: dormir mas horas', ' Tema: El sueño. Idea: dormir bien mejora la memoria', 'Tema: Acostarse y dormir es un hábito. Idea: mejorar la memoria'], correcta: 1, explicacion: '"El sueño" es el tema; la idea principal es que afirma que dormir bien mejora la memoria.' },
    { emoji: 'palabrasclaves.gif', titulo: 'Palabras clave sustanciales', info: 'Cuando quieres sintetizar un texto, fijate en las palabras clave. Una palabra clave es aquella que contiene información importante para entender el mensaje. Si las quitamos, la idea puede perder su significado. En cambio, palabras como los conectores y otras de uso común no son palabras clave.',
      pregunta: 'Ejemplo: "La repetición espaciada fortalece el recuerdo", ¿cuál es mejor palabra clave?', opciones: ['la', 'repetición espaciada ', 'fortalece el'], correcta: 1, explicacion: 'Nombra el concepto central de la frase.' },
    { emoji: 'parafra.gif', titulo: 'Parafrasear', info: 'Parafrasear es decir la misma idea con otras palabras sin cambiar su sentido. Copiar no demuestra que hayas comprendido el texto; cambiar el sentido del texto tampoco.',
      pregunta: '¿Qué es una buena paráfrasis?', opciones: ['Copiar y pegar', 'Conservar la idea y cambiar la forma de decirla', 'Agregar opiniones nuevas'], correcta: 1, explicacion: 'Mantiene el significado con tus propias palabras.' },
    { emoji: 'general.gif', titulo: 'El resumen', info: 'El resumen es una herramienta para la sistesis del texto, un resumen reúne lo más importante de un texto, comenzando por la idea principal y siguiendo con algunos detalles importantes.Los detalles se sacan del mismo texto. Son las ideas secundarias que ayudan a explicar, ampliar o dar ejemplos de la idea principal',
      pregunta: 'La mejor manera de ordenar un resumen?', opciones: ['Primero escribe la idea más importante y después agrega los detalles que la explican., ', 'Al azar', 'Solo con detalles'], correcta: 0, explicacion: 'Así se construye un esquema mental estable.' },
    { emoji: 'recuerdoF.gif', titulo: 'Recuerdo activo', info: 'Después de resumir, intenta recordar la idea sin mirar el texto. Ese esfuerzo fortalece la memoria a largo plazo.',
      pregunta: '¿Qué conviene hacer después de resumir para recordar mejor?', opciones: ['Releer el texto tres veces seguidas', 'Intentar recordar la idea sin mirar y luego comprobar', 'Dejarlo y no volver'], correcta: 1, explicacion: 'Recuperar activamente la información consolida el recuerdo.' } ] }
];
const VIDEOS = [
  { titulo: '¿TDAH? No Es Lo Que Crees', id: '6FarQGXVcsg' },
  { titulo: '3 MÉTODOS para CONCENTRARSE MÁS al Leer o Estudiar', id: '6yMEASUy64s' },
  { titulo: 'Ataque de ansiedad: Consejos sobre cómo combatir la ansiedad', id: '34ZVrmJxEUo' }
];
const ENLACES = [
  { titulo: 'El Club del TDAH - Adultos con déficit de atención (TDAH) en América Latina', url: 'https://www.facebook.com/groups/165036530849966/' },
  { titulo: 'Hablemos de TDAH|PODCAST DE APNADAH', url: 'https://apnadah.org/podcast' },
];

/* ===================== 2. UTILIDADES ===================== */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const azar = a => a[Math.floor(Math.random() * a.length)];
const mmss = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
const visual = (v, c) => /\.(png|jpe?g|webp|avif|svg|gif)$/i.test(v) ? '<img class="' + c + '" src="' + v + '" alt="">' : v;
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); // ignora tildes y mayúsculas
function lev(a, b) { // distancia de edición (para detectar errores de escritura)
  if (Math.abs(a.length - b.length) > 2) return 3;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

/* ===================== 3. SONIDOS ENVOLVENTES (estilo videojuego) ===================== */
let ctx;
function nota(f, d = .12, tipo = 'square', t = 0, vol = .1, f2) {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume();
    const o = ctx.createOscillator(), g = ctx.createGain(), fl = ctx.createBiquadFilter(), t0 = ctx.currentTime + t;
    o.type = tipo; o.frequency.setValueAtTime(f, t0); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + d);
    fl.type = 'lowpass'; fl.frequency.value = 3200;
    g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + .01); g.gain.exponentialRampToValueAtTime(.0001, t0 + d);
    o.connect(fl); fl.connect(g); g.connect(ctx.destination); o.start(t0); o.stop(t0 + d + .02);
  } catch (e) {}
}
const sfx = {
  click: () => nota(660, .07, 'square', 0, .07, 990),
  moneda: () => { nota(988, .08, 'square', 0, .1); nota(1319, .25, 'square', .08, .1); },
  acierto: () => [523, 659, 784, 1047, 1319].forEach((f, i) => { nota(f, .16, 'triangle', i * .07, .12); nota(f / 2, .16, 'square', i * .07, .05); }),
  error: () => nota(300, .35, 'sawtooth', 0, .1, 110),
  nivel: () => [392, 523, 659, 784, 1047, 1319, 1568].forEach((f, i) => nota(f, .2, 'square', i * .08, .1)),
  carta: () => nota(880, .06, 'square', 0, .07, 1320),
  alarma: () => [880, 1175, 880, 1175].forEach((f, i) => nota(f, .18, 'square', i * .2, .12))
};
let alarmaId;
const alarmaOn = () => { alarmaOff(); sfx.alarma(); alarmaId = setInterval(sfx.alarma, 1200); }; // suena hasta pulsar "Volver"
const alarmaOff = () => { clearInterval(alarmaId); alarmaId = null; };
document.addEventListener('click', e => { if (e.target.closest('button')) sfx.click(); });

/* ===================== 4. VOZ ===================== */
let voces = [];
if ('speechSynthesis' in window) { voces = speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => { voces = speechSynthesis.getVoices(); }; }
function mejorVoz() { // elige la voz en español más natural y femenina disponible
  let mejor = null, max = -99;
  voces.forEach(v => {
    if (!/^es/i.test(v.lang)) return; let s = 10;
    if (/natural|neural|online/i.test(v.name)) s += 8;
    if (/google/i.test(v.name)) s += 4;
    if (/sabina|helena|paulina|m[oó]nica|dalia|elena|luc[ií]a|sof[ií]a|laura|camila|salom[eé]|female|mujer/i.test(v.name)) s += 5;
    if (/jorge|diego|pablo|ra[uú]l|\bmale\b/i.test(v.name)) s -= 3;
    if (/es-(CO|MX|US|419|AR)/i.test(v.lang)) s += 2;
    if (s > max) { max = s; mejor = v; }
  });
  return mejor;
}
function leer(texto) { // lee frase por frase, con ritmo pausado y tono amable
  if (!('speechSynthesis' in window)) return; speechSynthesis.cancel(); const v = mejorVoz();
  (String(texto).match(/[^.!?;:\n]+[.!?;:]?/g) || [texto]).map(s => s.trim()).filter(Boolean).forEach(s => {
    const u = new SpeechSynthesisUtterance(s); u.lang = v ? v.lang : 'es-ES'; if (v) u.voice = v; u.rate = .9; u.pitch = 1.1; u.volume = 1; speechSynthesis.speak(u);
  });
}
const detenerVoz = () => 'speechSynthesis' in window && speechSynthesis.cancel();

/* ===================== 5. MASCOTA ANIMADA ===================== */
let temporizadorBurbuja;
function decir(msg, celebrar) {
  $('#burbuja').textContent = msg; $('#burbuja').classList.add('visible');
  clearTimeout(temporizadorBurbuja); temporizadorBurbuja = setTimeout(() => $('#burbuja').classList.remove('visible'), CONFIG.MENSAJE_MS);
  if (celebrar) celebra();
}
function celebra() { const f = $('#foca-mascota'); f.classList.remove('celebra'); void f.getBoundingClientRect(); f.classList.add('celebra'); setTimeout(() => f.classList.remove('celebra'), 1300); }

/* ===================== 6. USUARIOS (nombres únicos, contraseña guardada cifrada) ===================== */
const LS = 'enfocate_usuarios';
const leerUsuarios = () => { try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch (e) { return {}; } };
const guardarUsuarios = u => { try { localStorage.setItem(LS, JSON.stringify(u)); } catch (e) {} };
async function hash(s) {
  if (!(window.crypto && crypto.subtle)) return btoa(unescape(encodeURIComponent(s)));
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
let U = null;
const claveUsuario = n => norm(n.trim()).replace(/\s+/g, ' '); // "Ana", "ana" y "Aná" cuentan como el mismo nombre
function guardar() { if (!U || U.invitado) return; const us = leerUsuarios(); us[claveUsuario(U.nombre)] = U; guardarUsuarios(us); }

let modo = 'nuevo'; // 'nuevo' = crear cuenta, 'existe' = ya tengo cuenta
function ponerModo(m) {
  modo = m; $('#tab-nuevo').setAttribute('aria-pressed', m === 'nuevo'); $('#tab-existe').setAttribute('aria-pressed', m === 'existe');
  $('#campo-edad').hidden = m !== 'nuevo'; $('#f-edad').required = m === 'nuevo';
  $('#btn-entrar').textContent = m === 'nuevo' ? 'Crear cuenta y entrar' : 'Entrar'; $('#login-msg').textContent = '';
}
$('#tab-nuevo').onclick = () => ponerModo('nuevo'); $('#tab-existe').onclick = () => ponerModo('existe'); ponerModo('nuevo');
$('#form-login').addEventListener('submit', async e => {
  e.preventDefault(); const nombre = $('#f-nombre').value.trim(), k = claveUsuario(nombre), clave = await hash($('#f-clave').value), us = leerUsuarios();
  if (modo === 'nuevo') {
    if (us[k]) { $('#login-msg').textContent = 'Ese nombre ya está en uso. Elige otro, o usa «Ya tengo cuenta».'; sfx.error(); return; }
    const nuevo = { nombre, edad: +$('#f-edad').value, clave, puntos: 0, progreso: {} }; us[k] = nuevo; guardarUsuarios(us); entrar(nuevo);
  } else {
    if (!us[k]) { $('#login-msg').textContent = 'No encontramos esa cuenta. Revisa el nombre o crea una nueva.'; sfx.error(); return; }
    if (us[k].clave !== clave) { $('#login-msg').textContent = 'Contraseña incorrecta.'; sfx.error(); return; }
    entrar(us[k]);
  }
});
$('#btn-invitado').onclick = () => { // nombre asignado automáticamente
  const us = leerUsuarios(); let n; do { n = 'Explorador' + (100 + Math.floor(Math.random() * 900)); } while (us[claveUsuario(n)]);
  entrar({ nombre: n, invitado: true, puntos: 0, progreso: {} });
};
function entrar(u) {
  U = u; U.progreso = U.progreso || {}; U.puntos = U.puntos || 0; seg = 0; enPausa = false;
  $('#pantalla-login').hidden = true; $('#app').hidden = false; $('#mascota').hidden = false;
  $('#usuario').textContent = u.nombre; $('#hero-titulo').textContent = '¡Hola, ' + u.nombre + '!'; pintarPuntos(); mostrar('inicio');
  decir('¡Hola, ' + u.nombre + '! Vamos a aprender juntos.', true); iniciarReloj();
}
$('#btn-salir').onclick = () => { // cerrar sesión
  guardar(); detenerVoz(); alarmaOff(); U = null; enPausa = false; seg = 0;
  $('#pausa').hidden = true; $('#app').hidden = true; $('#mascota').hidden = true; $('#pantalla-login').hidden = false;
  $('#form-login').reset(); $('#login-msg').textContent = ''; ponerModo('nuevo');
};

/* ===================== 7. PUNTOS, NIVELES Y NAVEGACIÓN ===================== */
const nivelDe = p => 1 + Math.floor(p / 100);
function pintarPuntos() { $('#puntos-total').textContent = U.puntos + ' pts'; $('#nivel').textContent = 'Nv ' + nivelDe(U.puntos); $('#xp-barra').style.width = (U.puntos % 100) + '%'; }
function sumar(n) { // suma o resta puntos (nunca bajan de 0) y celebra al subir de nivel
  const antes = nivelDe(U.puntos); U.puntos = Math.max(0, U.puntos + n); guardar(); pintarPuntos();
  if (nivelDe(U.puntos) > antes) { sfx.nivel(); decir('¡Subiste al nivel ' + nivelDe(U.puntos) + '!', true); }
}
const VISTAS = ['inicio', 'leer', 'lectura', 'resumen', 'final', 'aprende', 'curso', 'recursos'];
function mostrar(v) {
  VISTAS.forEach(x => $('#vista-' + x).hidden = x !== v);
  const menu = ['aprende', 'curso'].includes(v) ? 'aprende' : ['leer', 'lectura', 'resumen', 'final'].includes(v) ? 'leer' : v === 'recursos' ? 'recursos' : '';
  $$('.menu button').forEach(b => b.setAttribute('aria-current', b.dataset.ir === menu ? 'page' : 'false'));
  if (v === 'aprende') pintarNiveles(); window.scrollTo(0, 0);
}
$$('[data-ir]').forEach(b => b.onclick = () => { detenerVoz(); mostrar(b.dataset.ir); });

/* ===================== 8. ENTRADA DE TEXTO (PDF/TXT) Y BORRAR ===================== */
if (window.pdfjsLib) pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
$('#archivo').addEventListener('change', async e => {
  const f = e.target.files[0]; if (!f) return; $('#leer-msg').textContent = 'Leyendo archivo…';
  try {
    if (f.name.toLowerCase().endsWith('.pdf')) {
      const pdf = await pdfjsLib.getDocument({ data: await f.arrayBuffer() }).promise; let t = '';
      for (let p = 1; p <= pdf.numPages; p++) { const c = await (await pdf.getPage(p)).getTextContent(); t += c.items.map(i => i.str).join(' ') + '\n'; }
      $('#texto').value = t;
    } else $('#texto').value = await f.text();
    $('#leer-msg').textContent = '';
  } catch (err) { $('#leer-msg').textContent = 'No se pudo leer el archivo. Pega el texto manualmente.'; }
});
$('#btn-borrar').onclick = () => { $('#texto').value = ''; $('#archivo').value = ''; $('#leer-msg').textContent = ''; $('#texto').focus(); }; // borra todo con un clic
$('#btn-limpiar').onclick = () => { $('#resumen-frag').value = ''; $('#resumen-frag').focus(); };

/* ===================== 9. FRAGMENTACIÓN Y PALABRAS CLAVE ===================== */
const PARADA = new Set(('porque entonces tambien aunque donde cuando sobre entre hacia desde tiene tienen puede pueden ademas mismo otros otras cada esta estos estas todo todos como pero para cual cuales quien sino hasta durante mediante segun mucho muchos algunos forma parte hace hacen sido siendo tanto menos tiene ellos ellas esto eso aquel que con por una uno unos unas los las del sus nos les muy mas fue son era sea ser hay').split(' '));
function claves(t) { // palabras clave sustanciales: frecuentes y largas, sin palabras vacías
  const c = {}, o = {};
  (t.toLowerCase().match(/[a-záéíóúñü]{5,}/g) || []).forEach(w => { const n = norm(w); if (PARADA.has(n)) return; const s = n.slice(0, 5); c[s] = (c[s] || 0) + 1 + w.length / 12; o[s] = o[s] || w; });
  return Object.keys(c).sort((a, b) => c[b] - c[a]).slice(0, 5).map(s => o[s]);
}
function fragmentarLocal(texto) {
  const frases = texto.replace(/\s+/g, ' ').split(/(?<=[.!?])\s+/), out = []; let acum = [], n = 0;
  const cerrar = () => { const t = acum.join(' '); out.push({ texto: t, palabras_clave: claves(t), pista: '' }); acum = []; n = 0; };
  frases.forEach(f => { acum.push(f); n += f.split(' ').length; if (n >= CONFIG.PALABRAS_POR_FRAGMENTO) cerrar(); });
  if (acum.length) cerrar(); return out;
}
async function gemini(prompt) { // llamada genérica a Gemini que devuelve JSON
  const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + CONFIG.GEMINI_MODEL + ':generateContent?key=' + CONFIG.GEMINI_API_KEY, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: 'application/json' } })
  });
  if (!r.ok) throw new Error('Gemini ' + r.status);
  return JSON.parse((await r.json()).candidates[0].content.parts[0].text.replace(/```json|```/g, '').trim());
}
const fragmentarGemini = t => gemini('Divide este texto académico en fragmentos de 150 a 200 palabras, sin cambiar su contenido, de lo general a lo particular. Para cada fragmento da de 3 a 5 palabras clave SUSTANCIALES (conceptos sin los cuales la idea pierde sentido). Responde SOLO un JSON: [{"texto":"...","palabras_clave":["..."],"pista":"consejo breve para resumir sin dar el resumen"}]. Texto:\n' + t);


/* ===================== 10. REVISIÓN DEL RESUMEN (concordancia y ortografía) ===================== */
const toks = t => (norm(t).match(/[a-z]{4,}/g) || []).filter(w => !PARADA.has(w));
const ERRORES = { porke: 'porque', xq: 'porque', aser: 'hacer', vien: 'bien', kiero: 'quiero', haber: 'a ver', aora: 'ahora', ablar: 'hablar', ase: 'hace' };
function validarLocal(frag, resumen) {
  const fv = new Set(toks(frag.texto)), rt = [...new Set(toks(resumen))];
  const enFrag = w => { if (fv.has(w)) return true; for (const x of fv) if (x.startsWith(w.slice(0, 5)) || w.startsWith(x.slice(0, 5)) || (w.length >= 5 && lev(w, x) <= 1)) return true; return false; };
  const precision = rt.length ? rt.filter(enFrag).length / rt.length : 0;
  const ks = (frag.palabras_clave || []).map(k => norm(k).slice(0, 5));
  const aciertos = ks.filter(s => rt.some(w => w.startsWith(s) || lev(w.slice(0, 5), s) <= 1)).length;
  const concuerda = rt.length >= 2 && precision >= .45 && (aciertos >= 1 || !ks.length);
  const ortografia = [];
  rt.forEach(w => {
    if (ERRORES[w]) ortografia.push({ mal: w, bien: ERRORES[w] });
    else if (/(.)\1{2,}/.test(w)) ortografia.push({ mal: w, bien: 'letras repetidas' });
    else if (w.length >= 5 && !fv.has(w)) { const x = [...fv].find(x => x !== w && lev(w, x) === 1); if (x) ortografia.push({ mal: w, bien: x }); }
  });
  let consejo = '';
  if (!concuerda) consejo = rt.length < 2 ? 'Escribe una idea un poco más completa, con tus palabras.'
    : aciertos === 0 ? 'Tu resumen aún no habla de lo central. Mira las palabras resaltadas, por ejemplo «' + (frag.palabras_clave[0] || 'la idea principal') + '», y cuenta qué dice el texto sobre eso.'
    : 'Algunas ideas no aparecen en el fragmento. Relee y escribe solo lo que el texto dice.';
  return { concuerda, ortografia, consejo };
}
async function validar(frag, resumen) { // con Gemini si hay clave; si falla, revisión local
  if (CONFIG.GEMINI_API_KEY) {
    try {
      const r = await gemini('Eres un tutor amable. Fragmento:\n' + frag.texto + '\n\nResumen del estudiante:\n' + resumen + '\n\nResponde SOLO JSON {"concuerda":true|false,"ortografia":[{"mal":"","bien":""}],"consejo":"mensaje cálido de máximo 25 palabras que guíe sin dar el resumen"}. "concuerda" es true si la idea principal del resumen coincide con el fragmento. NO marques como error la falta de tildes ni las mayúsculas.');
      return { concuerda: !!r.concuerda, ortografia: r.ortografia || [], consejo: r.consejo || '' };
    } catch (e) { console.warn(e); }
  }
  return validarLocal(frag, resumen);
}

/* ===================== 11. PISTAS (distintas en cada clic) ===================== */
function armarPistas(f) {
  const k1 = f.palabras_clave[0] || 'la idea central', k2 = f.palabras_clave[1] || k1;
  const p = [
    'Idea: empieza respondiendo «¿de qué trata?». Fíjate en «' + k1 + '».',
    'Instrucción: usa «' + k1 + '» y «' + k2 + '» en una misma frase.',
    'Plantilla: «Este fragmento explica ___ y dice que ___».',
    'Apoyo: relee solo la primera y la última frase; suelen traer la idea central.',
    'Truco: imagina que se lo cuentas a un amigo en 10 segundos.',
    'Idea: ¿qué pasaría si este fragmento no existiera? Esa respuesta es tu resumen.',
    'Ánimo: escribe una frase corta primero y luego mejórala. No tiene que ser perfecta.',
    'Instrucción: evita copiar; cambia al menos tres palabras por otras tuyas.'
  ].sort(() => Math.random() - .5);
  if (f.pista) p.unshift(f.pista); return p;
}

/* ===================== 12. LECTURA POR FRAGMENTOS ===================== */
let L = { frag: [], i: 0, res: [], pts: 0, combo: 0, pistas: [], ip: 0 };
$('#btn-procesar').onclick = async () => {
  const t = $('#texto').value.trim(); if (!t) { $('#leer-msg').textContent = 'Pega un texto o sube un archivo primero.'; return; }
  $('#leer-msg').textContent = 'Fragmentando tu texto…'; let frag;
  try { frag = CONFIG.GEMINI_API_KEY ? await fragmentarGemini(t) : fragmentarLocal(t); } catch (err) { console.warn(err); frag = fragmentarLocal(t); }
  $('#leer-msg').textContent = ''; L = { frag, i: 0, res: [], pts: 0, combo: 0, pistas: [], ip: 0 }; anunciarReto();
};
function resaltar(texto, ks) { // marca las palabras clave dentro del fragmento
  const st = ks.map(k => norm(k).slice(0, 5));
  return texto.split(/(\s+)/).map(tok => { const w = norm(tok.replace(/[^\p{L}]/gu, '')); return w.length >= 5 && st.some(s => w.startsWith(s)) ? '<mark>' + esc(tok) + '</mark>' : esc(tok); }).join('');
}
function pintarCombo() { $('#combo').hidden = L.combo < 2; $('#combo').textContent = 'Combo x' + L.combo; }
function pintarFragmento() {
  const f = L.frag[L.i]; f.palabras_clave = f.palabras_clave || [];
  $('#frag-num').textContent = (L.i + 1) + ' de ' + L.frag.length; $('#frag-barra').style.width = (L.i / L.frag.length * 100) + '%';
  $('#frag-texto').innerHTML = resaltar(f.texto, f.palabras_clave);
  $('#claves').innerHTML = f.palabras_clave.map(k => '<span class="clave">' + esc(k) + '</span>').join('');
  $('#resumen-frag').value = ''; $('#pista').hidden = true; $('#frag-puntos').textContent = L.pts; L.pistas = armarPistas(f); L.ip = 0; pintarCombo();
}
$('#btn-pista').onclick = () => { $('#pista').textContent = L.pistas[L.ip++ % L.pistas.length]; $('#pista').hidden = false; };
$('#btn-audio').onclick = () => leer(L.frag[L.i].texto);
$('#btn-continuar').onclick = async () => {
  const r = $('#resumen-frag').value.trim(); if (r.length < 10) { decir('Escribe tu resumen primero, ¡tú puedes!'); return; }
  const b = $('#btn-continuar'); b.disabled = true; decir('Estoy revisando tu resumen…'); const f = L.frag[L.i], v = await validar(f, r); b.disabled = false;
  if (!v.concuerda) { // no coincide: resta puntos, guía y NO deja continuar
    sumar(-5); L.pts = Math.max(0, L.pts - 5); L.combo = 0; sfx.error(); pintarCombo(); $('#frag-puntos').textContent = L.pts;
    decir((v.consejo || 'Tu resumen no coincide con el fragmento. Relee y vuelve a intentarlo.') + ' (−5 puntos)'); return;
  }
  const nr = norm(r), usadas = f.palabras_clave.filter(k => nr.includes(norm(k).slice(0, 5))).length, err = (v.ortografia || []).length;
  L.combo++; let g = 10 + Math.min(usadas, 3) * 5 + Math.min(L.combo - 1, 3) * 3; g = Math.max(5, g - err * 2);
  L.pts += g; L.res.push(r); detenerVoz(); sfx.acierto(); sumar(g);
   let msg = azar(FELICITACIONES) + ' +' + g + ' puntos'; if (err) msg += '. Ojo con: ' + v.ortografia.slice(0, 3).map(o => o.mal + ' → ' + o.bien).join(', ');
  decir(msg, true); microChequeo();
};

/* ===================== 13. RESUMEN FINAL, PUNTAJE Y RECOMPENSA ===================== */
function pintarResumen() { if (reto && reto.activo) terminarReto(true); $('#resumen-lista').innerHTML = L.res.map(r => '<li>' + esc(r) + '</li>').join(''); mostrar('resumen'); }
$('#btn-audio-resumen').onclick = () => leer(L.res.join('. '));
$('#btn-resumen-sig').onclick = () => {
  detenerVoz(); const p = L.pts, n = L.frag.length;
  $('#final-premio').textContent = p >= n * 20 ? '🥇' : p >= n * 12 ? '🥈' : '🥉';
  $('#final-msg').textContent = 'Terminaste tu lectura con tus propias palabras. Eso es estudiar de verdad.'; $('#final-puntos').textContent = p; sfx.nivel(); decir('¡Misión cumplida!', true); mostrar('final');
};
$('#btn-final').onclick = () => { $('#btn-borrar').click(); mostrar('inicio'); };

/* ===================== 14. APRENDE: NIVELES Y CURSOS ===================== */
let C = null;
function pintarNiveles() {
  $('#niveles').innerHTML = CURSOS.map(c => { const p = U.progreso[c.id];
      return '<button class="nivel ' + (p ? 'completo' : '') + '" data-curso="' + c.id + '"><span class="nivel-emoji">' + visual(c.emoji, 'nivel-img') + '</span><span class="nivel-titulo">' + esc(c.titulo) + '</span><span>' + (p ? 'Completado · ' + p.pct + '% · ' + p.pts + ' puntos' : 'Sin completar · ' + c.pasos.length + ' preguntas') + '</span></button>'; }).join('');
  $$('[data-curso]').forEach(b => b.onclick = () => abrirCurso(b.dataset.curso));
}
function abrirCurso(id) { C = { c: CURSOS.find(x => x.id === id), i: 0, ac: 0, pts: 0 }; mostrar('curso'); pintarPaso(); }
function pintarPaso() {
  const p = C.c.pasos[C.i];
  $('#vista-curso').innerHTML = '<p class="suave">' + esc(C.c.titulo) + ' · Paso ' + (C.i + 1) + ' de ' + C.c.pasos.length + '</p><div class="progreso"><div style="width:' + (C.i / C.c.pasos.length * 100) + '%"></div></div>' +
   '<div class="premio">' + visual(p.emoji, 'paso-img') + '</div><h1>' + esc(p.titulo) + '</h1><p>' + esc(p.info) + '</p><button class="btn btn-claro" id="c-audio">Escuchar</button><h2>' + esc(p.pregunta) + '</h2>' +
    p.opciones.map((o, i) => '<button class="opcion" data-i="' + i + '">' + esc(o) + '</button>').join('') + '<p id="c-fb" role="status"></p><button class="btn" id="c-sig" hidden>Siguiente</button>';
  $('#c-audio').onclick = () => leer(p.titulo + '. ' + p.info + '. ' + p.pregunta + '. ' + p.opciones.join('. '));
  $$('.opcion').forEach(b => b.onclick = () => responder(+b.dataset.i, p));
  $('#c-sig').onclick = () => { detenerVoz(); C.i++; C.i < C.c.pasos.length ? pintarPaso() : terminarCurso(); };
}
function responder(i, p) {
  if (!$('#c-sig').hidden) return; const ok = i === p.correcta;
  $$('.opcion')[i].classList.add(ok ? 'ok' : 'mal'); $$('.opcion')[p.correcta].classList.add('ok');
  if (ok) { C.ac++; C.pts += 10; sfx.moneda(); sumar(10); decir(azar(FELICITACIONES), true); } else { sfx.error(); decir('¡Casi! Lee la explicación y sigue.'); }
  $('#c-fb').textContent = p.explicacion; $('#c-sig').hidden = false;
}
function terminarCurso() {
  const pct = Math.round(C.ac / C.c.pasos.length * 100), prev = U.progreso[C.c.id];
  U.progreso[C.c.id] = { pct: Math.max(pct, prev ? prev.pct : 0), pts: Math.max(C.pts, prev ? prev.pts : 0) }; guardar(); sfx.nivel(); decir('¡Nivel completado!', true);
  $('#vista-curso').innerHTML = '<div class="centrado"><div class="premio">' + (pct === 100 ? '🥇' : pct >= 60 ? '🥈' : '🥉') + '</div><h1>¡Nivel completado!</h1><p>Cada paso cuenta. Estás construyendo un hábito de estudio.</p><p class="grande"><strong>' + C.pts + '</strong> puntos · <strong>' + pct + '%</strong> del curso</p><button class="btn" id="c-volver">Volver a los niveles</button></div>';
  $('#c-volver').onclick = () => mostrar('aprende');
}

/* ===================== 15. RECURSOS ===================== */
$('#videos').innerHTML = VIDEOS.map(v => '<a class="nivel" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=' + v.id + '"><span class="video-portada"><img src="https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg" alt=""><span class="video-play">▶</span></span><span class="nivel-titulo">' + esc(v.titulo) + '</span></a>').join('');
$('#enlaces').innerHTML = ENLACES.map(l => '<li><a target="_blank" rel="noopener" href="' + l.url + '">' + esc(l.titulo) + '</a></li>').join('');

/* ===================== 16. RELOJ, PAUSA, ALARMA Y JUEGO DE MEMORIA ===================== */
let seg = 0, enPausa = false, segPausa = 0, relojActivo = false;
let reto = null;
function iniciarReloj() {
  if (relojActivo) return; relojActivo = true;
  setInterval(() => {
    if (!U) return;
    if (reto && reto.activo) { if ($('#vista-lectura').hidden) { reto = null; seg = 0; return; } reto.resta--; $('#reloj').textContent = '⏳ ' + mmss(Math.max(reto.resta, 0)); if (reto.resta <= 0) terminarReto(false); return; }
    if (enPausa) { // cuenta regresiva de la pausa
      if (segPausa > 0) { segPausa--; $('#pausa-reloj').textContent = mmss(segPausa); }
      if (segPausa === 0 && !alarmaId && $('#btn-pausa').hidden) { // terminó: alarma continua + juego
        alarmaOn(); $('#pausa-t').textContent = '¡Hora de volver!'; $('#pausa-txt').textContent = 'Calienta tu mente con este juego y luego vuelve.';
        $('#juego').hidden = false; armarJuego(); $('#btn-pausa').hidden = false;
      }
      return;
    }
    seg++; $('#reloj').textContent = mmss(seg);
    if (seg >= CONFIG.MIN_ENFOQUE * 60) { // empieza la pausa
      enPausa = true; segPausa = CONFIG.MIN_PAUSA * 60; detenerVoz(); $('#pausa-reloj').textContent = mmss(segPausa);
      $('#btn-pausa').hidden = true; $('#juego').hidden = true; $('#pausa').hidden = false; sfx.nivel();
    }
  }, 1000);
}
$('#btn-pausa').onclick = () => { // la alarma solo se apaga aquí
  alarmaOff(); enPausa = false; seg = 0; $('#pausa').hidden = true; $('#juego').hidden = true; $('#pausa-t').textContent = 'Pausa de 2 minutos'; $('#pausa-txt').textContent = 'Levántate, estírate y toma agua.'; decir('¡Pausa lista! Sigamos con calma.', true);
};
function armarJuego() { // memoria: 4 parejas
  const em = ['🦭', '📚', '⭐', '🎯'], cartas = [...em, ...em].sort(() => Math.random() - .5); let abiertas = [], pares = 0, bloq = false;
  $('#memoria').innerHTML = cartas.map((e, i) => '<button class="carta" data-e="' + e + '" aria-label="Carta ' + (i + 1) + '">' + e + '</button>').join(''); $('#juego-msg').textContent = 'Encuentra las 4 parejas.';
  $$('.carta').forEach(b => b.onclick = () => {
    if (bloq || b.classList.contains('abierta') || b.classList.contains('par')) return; b.classList.add('abierta'); sfx.carta(); abiertas.push(b);
    if (abiertas.length < 2) return; const [a, d] = abiertas;
    if (a.dataset.e === d.dataset.e) { a.classList.replace('abierta', 'par'); d.classList.replace('abierta', 'par'); abiertas = []; pares++; sfx.moneda();
      if (pares === 4) { sfx.acierto(); sumar(10); $('#juego-msg').textContent = '¡Mente despierta! +10 puntos'; decir('¡Mente despierta!', true); } }
    else { bloq = true; setTimeout(() => { a.classList.remove('abierta'); d.classList.remove('abierta'); abiertas = []; bloq = false; }, 700); }
  });
}
/* ===================== 17. RETO CON TIEMPO ===================== */
$('#btn-tiempo').onclick = () => {
  const abre = $('#tiempo-caja').hidden; $('#tiempo-caja').hidden = !abre; $('#btn-tiempo').setAttribute('aria-expanded', abre);
  $('#tiempo-txt').textContent = abre ? 'Escribe cuántos minutos quieres (de 1 a 120).' : 'Si no eliges, tendrás 15 minutos.';
};
function minutosElegidos() { const m = Math.round(+$('#tiempo-min').value); return !$('#tiempo-caja').hidden && m >= 1 && m <= 120 ? m : 15; }
function anunciarReto() {
  L.min = minutosElegidos();
  $('#reto-txt').textContent = 'Tu reto es completar tus resúmenes antes de que suene la alarma (' + L.min + ' minutos). ¡Mucha suerte!';
  $('#reto').hidden = false; sfx.nivel();
}
$('#btn-reto-ok').onclick = () => {
  $('#reto').hidden = true; reto = { resta: L.min * 60, activo: true }; enPausa = false; seg = 0;
  pintarFragmento(); mostrar('lectura'); decir('¡Mucha suerte! Tú puedes.', true);
};
function terminarReto(aTiempo) { // aTiempo = true: terminó todos los fragmentos antes de la alarma
  const n = L.frag.length, c = L.res.length, sobra = reto ? Math.max(reto.resta, 0) : 0;
  reto = null; enPausa = false; seg = 0; $('#reloj').textContent = mmss(0); // el contador del reto se detiene y empieza el ciclo normal de 15 minutos desde cero
    if (aTiempo) { sumar(20); L.pts += 20; decir('¡Terminaste antes de la alarma, te sobraron ' + mmss(sobra) + '! +20 puntos.', true); return; }
  const neto = c * 8 - (n - c) * 4; // suma 8 por fragmento completado y resta 4 por cada pendiente
  sumar(neto); L.pts = Math.max(0, L.pts + neto); detenerVoz(); alarmaOn();
  $('#fin-txt').textContent = 'Completaste ' + c + ' de ' + n + ' fragmentos.';
  $('#fin-pts').textContent = (neto >= 0 ? '+' : '') + neto + ' puntos del reto'; $('#fin').hidden = false;
}

$('#btn-fin-saltar').onclick = () => alarmaOff();
$('#btn-fin-ok').onclick = () => { alarmaOff(); $('#fin').hidden = true; L.res.length ? pintarResumen() : mostrar('inicio'); };
$('#btn-saltar').onclick = () => $('#btn-pausa').click();

/* ===================== 19. MICRO-CHEQUEO DE RECUERDO ACTIVO ===================== */
function avanzar() { // pasa al siguiente fragmento o al resumen
  L.i++; if (L.i < L.frag.length) pintarFragmento(); else { if (reto && reto.activo) terminarReto(true); pintarResumen(); }
}
function crearChequeo(f) { // arma una frase del fragmento con una palabra clave tapada y 3 opciones
  const ks = (f.palabras_clave || []).filter(k => k.length >= 5).sort(() => Math.random() - .5);
  const pool = [].concat(...L.frag.map(x => x.palabras_clave || []));
  for (const k of ks) {
    const st = norm(k).slice(0, 5);
    const frase = (f.texto.match(/[^.!?]+[.!?]?/g) || []).map(s => s.trim()).find(s => norm(s).includes(st) && s.split(/\s+/).length >= 6 && s.length <= 260);
    if (!frase) continue;
    const palabra = frase.split(/\s+/).find(w => norm(w.replace(/[^\p{L}]/gu, '')).startsWith(st)); if (!palabra) continue;
    const limpia = palabra.replace(/[^\p{L}]/gu, ''), correcta = limpia.toLowerCase();
    const malas = [...new Set(pool.map(p => p.toLowerCase()).filter(p => norm(p).slice(0, 5) !== st))].sort(() => Math.random() - .5).slice(0, 2);
    ['concepto', 'proceso', 'resultado', 'método'].forEach(g => { if (malas.length < 2 && !malas.includes(g)) malas.push(g); });
    return { frase: frase.replace(palabra, palabra.replace(limpia, '_____')), correcta, opciones: [correcta, ...malas].sort(() => Math.random() - .5) };
  }
  return null; // si no se puede armar la pregunta, se omite
}
let chq = null;
function microChequeo() {
  chq = crearChequeo(L.frag[L.i]); if (!chq) { avanzar(); return; }
  $('#chequeo-frase').textContent = chq.frase;
  $('#chequeo-op').innerHTML = chq.opciones.map((o, i) => '<button class="opcion" data-i="' + i + '">' + esc(o) + '</button>').join('');
  $('#chequeo-fb').hidden = true; $('#btn-chequeo-sig').hidden = true; $('#chequeo').hidden = false;
  $$('#chequeo-op .opcion').forEach(b => b.onclick = () => responderChequeo(b));
}
function responderChequeo(b) {
  if (!$('#btn-chequeo-sig').hidden) return; // ya respondió
  const ok = norm(b.textContent) === norm(chq.correcta);
  $$('#chequeo-op .opcion').forEach(x => { if (norm(x.textContent) === norm(chq.correcta)) x.classList.add('ok'); });
  if (ok) { sumar(5); L.pts += 5; sfx.moneda(); decir('¡Recordaste la idea! +5 puntos', true); $('#chequeo-fb').textContent = '¡Correcto! Recuperar la idea sin mirar el texto fortalece tu memoria.'; }
  else { b.classList.add('mal'); sfx.error(); decir('Casi. Ya lo repasaste, eso también ayuda.'); $('#chequeo-fb').textContent = 'La palabra era «' + chq.correcta + '». Equivocarse ayuda a recordar mejor, y aquí no quita puntos.'; }
  $('#chequeo-fb').hidden = false; $('#btn-chequeo-sig').hidden = false;
}
$('#btn-chequeo-sig').onclick = () => { $('#chequeo').hidden = true; avanzar(); };
const terminarRetoBase = terminarReto; // si el tiempo se acaba mientras responde, se cierra el micro-chequeo
terminarReto = function (aTiempo) { $('#chequeo').hidden = true; terminarRetoBase(aTiempo); };

/* ===================== 20. AUTOEVALUACIÓN METACOGNITIVA (fatiga y claridad) ===================== */
let auto = { fatiga: 0, claridad: 0, hecho: false };
$$('#autoeval .escala button').forEach(b => b.onclick = () => {
  const g = b.parentElement.dataset.escala; auto[g] = +b.dataset.v;
  $$('#autoeval [data-escala="' + g + '"] button').forEach(x => x.classList.toggle('sel', x === b));
  if (!(auto.fatiga && auto.claridad)) return;
  const dato = { fecha: new Date().toISOString().slice(0, 10), fatiga: auto.fatiga, claridad: auto.claridad, fragmentos: L.res.length };
  U.autoeval = U.autoeval || [];
  if (auto.hecho) U.autoeval[U.autoeval.length - 1] = dato; // si cambia una respuesta, se actualiza sin repetir puntos
  else { U.autoeval.push(dato); auto.hecho = true; sumar(5); sfx.moneda(); decir('Gracias por contarlo. +5 puntos', true); }
  guardar();
  $('#autoeval-msg').textContent = auto.fatiga >= 4 ? 'Gracias. Estás cansado: toma una pausa antes de seguir.' : 'Gracias por contarlo, así aprendes a conocerte.';
});
$('#btn-final').addEventListener('click', () => { // al salir, la escala queda lista para la próxima sesión
  auto = { fatiga: 0, claridad: 0, hecho: false }; $$('#autoeval button').forEach(x => x.classList.remove('sel')); $('#autoeval-msg').textContent = '';
});

