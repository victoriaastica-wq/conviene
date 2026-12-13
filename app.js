/* Conviene — app web. Los datos del usuario quedan solo en este dispositivo (localStorage). */
(() => {
'use strict';

/* ---------- Constantes ---------- */
const KEY = 'conviene.v1';
const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const DIAS_C = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const RUBROS = [
  { id: 'super', n: 'Súper' }, { id: 'nafta', n: 'Nafta' }, { id: 'farmacia', n: 'Farmacia' },
  { id: 'cercania', n: 'Cercanía' }, { id: 'comer', n: 'Comer afuera' }, { id: 'otros', n: 'Otros' }
];
const ENTIDADES = [
  ['Cuenta DNI', 'billetera', '#1F9D63'], ['Mercado Pago', 'billetera', '#1590C8'], ['MODO', 'billetera', '#2D5BD8'],
  ['Naranja X', 'billetera', '#F26A21'], ['Ualá', 'billetera', '#1E3A8A'], ['Personal Pay', 'billetera', '#0B8DB8'],
  ['Brubank', 'billetera', '#5B3CC4'], ['Prex', 'billetera', '#00A3A1'], ['App YPF', 'billetera', '#1B4F9C'],
  ['Banco Nación', 'debito', '#1C6EA4'], ['Banco Provincia', 'debito', '#13854E'], ['Banco Ciudad', 'debito', '#E2382B'],
  ['Banco Galicia', 'credito', '#F6A04D'], ['Banco Santander', 'credito', '#D7261E'], ['BBVA', 'credito', '#0B3E8A'],
  ['Banco Macro', 'credito', '#13447C'], ['ICBC', 'credito', '#B5141B'], ['Banco Credicoop', 'credito', '#1A8F4C'],
  ['Banco Comafi', 'credito', '#2E6DB4'], ['Banco Patagonia', 'credito', '#2B4C9B'], ['Banco Supervielle', 'credito', '#C21F3A'],
  ['Banco Hipotecario', 'credito', '#E0662A'], ['Banco Columbia', 'credito', '#1B5E9B'], ['Tarjeta Carrefour', 'credito', '#2D6CC0'],
  ['Efectivo', 'efectivo', '#BFA56E'], ['Otro', 'credito', '#6B5FA8']
];
const ALIAS = { 'Cuenta DNI': ['Cuenta DNI', 'Banco Provincia'] };
const TIPOS = { credito: 'Crédito', debito: 'Débito', billetera: 'Billetera', efectivo: 'Efectivo' };
const CADENAS = ['Coto', 'Carrefour', 'Día', 'Dia', 'ChangoMás', 'Changomas', 'Chango Más', 'Jumbo', 'Disco', 'Vea', 'La Anónima', 'Josimar', 'Vital', 'Maxiconsumo', 'Diarco', 'Makro', 'YPF', 'Shell', 'Axion', 'Puma', 'Farmacity', 'Simplicity', 'Get the Look'];
const RUBRO_PALABRAS = {
  super: ['super', 'súper', 'supermercado', 'mercaderia', 'mercadería', 'compras', 'coto', 'carrefour', 'jumbo', 'disco', 'vea', 'chango', 'changomas', 'changomás', 'anonima', 'anónima', 'vital', 'diarco', 'makro', 'maxiconsumo', 'mayorista'],
  nafta: ['nafta', 'combustible', 'cargar', 'tanque', 'gasoil', 'ypf', 'shell', 'axion', 'puma', 'estacion', 'estación'],
  farmacia: ['farmacia', 'remedio', 'remedios', 'medicamento', 'medicamentos', 'perfumeria', 'perfumería', 'farmacity'],
  cercania: ['carniceria', 'carnicería', 'verduleria', 'verdulería', 'almacen', 'almacén', 'feria', 'cercania', 'cercanía', 'panaderia', 'panadería', 'kiosco', 'pescaderia', 'pescadería', 'granja'],
  comer: ['comer', 'restaurant', 'restaurante', 'resto', 'bar', 'cafe', 'café', 'delivery', 'pizza', 'cena', 'almuerzo']
};
const FALLBACK_PROMOS = { actualizado: null, promos: [] };

/* ---------- Utilidades ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const plata = (n) => '$ ' + Math.round(Number(n) || 0).toLocaleString('es-AR');
const pad = (n) => String(n).padStart(2, '0');
const iso = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const fromIso = (s) => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1); };
const hoy = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const fechaCorta = (s) => { const d = fromIso(s); return pad(d.getDate()) + '/' + pad(d.getMonth() + 1); };
const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const rubroNombre = (id) => (RUBROS.find((r) => r.id === id) || state.rubrosCustom.find((r) => r.id === id) || { n: id }).n;
const parseMonto = (s) => {
  if (s == null) return 0;
  let t = String(s).trim().replace(/\s/g, '').replace(/^\$/, '');
  if (/,\d{1,2}$/.test(t)) t = t.replace(/\./g, '').replace(',', '.'); else t = t.replace(/[.,]/g, '');
  const n = parseFloat(t);
  return isFinite(n) ? n : 0;
};

/* ---------- Estado (solo en este dispositivo) ---------- */
const BASE = { perfil: { barrio: '', zona: 'CABA', inflacion: 2.5, guia: true, visto: {} }, medios: [], pagos: [], rubrosCustom: [], aprendizaje: {}, alta: false };
let state = load();
let promosData = FALLBACK_PROMOS;
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(BASE);
    const s = JSON.parse(raw);
    return { ...structuredClone(BASE), ...s, perfil: { ...BASE.perfil, ...(s.perfil || {}) } };
  } catch (e) { return structuredClone(BASE); }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { toast('No se pudo guardar en este dispositivo'); }
}

/* ---------- Promos ---------- */
async function cargarPromos() {
  try {
    const r = await fetch('promos.json', { cache: 'no-cache' });
    if (!r.ok) throw new Error(r.status);
    const j = await r.json();
    if (j && Array.isArray(j.promos)) {
      promosData = j;
      try { localStorage.setItem(KEY + '.promos', JSON.stringify(j)); } catch (e) {}
    }
  } catch (e) {
    try { const c = localStorage.getItem(KEY + '.promos'); if (c) promosData = JSON.parse(c); } catch (e2) {}
  }
}
const vigente = (p, d) => !p.hasta || iso(d) <= p.hasta;
const zonaOk = (p) => p.zona !== 'PBA' || state.perfil.zona === 'PBA';
function medioCoincide(p, m) {
  if (!m.activo) return false;
  const nombres = ALIAS[p.entidad] || [p.entidad];
  let ok = nombres.includes(m.entidad);
  if (!ok && p.entidad === 'MODO' && m.modo && (m.tipo === 'credito' || m.tipo === 'debito')) ok = true;
  if (!ok) return false;
  if (p.tipos && p.tipos.length && !p.tipos.includes(m.tipo)) return false;
  if (p.red && m.red && m.red !== p.red) return false;
  return true;
}
const misMediosPara = (p) => state.medios.filter((m) => medioCoincide(p, m));
function promosDelDia(d, { rubro = null, soloMios = true } = {}) {
  return promosData.promos.filter((p) => p.dias.includes(d.getDay()) && vigente(p, d) && zonaOk(p) && (!rubro || p.rubro === rubro) && (!soloMios || misMediosPara(p).length));
}
function pctTexto(p) { return p.tipo === 'cuotas' ? p.cuotas : p.pct + '%'; }
function tipoTexto(p) { return p.tipo === 'cuotas' ? 'cuotas s/i' : p.tipo; }
function topeTexto(p) {
  if (p.tipo === 'cuotas') return p.minimo ? 'Desde ' + plata(p.minimo) : 'Sin interés';
  const per = { dia: 'por día', semana: 'por semana', mes: 'por mes', compra: 'por compra' }[p.periodo] || '';
  let t = p.tope ? 'Tope ' + plata(p.tope) + ' ' + per : 'Sin tope informado';
  if (p.minimo) t += ' · mínimo ' + plata(p.minimo);
  return t;
}

/* Cuánto del tope ya se usó en el período, según los pagos registrados. */
function usado(p, d) {
  if (!p.tope || !p.periodo || p.periodo === 'compra') return 0;
  const ref = d;
  return state.pagos.filter((x) => x.promoId === p.id).filter((x) => {
    const f = fromIso(x.fecha);
    if (p.periodo === 'dia') return iso(f) === iso(ref);
    if (p.periodo === 'mes') return f.getFullYear() === ref.getFullYear() && f.getMonth() === ref.getMonth();
    if (p.periodo === 'semana') { const a = inicioSemana(f), b = inicioSemana(ref); return iso(a) === iso(b); }
    return false;
  }).reduce((s, x) => s + (Number(x.ahorro) || 0), 0);
}
function inicioSemana(d) { const x = new Date(d); const k = (x.getDay() + 6) % 7; x.setDate(x.getDate() - k); x.setHours(0, 0, 0, 0); return x; }

/* Ahorro estimado de una promo para un monto. Cuotas: valor presente con inflación mensual. */
function calcular(p, monto, d) {
  monto = Number(monto) || 0;
  if (monto <= 0) return { ahorro: 0, nota: '' };
  if (p.minimo && monto < p.minimo) return { ahorro: 0, nota: 'Necesitás comprar al menos ' + plata(p.minimo) };
  if (p.tipo === 'cuotas') {
    const i = (Number(state.perfil.inflacion) || 0) / 100, n = p.cuotas || 1, c = monto / n;
    let vp = 0; for (let k = 1; k <= n; k++) vp += c / Math.pow(1 + i, k);
    return { ahorro: Math.max(0, monto - vp), nota: n + ' cuotas sin interés (ganancia por inflación)' };
  }
  const bruto = monto * p.pct / 100;
  if (!p.tope) return { ahorro: bruto, nota: '' };
  const resto = Math.max(0, p.tope - usado(p, d));
  const ahorro = Math.min(bruto, resto);
  let nota = '';
  if (resto <= 0) nota = 'Ya usaste todo el tope de este período';
  else if (bruto > resto) nota = 'Llega al tope: te rinde hasta ' + plata(resto / (p.pct / 100));
  return { ahorro, nota };
}

function recomendar({ rubro, monto, comercio, fecha }) {
  const d = fecha || hoy();
  const ms = monto || 50000;
  const c = norm(comercio);
  const ops = [];
  for (const p of promosData.promos) {
    if (p.rubro !== rubro || !p.dias.includes(d.getDay()) || !vigente(p, d) || !zonaOk(p)) continue;
    if (c && !norm(p.comercio).includes(c) && !/adherid|cercan|feria/.test(norm(p.comercio))) continue;
    for (const m of misMediosPara(p)) {
      const r = calcular(p, ms, d);
      ops.push({ p, m, ...r });
    }
  }
  ops.sort((a, b) => b.ahorro - a.ahorro || (b.p.pct || 0) - (a.p.pct || 0));
  return { ops, montoUsado: ms, supuesto: !monto };
}

/* Lectura de pedidos en lenguaje simple. */
function interpretar(txt) {
  const t = norm(txt);
  let rubro = null;
  for (const [id, words] of Object.entries(RUBRO_PALABRAS)) if (words.some((w) => new RegExp('\\b' + norm(w) + '\\b').test(t))) { rubro = id; break; }
  let comercio = '';
  for (const k of CADENAS) { if (/^d[ií]a$/i.test(k)) continue; if (new RegExp('\\b' + norm(k) + '\\b').test(t)) { comercio = k.replace(/Changomas|Chango Más/, 'ChangoMás'); break; } }
  if (!comercio && /\b(al|en|del|super|supermercado|supermercados) dia\b/.test(t)) comercio = 'Día';
  if (comercio && !rubro) rubro = ['YPF', 'Shell', 'Axion', 'Puma'].includes(comercio) ? 'nafta' : /farm|simplic|look/i.test(comercio) ? 'farmacia' : 'super';
  let monto = 0;
  const m = t.match(/\$?\s?(\d{1,3}(?:[.,]\d{3})+|\d+)(?:[.,]\d{1,2})?\s*(mil|k|lucas)?\b/);
  if (m) { monto = parseMonto(m[1]); if (m[2]) monto *= 1000; if (monto < 100 && !m[2]) monto = 0; }
  let fecha = hoy();
  if (/\bpasado manana\b/.test(t)) fecha = addDays(hoy(), 2);
  else if (/\bmanana\b/.test(t)) fecha = addDays(hoy(), 1);
  else {
    const nombres = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'];
    const i = nombres.findIndex((n) => new RegExp('\\b' + n + '\\b').test(t));
    if (i >= 0) { const dif = (i - hoy().getDay() + 7) % 7; fecha = addDays(hoy(), dif); }
  }
  return { rubro, comercio, monto, fecha };
}
const mapsUrl = (q) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q + ' cerca de ' + (state.perfil.barrio ? state.perfil.barrio + ', ' + (state.perfil.zona === 'PBA' ? 'Provincia de Buenos Aires' : 'CABA') : 'mí'));

/* ---------- UI comunes ---------- */
let toastT;
function toast(msg) {
  $('.toast')?.remove();
  const el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); el.textContent = msg;
  document.body.appendChild(el); clearTimeout(toastT); toastT = setTimeout(() => el.remove(), 2600);
}
function sheet(html, onMount) {
  closeSheet();
  const bg = document.createElement('div'); bg.className = 'sheet-bg';
  bg.innerHTML = '<div class="sheet" role="dialog" aria-modal="true">' + html + '</div>';
  bg.addEventListener('click', (e) => { if (e.target === bg) closeSheet(); });
  document.body.appendChild(bg);
  onMount && onMount(bg.firstElementChild);
  const f = bg.querySelector('input,select,button'); f && f.focus({ preventScroll: true });
}
function closeSheet() { $('.sheet-bg')?.remove(); }
const LOGO = '<svg role="img" aria-label="Logo de Conviene" width="36" height="36" viewBox="0 0 100 100" style="flex:none"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#42164B"/><stop offset=".5" stop-color="#A33757"/><stop offset="1" stop-color="#F39A6E"/></linearGradient></defs><rect width="100" height="100" rx="24" fill="url(#lg)"/><path d="M70 32A27 27 0 1 0 72 66" fill="none" stroke="#FFBB94" stroke-width="9" stroke-linecap="round"/><path d="M36 50l9 9 17-19" fill="none" stroke="#FBEFEA" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="76" cy="49" r="10" fill="#FFBB94"/><text x="76" y="53.2" font-family="sans-serif" font-weight="700" font-size="11.5" fill="#852E4E" text-anchor="middle">$</text></svg>';
const PIN = '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFBB94" stroke-width="2.2" stroke-linecap="round"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>';
const HELP = '<button class="icon-btn help" data-act="guia" aria-label="Guía de uso">?</button>';
const GEAR = '<a class="icon-btn" href="#ajustes" aria-label="Ajustes"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg></a>';
const BACK = (h) => '<a class="icon-btn" href="#' + h + '" aria-label="Volver"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg></a>';
function medioNombre(m) { return m ? m.apodo || m.entidad : ''; }
function promoCard(p, d) {
  const ms = misMediosPara(p);
  const con = ms.length ? 'Con ' + ms.map(medioNombre).join(' o ') : p.entidad + ' · ' + p.medio;
  return '<button class="card promo" data-act="promo" data-id="' + esc(p.id) + '" data-fecha="' + iso(d) + '">' +
    '<span class="badge"><b>' + esc(pctTexto(p)) + '</b><span>' + esc(tipoTexto(p)) + '</span></span>' +
    '<span class="grow col" style="gap:2px"><b style="font-size:15px">' + esc(p.comercio) + '</b>' +
    '<span class="small">' + esc(con) + '</span><span class="tiny mute">' + esc(topeTexto(p)) + (p.zona === 'PBA' ? ' · solo Provincia' : '') + '</span></span></button>';
}
function verPromo(id, fechaIso) {
  const p = promosData.promos.find((x) => x.id === id); if (!p) return;
  const ms = misMediosPara(p);
  sheet('<div class="col">' +
    '<div class="row between"><span class="tag" style="background:var(--card)">' + esc(rubroNombre(p.rubro)) + '</span><button class="icon-btn" data-close aria-label="Cerrar">×</button></div>' +
    '<h2 style="font-size:24px">' + esc(pctTexto(p)) + ' ' + esc(tipoTexto(p)) + ' en ' + esc(p.comercio) + '</h2>' +
    '<div class="card col" style="gap:6px"><div><span class="mute small">Medio: </span>' + esc(p.entidad) + ' · ' + esc(p.medio) + '</div>' +
    (ms.length ? '<div><span class="mute small">Tus medios: </span>' + esc(ms.map(medioNombre).join(', ')) + '</div>' : '') +
    '<div><span class="mute small">Días: </span>' + esc(p.dias.length === 7 ? 'Todos los días' : p.dias.map((x) => DIAS[x]).join(', ')) + '</div>' +
    '<div><span class="mute small">Condiciones: </span>' + esc(topeTexto(p)) + '</div>' +
    (p.hasta ? '<div><span class="mute small">Vigente hasta: </span>' + esc(fechaCorta(p.hasta)) + '</div>' : '') +
    (p.zona === 'PBA' ? '<div class="small">Válido en Provincia de Buenos Aires.</div>' : '') +
    (p.nota ? '<div class="small">' + esc(p.nota) + '</div>' : '') + '</div>' +
    '<a class="btn block" href="#consultar" data-act="calc-promo" data-rubro="' + esc(p.rubro) + '" data-com="' + esc(p.comercio) + '">Calcular mi ahorro</a>' +
    '<a class="btn ghost block" href="' + esc(mapsUrl(p.comercio.split(/,| o /)[0])) + '" target="_blank" rel="noopener">Ver en Google Maps</a>' +
    (p.fuente && /^https:\/\//.test(p.fuente) ? '<a class="tiny" href="' + esc(p.fuente) + '" target="_blank" rel="noopener">Ver la fuente</a>' : '') +
    '<p class="tiny mute" style="margin:0">Confirmá siempre en la app de tu banco o billetera antes de pagar.</p></div>');
}

/* ---------- Router ---------- */
const VIEWS = {};
let ui = { hoyTab: 'hoy', rubro: null, soloMios: true, dia: 0, consulta: null, pago: null, filtro: 'mes', desde: '', hasta: '', medioSel: 0 };
function go(h) { if (location.hash !== '#' + h) location.hash = h; else render(); }
function ruta() { const h = (location.hash || '#hoy').slice(1); return VIEWS[h] ? h : 'hoy'; }
function render() {
  const r = ruta();
  if (!state.alta && r !== 'ajustes') { bienvenida(); return; }
  $('#app').innerHTML = VIEWS[r]();
  $$('.nav a').forEach((a) => { if (a.dataset.r === r || (r === 'semana' && a.dataset.r === 'hoy') || (r === 'pagar' && a.dataset.r === 'ahorro')) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  AFTER[r] && AFTER[r]();
  window.scrollTo(0, 0);
  if (state.perfil.guia && !state.perfil.visto[r] && GUIAS[r]) { state.perfil.visto[r] = 1; save(); setTimeout(() => tour(r), 350); }
}
const AFTER = {};

/* ---------- Bienvenida ---------- */
function bienvenida() {
  const sel = new Set();
  $('#app').innerHTML = '<div class="col" style="gap:18px;padding-top:12px">' +
    '<div class="row">' + LOGO + '<h1 style="font-size:28px">Conviene</h1></div>' +
    '<div class="hero"><h2 style="font-size:26px;font-weight:600">Te decimos con qué pagar para ahorrar más</h2><p class="small" style="margin:8px 0 0">Tus datos quedan solo en este celular. Nunca te pedimos números de tarjeta ni claves.</p></div>' +
    '<label class="field"><span>Tu barrio o localidad (para buscar comercios cerca)</span><input type="text" id="w-barrio" placeholder="Ej.: Caballito" autocomplete="address-level2"></label>' +
    '<div class="col" style="gap:6px"><span class="small mute">¿Dónde comprás?</span><div class="seg" id="w-zona"><button type="button" aria-pressed="true" data-z="CABA">CABA</button><button type="button" aria-pressed="false" data-z="PBA">Provincia de Bs. As.</button></div></div>' +
    '<div class="col" style="gap:6px"><span class="small mute">¿Qué medios de pago usás? Tocá todos los que tengas</span><div class="chips" id="w-medios">' +
    ENTIDADES.filter((e) => e[0] !== 'Otro').map((e) => '<button type="button" class="chip" aria-pressed="false" data-e="' + esc(e[0]) + '">' + esc(e[0]) + '</button>').join('') + '</div>' +
    '<span class="tiny mute">Después les ponés apodo y tipo en Mis medios.</span></div>' +
    '<button class="btn block" id="w-ok">Empezar</button></div>';
  $('#w-zona').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; $$('#w-zona button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); });
  $('#w-medios').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(on)); on ? sel.add(b.dataset.e) : sel.delete(b.dataset.e); });
  $('#w-ok').addEventListener('click', () => {
    state.perfil.barrio = $('#w-barrio').value.trim();
    state.perfil.zona = $('#w-zona [aria-pressed=true]').dataset.z;
    for (const n of sel) {
      const e = ENTIDADES.find((x) => x[0] === n);
      state.medios.push({ id: uid(), entidad: n, tipo: e[1], red: '', modo: e[1] !== 'billetera' && e[1] !== 'efectivo', apodo: n, color: e[2], activo: true });
    }
    state.alta = true; save(); go('hoy'); render();
  });
}

/* ---------- Hoy / Semana ---------- */
VIEWS.hoy = () => {
  const d = hoy();
  const lista = promosDelDia(d, { rubro: ui.rubro, soloMios: ui.soloMios && state.medios.length > 0 });
  return '<div class="col" style="gap:14px">' +
    '<div class="row">' + LOGO + '<b style="font-size:20px" class="grow">Conviene</b>' + HELP + GEAR + '</div>' +
    '<div><div class="mute small">' + esc(DIAS[d.getDay()] + ' ' + d.getDate() + ' de ' + d.toLocaleDateString('es-AR', { month: 'long' })) + '</div>' +
    '<h1 style="font-size:28px;font-weight:300;margin-top:4px">¿Con qué te <b style="font-weight:700;color:var(--peach)">conviene</b> pagar hoy?</h1></div>' +
    '<form class="card row" id="ask" data-g="ask" style="padding:6px 6px 6px 14px"><label class="grow"><span class="sr">Preguntale a Conviene</span><input type="search" id="ask-t" placeholder="Ej.: tengo que ir al súper, gasto 60 mil" style="border:0;background:transparent;padding:0;min-height:44px" enterkeyhint="send"></label><button class="btn" aria-label="Preguntar" style="width:48px;padding:0">→</button></form>' +
    '<div class="row between"><div class="seg" data-g="tabs" style="width:190px"><button aria-pressed="true">Hoy</button><button data-act="semana" aria-pressed="false">Semana</button></div>' +
    '<span class="tiny mute">' + (promosData.actualizado ? 'Promos al ' + esc(fechaCorta(promosData.actualizado)) : 'Sin conexión') + '</span></div>' +
    '<div class="chips scroll" data-g="rubros"><button class="chip" data-rubro="" aria-pressed="' + (!ui.rubro) + '">Todas</button>' +
    RUBROS.filter((r) => r.id !== 'otros' && r.id !== 'comer').map((r) => '<button class="chip" data-rubro="' + r.id + '" aria-pressed="' + (ui.rubro === r.id) + '">' + r.n + '</button>').join('') + '</div>' +
    (state.medios.length ? '<div class="row between small"><span>Solo para mis medios</span><button class="switch" role="switch" data-act="solomios" aria-checked="' + ui.soloMios + '" aria-label="Solo para mis medios"></button></div>' : '') +
    '<div class="list" data-g="lista">' + (lista.length ? lista.map((p) => promoCard(p, d)).join('') : '<div class="card empty">' + (state.medios.length ? 'Hoy no encontramos promos para tus medios en este rubro. Probá en Semana o sumá medios.' : 'Cargá tus medios de pago para ver tus promos.') + '</div>') + '</div>' +
    '<p class="tiny mute" style="text-align:center;margin:4px 0 0">Verificá siempre en la app de tu banco o billetera antes de pagar.</p></div>';
};
AFTER.hoy = () => {
  $('#ask').addEventListener('submit', (e) => { e.preventDefault(); const t = $('#ask-t').value.trim(); if (!t) return; ui.consulta = { texto: t }; go('consultar'); });
};
VIEWS.semana = () => {
  const base = hoy();
  const dias = Array.from({ length: 7 }, (_, i) => addDays(base, i));
  const sel = dias[ui.dia] || base;
  const lista = promosDelDia(sel, { soloMios: ui.soloMios && state.medios.length > 0 });
  return '<div class="col" style="gap:14px">' +
    '<div class="row"><h1 class="grow" style="font-size:24px;font-weight:600">Semana</h1>' + HELP + '</div>' +
    '<div class="seg" data-g="tabs" style="width:190px"><button data-act="hoytab" aria-pressed="false">Hoy</button><button aria-pressed="true">Semana</button></div>' +
    '<div data-g="dias" style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px">' + dias.map((d, i) => {
      const n = promosDelDia(d, { soloMios: ui.soloMios && state.medios.length > 0 }).length; const on = i === ui.dia;
      return '<button data-act="dia" data-i="' + i + '" aria-pressed="' + on + '" aria-label="' + esc(DIAS[d.getDay()] + ' ' + d.getDate() + ', ' + n + ' promos') + '" style="height:76px;border-radius:16px;border:0;background:' + (on ? 'var(--peach)' : 'var(--card)') + ';color:' + (on ? 'var(--bg)' : 'var(--ink)') + ';display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;cursor:pointer;padding:0">' +
        '<span class="tiny">' + DIAS_C[d.getDay()] + '</span><b style="font-size:20px;line-height:1">' + d.getDate() + '</b><span style="font-size:13px;line-height:1;height:12px;color:' + (on ? 'var(--wine)' : 'var(--peach)') + '">' + '•'.repeat(Math.min(n, 3)) + '</span></button>';
    }).join('') + '</div>' +
    '<div class="row between"><h2 style="font-size:19px">' + esc(DIAS[sel.getDay()] + ' ' + sel.getDate()) + '</h2><span class="small mute">' + lista.length + (lista.length === 1 ? ' promo' : ' promos') + '</span></div>' +
    '<div class="list" data-g="lista">' + (lista.length ? lista.map((p) => promoCard(p, sel)).join('') : '<div class="card empty">No hay promos para tus medios este día.</div>') + '</div></div>';
};

/* ---------- Consultar (asistente) ---------- */
VIEWS.consultar = () => {
  const c = ui.consulta || {};
  return '<div class="col" style="gap:14px">' +
    '<div class="row"><h1 class="grow" style="font-size:24px;font-weight:600">Preguntale a Conviene</h1>' + HELP + '</div>' +
    '<div class="chips" data-g="contexto"><a class="chip" href="#ajustes">' + PIN + esc(state.perfil.barrio || 'Elegí tu barrio') + '</a><span class="chip" style="cursor:default">' + esc(DIAS[(c.fecha || hoy()).getDay()]) + ' ' + new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' }) + '</span></div>' +
    '<div class="chips" data-g="atajos">' + ['super', 'nafta', 'farmacia', 'cercania'].map((r) => '<button class="chip" data-act="atajo" data-r="' + r + '" aria-pressed="' + (c.rubro === r) + '">' + rubroNombre(r) + '</button>').join('') + '</div>' +
    '<form class="col" id="cform" data-g="pedido" style="gap:8px"><label class="field"><span>¿Qué necesitás?</span><input type="text" id="c-t" value="' + esc(c.texto || '') + '" placeholder="Ej.: tengo que ir al súper a comprar algunas cosas"></label>' +
    '<div class="row"><label class="field grow"><span>Monto aproximado (opcional)</span><input type="text" inputmode="decimal" id="c-m" value="' + (c.monto ? esc(Math.round(c.monto)) : '') + '" placeholder="Ej.: 60000"></label><button class="btn" style="align-self:flex-end">Ver</button></div></form>' +
    '<div id="res" class="col" data-g="res">' + (c.rubro ? resultado(c) : '<div class="card empty">Contame qué tenés que comprar o tocá un atajo.</div>') + '</div></div>';
};
function resultado(c) {
  if (!state.medios.length) return '<div class="card empty">Primero cargá tus medios en <a href="#medios">Mis medios</a>.</div>';
  const { ops, montoUsado, supuesto } = recomendar(c);
  const dia = DIAS[(c.fecha || hoy()).getDay()].toLowerCase();
  if (!ops.length) return '<div class="card empty">El ' + esc(dia) + ' no encontramos promos de ' + esc(rubroNombre(c.rubro).toLowerCase()) + (c.comercio ? ' en ' + esc(c.comercio) : '') + ' para tus medios. Mirá la <a href="#semana" data-act="semana">Semana</a> para ver qué día te conviene.</div>';
  const best = ops[0];
  const porComercio = new Map();
  for (const o of ops) if (!porComercio.has(o.p.comercio)) porComercio.set(o.p.comercio, o);
  const otros = [...porComercio.values()].filter((o) => o !== best && o.ahorro > 0).slice(0, 4);
  return '<div class="hero col" style="gap:10px"><div class="small" style="color:#FFE1D2">Te conviene ' + (c.rubro === 'super' || c.rubro === 'nafta' ? 'ir a' : 'comprar en') + '</div>' +
    '<div class="row between" style="align-items:flex-start"><h2 style="font-size:26px">' + esc(best.p.comercio) + '</h2><span style="background:rgba(26,24,54,.45);border-radius:14px;padding:8px 10px;text-align:center;flex:none"><b style="font-size:22px;display:block;line-height:1">' + esc(pctTexto(best.p)) + '</b><span class="tiny">' + esc(tipoTexto(best.p)) + '</span></span></div>' +
    '<div style="background:rgba(26,24,54,.45);border-radius:14px;padding:10px 12px;font-size:15px">Pagá con <b>' + esc(medioNombre(best.m)) + '</b> (' + esc(best.p.medio) + '). Ahorrás <b>' + plata(best.ahorro) + '</b>' + (supuesto ? ' en una compra de ' + plata(montoUsado) : '') + '.' + (best.nota ? '<br><span class="small">' + esc(best.nota) + '</span>' : '') + '<br><span class="small">' + esc(topeTexto(best.p)) + '</span></div>' +
    '<div class="row"><a class="btn grow" href="' + esc(mapsUrl(best.p.comercio.split(/,| o /)[0])) + '" target="_blank" rel="noopener">Ver cerca en Maps</a><button class="btn ghost grow" data-act="yapague" data-id="' + esc(best.p.id) + '" data-m="' + esc(best.m.id) + '" style="border-color:rgba(255,225,210,.6)">Ya pagué</button></div></div>' +
    (otros.length ? '<h3 style="font-size:16px;margin-top:4px">Otras opciones</h3><div class="list">' + otros.map((o) => '<div class="card row"><div class="grow"><b>' + esc(o.p.comercio) + '</b><div class="small mute">' + esc(medioNombre(o.m)) + ' · ' + esc(pctTexto(o.p)) + ' ' + esc(tipoTexto(o.p)) + '</div></div><b style="color:var(--peach)">' + plata(o.ahorro) + '</b><a class="icon-btn" href="' + esc(mapsUrl(o.p.comercio.split(/,| o /)[0])) + '" target="_blank" rel="noopener" aria-label="Ver ' + esc(o.p.comercio) + ' en Maps">↗</a></div>').join('') + '</div>' : '') +
    '<p class="tiny mute" style="margin:0">La distancia y cómo llegar las ves en Google Maps. Confirmá la promo en tu app antes de pagar.</p>';
}
AFTER.consultar = () => {
  const c = ui.consulta;
  if (c && c.texto && !c.rubro) {
    const r = interpretar(c.texto); Object.assign(c, { ...r, monto: c.monto || r.monto });
    if (!c.rubro) $('#res').innerHTML = '<div class="card empty">No entendí qué querés comprar. Probá con "súper", "nafta", "farmacia" o tocá un atajo.</div>';
    else $('#res').innerHTML = resultado(c);
    sincConsulta();
  }
  $('#cform').addEventListener('submit', (e) => {
    e.preventDefault();
    const t = $('#c-t').value.trim(), m = parseMonto($('#c-m').value);
    const r = t ? interpretar(t) : { rubro: (ui.consulta || {}).rubro, comercio: '', monto: 0, fecha: hoy() };
    ui.consulta = { texto: t, rubro: r.rubro, comercio: r.comercio, monto: m || r.monto, fecha: r.fecha };
    $('#c-m').value = ui.consulta.monto ? Math.round(ui.consulta.monto) : '';
    $('#res').innerHTML = r.rubro ? resultado(ui.consulta) : '<div class="card empty">No entendí qué querés comprar. Probá con "súper", "nafta", "farmacia" o tocá un atajo.</div>';
    sincConsulta();
  });
};
function sincConsulta() {
  const c = ui.consulta || {};
  $$('[data-act=atajo]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.r === c.rubro)));
  if ($('#c-m') && c.monto) $('#c-m').value = Math.round(c.monto);
}

/* ---------- Registrar pago ---------- */
VIEWS.pagar = () => {
  const p = ui.pago || (ui.pago = { modo: 'importe', monto: '', comercio: '', rubro: '', medioId: state.medios[0]?.id || '', fecha: iso(hoy()), promoId: '', ahorro: 0, auto: false });
  const rubros = [...RUBROS, ...state.rubrosCustom];
  return '<div class="col" style="gap:14px">' +
    '<div class="row">' + BACK('ahorro') + '<h1 class="grow" style="font-size:22px;font-weight:600">Registrar pago</h1>' + HELP + '</div>' +
    '<div class="seg" data-g="modo"><button data-act="pmodo" data-v="importe" aria-pressed="' + (p.modo === 'importe') + '">Escribir importe</button><button data-act="pmodo" data-v="ticket" aria-pressed="' + (p.modo === 'ticket') + '">Foto del ticket</button></div>' +
    (p.modo === 'ticket' ? '<label class="card row" data-g="ticket" style="border:1.5px dashed #5A4F8A;background:transparent;cursor:pointer"><span class="icon-btn" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFBB94" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg></span><span class="grow"><b>Sacá o elegí la foto del ticket</b><br><span class="tiny mute">Se lee en tu celular. Tomamos comercio, fecha y total. Nunca números de tarjeta.</span></span><input type="file" accept="image/*" capture="environment" id="p-foto" class="sr"></label><div id="ocr" class="small mute"></div>' : '') +
    '<label class="field" data-g="monto"><span>¿Cuánto pagaste?</span><input type="text" inputmode="decimal" id="p-monto" value="' + esc(p.monto) + '" placeholder="$ 0" style="font-size:28px;font-weight:700;min-height:56px"></label>' +
    '<div class="card col" data-g="datos" style="gap:10px"><label class="field"><span>Comercio</span><input type="text" id="p-com" list="p-coms" value="' + esc(p.comercio) + '" placeholder="Ej.: Coto"><datalist id="p-coms">' + CADENAS.map((c) => '<option value="' + esc(c) + '">').join('') + '</datalist></label>' +
    '<label class="field"><span>Medio de pago</span><select id="p-medio">' + (state.medios.length ? state.medios.map((m) => '<option value="' + esc(m.id) + '"' + (m.id === p.medioId ? ' selected' : '') + '>' + esc(medioNombre(m)) + '</option>').join('') : '<option value="">Cargá tus medios primero</option>') + '</select></label>' +
    '<label class="field"><span>Fecha</span><input type="date" id="p-fecha" value="' + esc(p.fecha) + '"></label></div>' +
    '<div class="col" data-g="rubro" style="gap:8px"><div class="row between"><b class="small">Rubro</b><span class="tiny" style="color:var(--peach)">' + (p.auto ? '✦ Detectado automáticamente · tocá para cambiar' : 'Elegí el rubro') + '</span></div>' +
    '<div class="chips">' + rubros.map((r) => '<button class="chip" data-act="prubro" data-v="' + esc(r.id) + '" aria-pressed="' + (p.rubro === r.id) + '">' + esc(r.n) + '</button>').join('') + '<button class="chip add" data-act="nuevorubro">+ Crear rubro</button></div></div>' +
    '<div id="p-ahorro" data-g="ahorro"></div>' +
    '<button class="btn block" data-act="guardarpago" data-g="guardar">Guardar en Mi ahorro</button></div>';
};
function pagoAhorroBox() {
  const p = ui.pago; const box = $('#p-ahorro'); if (!box) return;
  const m = state.medios.find((x) => x.id === p.medioId); const d = fromIso(p.fecha); const monto = parseMonto(p.monto);
  const cands = promosData.promos.filter((x) => (!p.rubro || x.rubro === p.rubro) && x.dias.includes(d.getDay()) && vigente(x, d) && m && medioCoincide(x, m) && (!p.comercio || norm(x.comercio).includes(norm(p.comercio)) || /adherid|cercan|feria/.test(norm(x.comercio))));
  if (!p.promoId || !cands.some((c) => c.id === p.promoId)) p.promoId = cands[0]?.id || '';
  const promo = cands.find((c) => c.id === p.promoId);
  p.ahorro = promo ? calcular(promo, monto, d).ahorro : 0;
  box.innerHTML = '<div class="hero col" style="gap:8px"><div class="small" style="color:#FFE1D2">Te ahorraste</div><div class="big">' + plata(p.ahorro) + '</div>' +
    (cands.length ? '<label class="field"><span style="color:#FFE1D2">Promo aplicada</span><select id="p-promo">' + cands.map((c) => '<option value="' + esc(c.id) + '"' + (c.id === p.promoId ? ' selected' : '') + '>' + esc(pctTexto(c) + ' ' + tipoTexto(c) + ' · ' + c.comercio) + '</option>').join('') + '<option value=""' + (!p.promoId ? ' selected' : '') + '>Sin promo</option></select></label>' : '<div class="small">No encontramos una promo para este pago. Si tuviste descuento, igual se suma el gasto.</div>') +
    (monto ? '<div class="small">Gasto real: ' + plata(monto - (promo && promo.tipo !== 'cuotas' ? p.ahorro : 0)) + (promo && promo.tipo === 'reintegro' ? ' · el reintegro llega a tu cuenta más adelante' : '') + '</div>' : '') + '</div>';
  $('#p-promo')?.addEventListener('change', (e) => { p.promoId = e.target.value; pagoAhorroBox(); });
}
function detectarRubro(com) {
  const c = norm(com); if (!c) return '';
  if (state.aprendizaje[c]) return state.aprendizaje[c];
  for (const [id, w] of Object.entries(RUBRO_PALABRAS)) if (w.some((x) => c.includes(norm(x)))) return id;
  return '';
}
AFTER.pagar = () => {
  const p = ui.pago;
  const sync = () => { p.monto = $('#p-monto').value; p.comercio = $('#p-com').value; p.medioId = $('#p-medio').value; p.fecha = $('#p-fecha').value || iso(hoy()); };
  $('#p-monto').addEventListener('input', () => { sync(); pagoAhorroBox(); });
  $('#p-com').addEventListener('change', () => {
    sync(); const r = detectarRubro(p.comercio);
    if (r) { p.rubro = r; p.auto = true; $$('[data-act=prubro]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === r))); $('[data-g=rubro] .tiny').textContent = '✦ Detectado automáticamente · tocá para cambiar'; }
    pagoAhorroBox();
  });
  $('#p-medio').addEventListener('change', () => { sync(); pagoAhorroBox(); });
  $('#p-fecha').addEventListener('change', () => { sync(); pagoAhorroBox(); });
  $('#p-foto')?.addEventListener('change', (e) => { const f = e.target.files && e.target.files[0]; if (f) leerTicket(f); });
  pagoAhorroBox();
};
function cargarScript(src) {
  return new Promise((ok, mal) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => mal(new Error('No se pudo cargar')); document.head.appendChild(s); });
}
async function leerTicket(file) {
  const out = $('#ocr'); if (!out) return;
  out.innerHTML = '<div class="prog"><i id="ocr-p"></i></div><div style="margin-top:6px">Leyendo el ticket… (la primera vez tarda un poco más)</div>';
  try {
    if (!window.Tesseract) await cargarScript('https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js');
    const { data } = await window.Tesseract.recognize(file, 'spa', { logger: (m) => { const b = $('#ocr-p'); if (b && m.progress) b.style.width = Math.round(m.progress * 100) + '%'; } });
    const r = analizarTicket(data.text || '');
    const p = ui.pago;
    if (r.total) { p.monto = String(Math.round(r.total)); $('#p-monto').value = p.monto; }
    if (r.comercio) { p.comercio = r.comercio; $('#p-com').value = r.comercio; $('#p-com').dispatchEvent(new Event('change')); }
    if (r.fecha) { p.fecha = r.fecha; $('#p-fecha').value = r.fecha; }
    out.textContent = r.total ? 'Listo. Revisá que los datos estén bien y corregí lo que haga falta.' : 'No pudimos leer el total. Escribilo a mano, por favor.';
    pagoAhorroBox();
  } catch (e) {
    out.textContent = 'No se pudo leer el ticket (¿sin conexión?). Cargá el importe a mano.';
  }
}
function analizarTicket(txt) {
  const lineas = txt.split(/\n+/).map((l) => l.trim()).filter(Boolean);
  const num = (s) => { const m = s.match(/(\d{1,3}(?:[.\s]\d{3})*(?:,\d{2})|\d+,\d{2}|\d{1,3}(?:\.\d{3})+|\d{3,})/g); return m ? m.map(parseMonto) : []; };
  let total = 0;
  for (const l of lineas) { const n = norm(l); if (/total/.test(n) && !/subtotal|sub total/.test(n)) { const v = num(l); if (v.length) total = Math.max(total, v[v.length - 1]); } }
  if (!total) { const todos = lineas.flatMap(num).filter((v) => v < 10000000); total = todos.length ? Math.max(...todos) : 0; }
  let comercio = '';
  const t = norm(txt);
  for (const k of CADENAS) if (t.includes(norm(k))) { comercio = k.replace(/^Dia$/, 'Día'); break; }
  let fecha = '';
  const f = txt.match(/(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})/);
  if (f) { let y = +f[3]; if (y < 100) y += 2000; const d = new Date(y, +f[2] - 1, +f[1]); if (!isNaN(d) && d <= addDays(hoy(), 1)) fecha = iso(d); }
  return { total, comercio, fecha };
}

/* ---------- Mi ahorro ---------- */
function rango() {
  const h = hoy();
  if (ui.filtro === 'mes') return [new Date(h.getFullYear(), h.getMonth(), 1), h];
  if (ui.filtro === 'pasado') return [new Date(h.getFullYear(), h.getMonth() - 1, 1), new Date(h.getFullYear(), h.getMonth(), 0)];
  if (ui.filtro === '3m') return [new Date(h.getFullYear(), h.getMonth() - 2, 1), h];
  if (ui.filtro === 'rango' && ui.desde && ui.hasta) return [fromIso(ui.desde), fromIso(ui.hasta)];
  return [new Date(2000, 0, 1), h];
}
function pagosEn(a, b) { const A = iso(a), B = iso(b); return state.pagos.filter((p) => p.fecha >= A && p.fecha <= B); }
VIEWS.ahorro = () => {
  const [a, b] = rango();
  const ps = pagosEn(a, b);
  const gasto = ps.reduce((s, p) => s + (Number(p.monto) || 0), 0), aho = ps.reduce((s, p) => s + (Number(p.ahorro) || 0), 0);
  const dur = Math.round((b - a) / 864e5) + 1;
  const prev = ui.filtro === 'todo' ? [] : pagosEn(addDays(a, -dur), addDays(a, -1));
  const ahoPrev = prev.reduce((s, p) => s + (Number(p.ahorro) || 0), 0);
  const porR = new Map();
  for (const p of ps) { const x = porR.get(p.rubro) || { g: 0, a: 0 }; x.g += +p.monto || 0; x.a += +p.ahorro || 0; porR.set(p.rubro, x); }
  const filas = [...porR.entries()].sort((x, y) => y[1].g - x[1].g);
  const colores = ['#FFBB94', '#F39590', '#DC586D', '#A33757', '#852E4E', '#E0B4B2'];
  const pend = state.pagos.filter((p) => p.reintegro && !p.cobrado && p.ahorro > 0);
  const etiqueta = { mes: 'Este mes', pasado: 'Mes pasado', '3m': '3 meses', todo: 'Todo', rango: 'Fechas' };
  return '<div class="col" style="gap:14px">' +
    '<div class="row"><h1 class="grow" style="font-size:24px;font-weight:600">Mi ahorro</h1>' + HELP + '</div>' +
    '<div class="col" data-g="filtro" style="gap:8px"><div class="chips">' + Object.entries(etiqueta).map(([k, v]) => '<button class="chip" data-act="filtro" data-v="' + k + '" aria-pressed="' + (ui.filtro === k) + '">' + v + '</button>').join('') + '</div>' +
    (ui.filtro === 'rango' ? '<div class="row"><label class="field grow"><span>Desde</span><input type="date" id="f-d" value="' + esc(ui.desde) + '"></label><label class="field grow"><span>Hasta</span><input type="date" id="f-h" value="' + esc(ui.hasta) + '"></label></div>' : '') +
    '<span class="tiny mute">Del ' + esc(a.toLocaleDateString('es-AR')) + ' al ' + esc(b.toLocaleDateString('es-AR')) + '</span></div>' +
    '<div class="hero col" data-g="resumen" style="gap:12px;background:linear-gradient(150deg,#42164B 0%,#852E4E 50%,#DC586D 85%,#F39A6E 100%)"><div><div class="small" style="color:#FFE1D2">Ahorraste</div><div class="big">' + plata(aho) + '</div>' +
    (ui.filtro !== 'todo' && (ahoPrev || aho) ? '<div class="small" style="color:#FFE1D2">' + (aho >= ahoPrev ? plata(aho - ahoPrev) + ' más' : plata(ahoPrev - aho) + ' menos') + ' que el período anterior</div>' : '') + '</div>' +
    '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px"><div style="background:rgba(26,24,54,.4);border-radius:14px;padding:10px 12px"><div class="tiny" style="color:#FFE1D2">Gastaste</div><b style="font-size:18px">' + plata(gasto) + '</b></div><div style="background:rgba(26,24,54,.4);border-radius:14px;padding:10px 12px"><div class="tiny" style="color:#FFE1D2">Ahorro sobre gasto</div><b style="font-size:18px">' + (gasto ? (aho / gasto * 100).toLocaleString('es-AR', { maximumFractionDigits: 1 }) : '0') + '%</b></div></div></div>' +
    '<a class="btn block" href="#pagar" data-act="nuevopago">+ Registrar un pago</a>' +
    '<div class="col" data-g="rubros" style="gap:12px"><h2 style="font-size:17px">Por rubro</h2>' + (filas.length ? filas.map(([r, x], i) => '<div class="col" style="gap:6px"><div class="row between small"><b>' + esc(rubroNombre(r)) + '</b><span>' + plata(x.g) + ' <span style="color:var(--peach)">· ahorro ' + plata(x.a) + '</span></span></div><div class="bar"><i style="width:' + (gasto ? (x.g / gasto * 100).toFixed(1) : 0) + '%;background:' + colores[i % colores.length] + '"></i></div></div>').join('') : '<div class="card empty">Todavía no registraste pagos en este período.</div>') + '</div>' +
    '<div class="col" data-g="reintegros" style="gap:8px"><h2 style="font-size:17px">Reintegros por cobrar</h2>' + (pend.length ? pend.map((p) => '<div class="card row"><div class="grow"><b>' + plata(p.ahorro) + '</b><div class="small mute">' + esc(p.comercio || rubroNombre(p.rubro)) + ' · ' + esc(fechaCorta(p.fecha)) + '</div></div><button class="btn sm ghost" data-act="cobrado" data-id="' + esc(p.id) + '">Me llegó</button></div>').join('') : '<div class="small mute">No tenés reintegros pendientes.</div>') + '</div>' +
    (ps.length ? '<details><summary>Ver pagos (' + ps.length + ')</summary><div class="list" style="margin-top:10px">' + ps.slice().sort((x, y) => y.fecha.localeCompare(x.fecha)).map((p) => '<div class="card row"><div class="grow"><b>' + esc(p.comercio || rubroNombre(p.rubro)) + '</b><div class="tiny mute">' + esc(fechaCorta(p.fecha)) + ' · ' + esc(rubroNombre(p.rubro)) + ' · ' + esc(medioNombre(state.medios.find((m) => m.id === p.medioId)) || '—') + '</div></div><div style="text-align:right"><b>' + plata(p.monto) + '</b><div class="tiny" style="color:var(--peach)">-' + plata(p.ahorro) + '</div></div><button class="icon-btn" data-act="borrarpago" data-id="' + esc(p.id) + '" aria-label="Borrar pago">×</button></div>').join('') + '</div></details>' : '') +
    '<button class="btn line block" data-act="excel" data-g="excel">Exportar a Excel</button></div>';
};
AFTER.ahorro = () => {
  const upd = () => { ui.desde = $('#f-d').value; ui.hasta = $('#f-h').value; if (ui.desde && ui.hasta) render(); };
  $('#f-d')?.addEventListener('change', upd); $('#f-h')?.addEventListener('change', upd);
};
async function exportarExcel() {
  try {
    toast('Preparando el Excel…');
    if (!window.XLSX) await cargarScript('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js');
    const [a, b] = rango(); const ps = pagosEn(a, b);
    const porR = new Map();
    for (const p of ps) { const x = porR.get(p.rubro) || { g: 0, a: 0 }; x.g += +p.monto || 0; x.a += +p.ahorro || 0; porR.set(p.rubro, x); }
    const res = [['Rubro', 'Gastado', 'Ahorrado', '% ahorro']].concat([...porR.entries()].map(([r, x]) => [rubroNombre(r), Math.round(x.g), Math.round(x.a), x.g ? +(x.a / x.g * 100).toFixed(1) : 0]));
    const tg = ps.reduce((s, p) => s + (+p.monto || 0), 0), ta = ps.reduce((s, p) => s + (+p.ahorro || 0), 0);
    res.push(['Total', Math.round(tg), Math.round(ta), tg ? +(ta / tg * 100).toFixed(1) : 0]);
    const det = [['Fecha', 'Comercio', 'Rubro', 'Medio', 'Importe', 'Ahorro', 'Promo', 'Reintegro']].concat(ps.map((p) => {
      const pr = promosData.promos.find((x) => x.id === p.promoId);
      return [p.fecha, p.comercio || '', rubroNombre(p.rubro), medioNombre(state.medios.find((m) => m.id === p.medioId)) || '', Math.round(+p.monto || 0), Math.round(+p.ahorro || 0), pr ? pctTexto(pr) + ' ' + tipoTexto(pr) + ' ' + pr.entidad : '', p.reintegro ? (p.cobrado ? 'Cobrado' : 'Pendiente') : ''];
    }));
    const wb = XLSX.utils.book_new();
    const s1 = XLSX.utils.aoa_to_sheet(res); s1['!cols'] = [{ wch: 16 }, { wch: 12 }, { wch: 12 }, { wch: 9 }];
    const s2 = XLSX.utils.aoa_to_sheet(det); s2['!cols'] = [{ wch: 11 }, { wch: 18 }, { wch: 14 }, { wch: 20 }, { wch: 11 }, { wch: 10 }, { wch: 26 }, { wch: 10 }];
    XLSX.utils.book_append_sheet(wb, s1, 'Resumen por rubro'); XLSX.utils.book_append_sheet(wb, s2, 'Detalle de pagos');
    XLSX.writeFile(wb, 'Conviene ' + iso(a) + ' a ' + iso(b) + '.xlsx');
  } catch (e) { toast('No se pudo generar el Excel. Revisá tu conexión.'); }
}

/* ---------- Mis medios ---------- */
VIEWS.medios = () => {
  const ms = state.medios; const s = Math.min(ui.medioSel, Math.max(0, ms.length - 1)); ui.medioSel = s; const m = ms[s];
  const tinta = (c) => { const n = parseInt(c.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? '#1A1836' : '#FFFFFF'; };
  return '<div class="col" style="gap:14px">' +
    '<div class="row"><h1 class="grow" style="font-size:24px;font-weight:600">Mis medios</h1>' + HELP + '<button class="btn sm" data-act="agregar" data-g="agregar">+ Agregar</button></div>' +
    (ms.length ? '<div class="wallet" data-g="wallet">' + ms.map((x, i) => '<button class="ccard" data-act="selmedio" data-i="' + i + '" aria-pressed="' + (i === s) + '" style="background:linear-gradient(135deg,' + esc(x.color) + ',' + esc(x.color) + 'cc);color:' + tinta(x.color) + ';opacity:' + (x.activo ? 1 : .55) + '">' +
      '<span class="row between" style="width:100%"><span class="small" style="font-weight:600">' + esc(x.entidad) + '</span><span class="tag" style="background:rgba(0,0,0,.22)">' + (x.activo ? 'Activa' : 'Pausada') + '</span></span>' +
      (x.tipo === 'efectivo' ? '<span style="font-size:30px;font-weight:700">$</span>' : '<span class="chipgold" aria-hidden="true"></span>') +
      '<span class="row between" style="width:100%;align-items:flex-end"><span><b style="font-size:19px;display:block;line-height:1.1">' + esc(x.apodo || x.entidad) + '</b><span class="tiny" style="opacity:.85">' + esc(TIPOS[x.tipo] || '') + (x.modo ? ' · MODO' : '') + '</span></span><b style="font-size:18px;font-style:italic">' + esc(x.red ? x.red.toUpperCase() : '') + '</b></span></button>').join('') + '</div>' +
      '<div class="dots" aria-hidden="true">' + ms.map((_, i) => '<i class="' + (i === s ? 'on' : '') + '"></i>').join('') + '</div>' +
      '<div class="card col" data-g="ficha" style="gap:12px"><div class="small mute">' + esc(m.entidad + ' · ' + (TIPOS[m.tipo] || '')) + '</div>' +
      '<label class="field" data-g="apodo"><span style="color:var(--peach)">Apodo</span><input type="text" id="m-apodo" value="' + esc(m.apodo) + '" maxlength="40"></label>' +
      '<div class="chips"><span class="tiny mute" style="align-self:center">Ideas:</span>' + ['Para el súper', 'Tarjeta principal', 'Gastos fijos'].map((t) => '<button class="chip" data-act="idea" data-v="' + esc(t) + '">' + esc(t) + '</button>').join('') + '</div>' +
      '<div class="row between" data-g="activo" style="border-top:1px solid var(--line2);padding-top:10px"><span>Usar en recomendaciones</span><button class="switch" role="switch" data-act="activo" aria-checked="' + m.activo + '" aria-label="Usar en recomendaciones"></button></div>' +
      '<div class="row"><button class="btn sm ghost grow" data-act="editar">Editar datos</button><button class="btn sm ghost grow" data-act="borrarmedio" style="color:var(--coral)">Quitar</button></div></div>'
      : '<div class="card empty">Todavía no cargaste medios. Tocá <b>+ Agregar</b>.</div>') +
    '<p class="tiny mute" style="text-align:center;margin:0">Solo guardamos el nombre, en este celular. Nunca números, CVV ni claves.</p></div>';
};
AFTER.medios = () => {
  const inp = $('#m-apodo');
  inp && inp.addEventListener('change', () => { const m = state.medios[ui.medioSel]; m.apodo = inp.value.trim() || m.entidad; save(); render(); toast('Apodo guardado'); });
  const sel = $('.ccard[aria-pressed=true]'); sel && sel.scrollIntoView({ inline: 'center', block: 'nearest' });
};
function formMedio(m) {
  const nuevo = !m; m = m || { entidad: 'Banco Galicia', tipo: 'credito', red: 'Visa', modo: true, apodo: '', color: '#F6A04D', activo: true };
  sheet('<form class="col" id="fm"><div class="row between"><h2 style="font-size:22px">' + (nuevo ? 'Agregar medio' : 'Editar medio') + '</h2><button type="button" class="icon-btn" data-close aria-label="Cerrar">×</button></div>' +
    '<label class="field"><span>Banco o billetera</span><select id="fm-e">' + ENTIDADES.map((e) => '<option' + (e[0] === m.entidad ? ' selected' : '') + '>' + esc(e[0]) + '</option>').join('') + '</select></label>' +
    '<label class="field"><span>Tipo</span><select id="fm-t">' + Object.entries(TIPOS).map(([k, v]) => '<option value="' + k + '"' + (k === m.tipo ? ' selected' : '') + '>' + v + '</option>').join('') + '</select></label>' +
    '<label class="field"><span>Red de la tarjeta (opcional)</span><select id="fm-r">' + ['', 'Visa', 'Mastercard', 'Cabal', 'Amex', 'Otra'].map((r) => '<option value="' + r + '"' + (r === m.red ? ' selected' : '') + '>' + (r || 'No sé / no aplica') + '</option>').join('') + '</select></label>' +
    '<label class="row between"><span>La uso con MODO</span><input type="checkbox" id="fm-m"' + (m.modo ? ' checked' : '') + ' style="width:24px;height:24px"></label>' +
    '<label class="field"><span>Apodo</span><input type="text" id="fm-a" value="' + esc(m.apodo) + '" placeholder="Ej.: Visa Vicky, Tarjeta para el súper" maxlength="40"></label>' +
    '<label class="field"><span>Color de la tarjeta</span><input type="color" id="fm-c" value="' + esc(m.color) + '" style="width:100%;height:46px;border-radius:12px;border:1px solid var(--line);background:#14122A"></label>' +
    '<p class="tiny mute" style="margin:0">No cargues números de tarjeta: no hacen falta.</p>' +
    '<button class="btn block">Guardar</button></form>', (el) => {
    $('#fm-e', el).addEventListener('change', (e) => { const x = ENTIDADES.find((y) => y[0] === e.target.value); if (x) { $('#fm-t', el).value = x[1]; $('#fm-c', el).value = x[2]; $('#fm-m', el).checked = x[1] === 'credito' || x[1] === 'debito'; } });
    $('#fm', el).addEventListener('submit', (e) => {
      e.preventDefault();
      const d = { entidad: $('#fm-e', el).value, tipo: $('#fm-t', el).value, red: $('#fm-r', el).value, modo: $('#fm-m', el).checked, apodo: $('#fm-a', el).value.trim() || $('#fm-e', el).value, color: $('#fm-c', el).value };
      if (nuevo) { state.medios.push({ id: uid(), activo: true, ...d }); ui.medioSel = state.medios.length - 1; } else Object.assign(m, d);
      save(); closeSheet(); render(); toast(nuevo ? 'Medio agregado' : 'Cambios guardados');
    });
  });
}

/* ---------- Ajustes ---------- */
VIEWS.ajustes = () => '<div class="col" style="gap:14px">' +
  '<div class="row">' + BACK('hoy') + '<h1 class="grow" style="font-size:24px;font-weight:600">Ajustes</h1>' + HELP + '</div>' +
  '<div class="card col" data-g="zona"><label class="field"><span>Tu barrio o localidad</span><input type="text" id="a-b" value="' + esc(state.perfil.barrio) + '" placeholder="Ej.: Caballito"></label>' +
  '<div class="seg" id="a-z"><button type="button" data-z="CABA" aria-pressed="' + (state.perfil.zona === 'CABA') + '">CABA</button><button type="button" data-z="PBA" aria-pressed="' + (state.perfil.zona === 'PBA') + '">Provincia de Bs. As.</button></div>' +
  '<span class="tiny mute">Algunas promos (como Cuenta DNI) valen solo en Provincia.</span></div>' +
  '<div class="card col" data-g="inflacion"><label class="field"><span>Inflación mensual estimada (%) para comparar cuotas sin interés</span><input type="number" step="0.1" min="0" max="50" id="a-i" value="' + esc(state.perfil.inflacion) + '"></label></div>' +
  '<div class="card col" data-g="guia" style="gap:10px"><div class="row between"><span>Mostrar la guía la primera vez</span><button class="switch" role="switch" data-act="guiaon" aria-checked="' + state.perfil.guia + '" aria-label="Mostrar la guía"></button></div><button class="btn sm ghost" data-act="guiareset">Volver a ver todas las guías</button></div>' +
  '<div class="card col" data-g="respaldo" style="gap:10px"><b>Respaldo</b><span class="small mute">Tus datos viven solo en este celular. Bajá una copia para pasarlos a otro.</span><div class="row"><button class="btn sm grow" data-act="backup">Descargar copia</button><label class="btn sm ghost grow" style="cursor:pointer">Cargar copia<input type="file" accept="application/json,.json" id="a-f" class="sr"></label></div></div>' +
  '<button class="btn ghost block" data-act="borrartodo" style="color:var(--coral)">Borrar todos mis datos</button>' +
  '<p class="tiny mute" style="margin:0">Conviene no pide ni guarda números de tarjeta, claves ni datos bancarios. Las promos son públicas y se actualizan todos los días; confirmalas en tu banco antes de pagar.</p></div>';
AFTER.ajustes = () => {
  $('#a-b').addEventListener('change', (e) => { state.perfil.barrio = e.target.value.trim(); save(); toast('Barrio guardado'); });
  $('#a-z').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; state.perfil.zona = b.dataset.z; save(); render(); });
  $('#a-i').addEventListener('change', (e) => { const v = parseFloat(e.target.value); if (isFinite(v) && v >= 0) { state.perfil.inflacion = v; save(); toast('Guardado'); } });
  $('#a-f').addEventListener('change', async (e) => {
    const f = e.target.files && e.target.files[0]; if (!f) return;
    try { const j = JSON.parse(await f.text()); if (!j || !Array.isArray(j.medios) || !Array.isArray(j.pagos)) throw 0; state = { ...structuredClone(BASE), ...j, perfil: { ...BASE.perfil, ...(j.perfil || {}) }, alta: true }; save(); toast('Copia cargada'); render(); }
    catch (err) { toast('Ese archivo no es una copia de Conviene'); }
  });
};

/* ---------- Guía de uso ---------- */
const GUIAS = {
  hoy: [['#ask', 'Preguntale a Conviene', 'Escribí qué tenés que comprar y cuánto, y te decimos dónde y con qué pagar.', 'b'], ['[data-g=tabs]', 'Hoy o Semana', 'En Semana ves qué día conviene comprar cada cosa.', 'b'], ['[data-g=rubros]', 'Filtrá por rubro', 'Tocá un rubro para ver solo esas promos.', 'b'], ['[data-g=lista]', 'Promos de hoy', 'Las promos vigentes hoy para tus medios. Tocá una para ver condiciones y fuente.', 't'], ['.nav', 'Menú', 'Hoy, Consultar, Mis medios y Mi ahorro, siempre a mano.', 'b']],
  semana: [['[data-g=dias]', 'Elegí el día', 'Los puntitos muestran cuántas promos hay para tus medios.', 'b'], ['[data-g=lista]', 'Promos de ese día', 'Tocá una para ver condiciones.', 't']],
  consultar: [['[data-g=contexto]', 'Tu zona y el momento', 'Usamos tu barrio y el día, porque las promos cambian según el día.', 'b'], ['[data-g=atajos]', 'Atajos rápidos', 'Tocá un rubro y te respondemos al instante.', 'b'], ['[data-g=pedido]', 'Escribí tu pedido', 'Con tus palabras, por ejemplo: «tengo que cargar nafta». El monto es opcional.', 'b'], ['[data-g=res]', 'La mejor opción', 'Dónde ir, con qué pagar y cuánto ahorrás. Abrí Google Maps para ver el más cercano.', 't']],
  pagar: [['[data-g=modo]', 'Dos formas de cargar', 'Escribí el importe o sacale foto al ticket.', 'b'], ['[data-g=monto]', 'Importe', 'Cuánto pagaste en total.', 'b'], ['[data-g=datos]', 'Datos de la compra', 'Comercio, medio y fecha. Corregí lo que haga falta.', 'b'], ['[data-g=rubro]', 'Rubro', 'Se detecta solo. Si lo cambiás, la app aprende para la próxima.', 't'], ['[data-g=ahorro]', 'Tu ahorro', 'Calculamos el ahorro según la promo y el tope que te queda.', 't'], ['[data-g=guardar]', 'Guardar', 'Suma el pago a Mi ahorro.', 't']],
  ahorro: [['[data-g=filtro]', 'Filtrá por fecha', 'Elegí un período rápido o un rango exacto.', 'b'], ['[data-g=resumen]', 'Resumen', 'Cuánto ahorraste y gastaste, y la comparación con el período anterior.', 'b'], ['[data-g=rubros]', 'Por rubro', 'En qué gastás más y cuánto ahorrás en cada rubro.', 't'], ['[data-g=reintegros]', 'Reintegros por cobrar', 'Marcá «Me llegó» cuando el banco te devuelva la plata.', 't'], ['[data-g=excel]', 'Exportar a Excel', 'Bajá el resumen y el detalle del período elegido.', 't']],
  medios: [['[data-g=agregar]', 'Agregar un medio', 'Sumá tarjetas, billeteras o efectivo. Solo el nombre.', 'b'], ['[data-g=wallet]', 'Tu billetera', 'Deslizá para ver tus medios y tocá uno para editarlo.', 'b'], ['[data-g=apodo]', 'Apodo', 'Ponele el nombre que quieras. Así aparece en las recomendaciones.', 't'], ['[data-g=activo]', 'Usar en recomendaciones', 'Apagalo para pausar un medio sin borrarlo.', 't']],
  ajustes: [['[data-g=zona]', 'Tu zona', 'Tu barrio se usa para buscar en Google Maps. La zona filtra promos de Provincia.', 'b'], ['[data-g=inflacion]', 'Inflación', 'Sirve para saber cuánto ganás pagando en cuotas sin interés.', 'b'], ['[data-g=respaldo]', 'Respaldo', 'Bajá una copia de tus datos para no perderlos si cambiás de celular.', 't']]
};
function tour(r) {
  const pasos = (GUIAS[r] || []).filter((s) => $(s[0]));
  if (!pasos.length) return;
  let i = 0;
  const el = document.createElement('div'); el.className = 'tour'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Guía de uso');
  document.body.appendChild(el);
  const fin = () => { $$('.tour-on').forEach((x) => x.classList.remove('tour-on')); el.remove(); document.removeEventListener('keydown', key); };
  const key = (e) => { if (e.key === 'Escape') fin(); };
  document.addEventListener('keydown', key);
  const paso = () => {
    $$('.tour-on').forEach((x) => x.classList.remove('tour-on'));
    const [sel, t, x, pos] = pasos[i]; const target = $(sel);
    target.classList.add('tour-on');
    target.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    el.style.top = pos === 't' ? 'calc(env(safe-area-inset-top) + 12px)' : 'auto';
    el.style.bottom = pos === 't' ? 'auto' : 'calc(env(safe-area-inset-bottom) + 88px)';
    el.innerHTML = '<div class="row between"><span class="tiny" style="color:#A33757;font-weight:600">Guía · paso ' + (i + 1) + ' de ' + pasos.length + '</span><button class="icon-btn" style="background:transparent;color:var(--bg)" aria-label="Cerrar guía" data-t="x">×</button></div><div class="t">' + esc(t) + '</div><p>' + esc(x) + '</p><div class="row" style="margin-top:10px"><button class="btn ghost grow" data-t="p">Anterior</button><button class="btn dark grow" data-t="n">' + (i === pasos.length - 1 ? 'Listo' : 'Siguiente') + '</button></div>';
  };
  el.addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (!b) return; const a = b.dataset.t; if (a === 'x') return fin(); if (a === 'p') i = Math.max(0, i - 1); if (a === 'n') { if (i === pasos.length - 1) return fin(); i++; } paso(); });
  paso();
}

/* ---------- Acciones ---------- */
document.addEventListener('click', (e) => {
  const c = e.target.closest('[data-close]'); if (c) { closeSheet(); return; }
  const b = e.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act;
  const S = {
    guia: () => { $('.tour')?.remove(); tour(ruta()); },
    semana: () => { e.preventDefault(); ui.dia = 0; go('semana'); },
    hoytab: () => go('hoy'),
    dia: () => { ui.dia = +b.dataset.i; render(); },
    solomios: () => { ui.soloMios = !ui.soloMios; render(); },
    promo: () => verPromo(b.dataset.id, b.dataset.fecha),
    'calc-promo': () => { closeSheet(); ui.consulta = { texto: '', rubro: b.dataset.rubro, comercio: b.dataset.com.split(/,| o /)[0], monto: 0, fecha: hoy() }; },
    atajo: () => { ui.consulta = { texto: '', rubro: b.dataset.r, comercio: '', monto: parseMonto($('#c-m')?.value), fecha: hoy() }; render(); },
    yapague: () => {
      const c2 = ui.consulta || {};
      ui.pago = { modo: 'importe', monto: c2.monto ? String(Math.round(c2.monto)) : '', comercio: (promosData.promos.find((x) => x.id === b.dataset.id)?.comercio || '').split(/,| o /)[0], rubro: c2.rubro || '', medioId: b.dataset.m, fecha: iso(hoy()), promoId: b.dataset.id, auto: !!c2.rubro };
      go('pagar');
    },
    pmodo: () => { ui.pago.modo = b.dataset.v; render(); },
    prubro: () => {
      const p = ui.pago; p.rubro = b.dataset.v; p.auto = false;
      $$('[data-act=prubro]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      $('[data-g=rubro] .tiny').textContent = 'Elegiste el rubro'; pagoAhorroBox();
    },
    nuevorubro: () => sheet('<form class="col" id="nr"><h2 style="font-size:22px">Crear rubro</h2><label class="field"><span>Nombre</span><input type="text" id="nr-n" maxlength="24" placeholder="Ej.: Mascotas"></label><button class="btn block">Crear</button></form>', (el) => {
      $('#nr', el).addEventListener('submit', (ev) => { ev.preventDefault(); const n = $('#nr-n', el).value.trim(); if (!n) return; const id = 'c-' + uid(); state.rubrosCustom.push({ id, n }); ui.pago.rubro = id; ui.pago.auto = false; save(); closeSheet(); render(); });
    }),
    guardarpago: () => {
      const p = ui.pago; const monto = parseMonto($('#p-monto').value);
      if (!monto) { toast('Escribí el importe'); $('#p-monto').focus(); return; }
      if (!p.rubro) { toast('Elegí un rubro'); return; }
      p.comercio = $('#p-com').value.trim();
      const det = detectarRubro(p.comercio);
      if (p.comercio && p.rubro !== det) state.aprendizaje[norm(p.comercio)] = p.rubro;
      const promo = promosData.promos.find((x) => x.id === p.promoId);
      state.pagos.push({ id: uid(), fecha: $('#p-fecha').value || iso(hoy()), comercio: p.comercio, rubro: p.rubro, monto, ahorro: Math.round(p.ahorro || 0), medioId: $('#p-medio').value, promoId: p.promoId || '', reintegro: !!(promo && promo.tipo === 'reintegro'), cobrado: false });
      save(); ui.pago = null; toast('Pago guardado'); go('ahorro');
    },
    nuevopago: () => { ui.pago = null; },
    filtro: () => { ui.filtro = b.dataset.v; render(); },
    cobrado: () => { const p = state.pagos.find((x) => x.id === b.dataset.id); if (p) { p.cobrado = true; save(); render(); toast('¡Bien! Reintegro cobrado'); } },
    borrarpago: () => sheet('<div class="col"><h2 style="font-size:20px">¿Borrar este pago?</h2><p class="mute" style="margin:0">No se puede deshacer.</p><div class="row"><button class="btn ghost grow" data-close>Cancelar</button><button class="btn grow" id="ok-b">Borrar</button></div></div>', (el) => { $('#ok-b', el).addEventListener('click', () => { state.pagos = state.pagos.filter((x) => x.id !== b.dataset.id); save(); closeSheet(); render(); }); }),
    excel: () => exportarExcel(),
    agregar: () => formMedio(null),
    editar: () => formMedio(state.medios[ui.medioSel]),
    selmedio: () => { ui.medioSel = +b.dataset.i; render(); },
    idea: () => { const m = state.medios[ui.medioSel]; m.apodo = b.dataset.v; save(); render(); toast('Apodo guardado'); },
    activo: () => { const m = state.medios[ui.medioSel]; m.activo = !m.activo; save(); render(); },
    borrarmedio: () => sheet('<div class="col"><h2 style="font-size:20px">¿Quitar este medio?</h2><p class="mute" style="margin:0">Tus pagos anteriores se mantienen.</p><div class="row"><button class="btn ghost grow" data-close>Cancelar</button><button class="btn grow" id="ok-q">Quitar</button></div></div>', (el) => { $('#ok-q', el).addEventListener('click', () => { state.medios.splice(ui.medioSel, 1); ui.medioSel = 0; save(); closeSheet(); render(); }); }),
    guiaon: () => { state.perfil.guia = !state.perfil.guia; save(); render(); },
    guiareset: () => { state.perfil.visto = {}; state.perfil.guia = true; save(); toast('Las guías se van a mostrar otra vez'); },
    backup: () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob); const l = document.createElement('a'); l.href = url; l.download = 'Conviene copia ' + iso(hoy()) + '.json'; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    },
    borrartodo: () => sheet('<div class="col"><h2 style="font-size:20px">¿Borrar todos tus datos?</h2><p class="mute" style="margin:0">Se borran tus medios, pagos y ajustes de este celular. No se puede deshacer.</p><div class="row"><button class="btn ghost grow" data-close>Cancelar</button><button class="btn grow" id="ok-t">Borrar todo</button></div></div>', (el) => { $('#ok-t', el).addEventListener('click', () => { state = structuredClone(BASE); save(); closeSheet(); go('hoy'); render(); }); })
  };
  S[a] && S[a]();
});

/* ---------- Inicio ---------- */
window.addEventListener('hashchange', render);
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
cargarPromos().then(render);
render();
})();
