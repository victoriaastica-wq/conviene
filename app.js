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
  super: ['super', 'supermercado', 'supermercados', 'mercaderia', 'compras', 'compra del mes', 'changuito', 'mayorista', 'leche', 'yogur', 'yogurt', 'queso', 'manteca', 'fideos', 'arroz', 'aceite', 'yerba', 'azucar', 'harina', 'galletitas', 'gaseosa', 'gaseosas', 'coca', 'agua mineral', 'cerveza', 'vino', 'lavandina', 'detergente', 'jabon', 'shampoo', 'papel higienico', 'rollo de cocina', 'panales', 'limpieza', 'conservas', 'congelados', 'golosinas', 'snacks', 'cafe molido', 'dulce de leche', 'mermelada', 'coto', 'carrefour', 'jumbo', 'disco', 'vea', 'chango', 'changomas', 'anonima', 'vital', 'diarco', 'makro', 'maxiconsumo', 'josimar', 'toledo'],
  nafta: ['nafta', 'combustible', 'cargar nafta', 'llenar el tanque', 'tanque', 'gasoil', 'diesel', 'gnc', 'infinia', 'v-power', 'estacion de servicio', 'ypf', 'shell', 'axion', 'puma'],
  farmacia: ['farmacia', 'remedio', 'remedios', 'medicamento', 'medicamentos', 'pastillas', 'receta', 'ibuprofeno', 'paracetamol', 'aspirina', 'antibiotico', 'protector solar', 'curitas', 'vitaminas', 'perfumeria', 'farmacity', 'simplicity'],
  cercania: ['carniceria', 'carne', 'asado', 'pollo', 'milanesas', 'verduleria', 'verdura', 'verduras', 'fruta', 'frutas', 'papas', 'tomates', 'almacen', 'feria', 'panaderia', 'pan', 'facturas', 'huevos', 'fiambre', 'fiambreria', 'pescaderia', 'pescado', 'granja', 'kiosco', 'dietetica', 'cercania'],
  comer: ['comer afuera', 'salir a comer', 'restaurant', 'restaurante', 'resto', 'bar', 'cafeteria', 'delivery', 'pizza', 'sushi', 'hamburguesa', 'hamburguesas', 'helado', 'heladeria', 'empanadas', 'cena', 'almuerzo', 'merienda', 'pedidosya', 'rappi']
};
const MEDIO_PALABRAS = {
  'Banco Nación': ['nacion', 'bna'], 'Banco Galicia': ['galicia'], 'Mercado Pago': ['mercado pago', 'mercadopago', 'mp'], 'Cuenta DNI': ['cuenta dni', 'dni'],
  'MODO': ['modo'], 'Naranja X': ['naranja'], 'Ualá': ['uala'], 'Banco Santander': ['santander'], 'BBVA': ['bbva', 'frances'], 'Banco Macro': ['macro'],
  'Banco Ciudad': ['banco ciudad'], 'Banco Provincia': ['provincia', 'bapro'], 'Personal Pay': ['personal pay'], 'Brubank': ['brubank'], 'ICBC': ['icbc'],
  'Banco Credicoop': ['credicoop'], 'Banco Comafi': ['comafi'], 'Banco Patagonia': ['patagonia'], 'Banco Supervielle': ['supervielle'],
  'Banco Hipotecario': ['hipotecario'], 'Prex': ['prex'], 'App YPF': ['app ypf'], 'Tarjeta Carrefour': ['tarjeta carrefour'], 'Efectivo': ['efectivo', 'cash']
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
const BASE = { perfil: { barrio: '', zona: 'CABA', inflacion: 2.5, guia: true, visto: {}, radio: 2, gps: false }, medios: [], pagos: [], rubrosCustom: [], aprendizaje: {}, alta: false };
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

function recomendar({ rubro, monto, comercio, fecha, medios }) {
  const d = fecha || hoy();
  const ms = monto || 50000;
  const c = norm(comercio);
  const ops = [];
  for (const p of promosData.promos) {
    if (p.rubro !== rubro || !p.dias.includes(d.getDay()) || !vigente(p, d) || !zonaOk(p)) continue;
    if (c && !norm(p.comercio).includes(c) && !/adherid|cercan|feria/.test(norm(p.comercio))) continue;
    for (const m of misMediosPara(p)) {
      if (medios && medios.length && !medios.includes(m.id)) continue;
      const r = calcular(p, ms, d);
      ops.push({ p, m, ...r });
    }
  }
  ops.sort((a, b) => b.ahorro - a.ahorro || (b.p.pct || 0) - (a.p.pct || 0));
  return { ops, montoUsado: ms, supuesto: !monto };
}

/* Lectura de pedidos en lenguaje libre (sin IA ni servidores: todo en el celular). */
function lev(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 9;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
function tieneFrase(t, toks, w) {
  w = norm(w);
  if (w.includes(' ')) return t.includes(w) ? 2 : 0;
  if (toks.includes(w)) return 2;
  if (w.length >= 5) for (const k of toks) if (k.length >= 4 && lev(k, w) <= (w.length >= 8 ? 2 : 1)) return 1;
  return 0;
}
function interpretar(txt) {
  const t = ' ' + norm(txt).replace(/[^a-z0-9$.,\s-]/g, ' ').replace(/\s+/g, ' ') + ' ';
  const toks = t.trim().split(' ');
  const puntos = {};
  for (const [id, words] of Object.entries(RUBRO_PALABRAS)) puntos[id] = words.reduce((s, w) => s + tieneFrase(t, toks, w), 0);
  if (/\b(nafta|combustible|gasoil|gnc|tanque)\b/.test(t)) puntos.nafta += 5;
  let comercio = '';
  for (const k of CADENAS) { if (/^d[ií]a$/i.test(k)) continue; if (new RegExp('\\b' + norm(k) + '\\b').test(t)) { comercio = k.replace(/Changomas|Chango Más/, 'ChangoMás'); break; } }
  if (!comercio && /\b(al|en|del|super|supermercado|supermercados) dia\b/.test(t)) comercio = 'Día';
  if (comercio) { const r = ['YPF', 'Shell', 'Axion', 'Puma'].includes(comercio) ? 'nafta' : /farm|simplic|look/i.test(comercio) ? 'farmacia' : 'super'; puntos[r] += 5; }
  let rubro = null, max = 0;
  for (const [id, v] of Object.entries(puntos)) if (v > max) { max = v; rubro = id; }
  let monto = 0;
  const m = t.match(/\$?\s?(\d{1,3}(?:[.,]\d{3})+|\d+)(?:[.,]\d{1,2})?\s*(mil|k|lucas|luca)?\b/);
  if (m) { monto = parseMonto(m[1]); if (m[2]) monto *= 1000; if (monto < 500 && !m[2]) monto = 0; }
  let fecha = hoy(), semana = false;
  const nombres = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'];
  const di = nombres.findIndex((n) => new RegExp('\\b' + n + '\\b').test(t));
  if (/\bpasado manana\b/.test(t)) fecha = addDays(hoy(), 2);
  else if (/\bmanana\b/.test(t) && !/\b(a la|por la|esta) manana\b/.test(t)) fecha = addDays(hoy(), 1);
  else if (di >= 0) fecha = addDays(hoy(), (di - hoy().getDay() + 7) % 7);
  else if (/\b(finde|fin de semana)\b/.test(t)) { const g = hoy().getDay(); fecha = g === 0 || g === 6 ? hoy() : addDays(hoy(), 6 - g); }
  if (di < 0 && /\b(que dia|cual dia|cuando me conviene|cuando conviene|esta semana|en la semana|proximos dias|mejor dia)\b/.test(t)) semana = true;
  const medios = [];
  for (const md of state.medios) {
    const ap = norm(md.apodo);
    const pal = MEDIO_PALABRAS[md.entidad] || [norm(md.entidad)];
    if ((ap.length >= 4 && t.includes(' ' + ap + ' ')) || pal.some((w) => new RegExp('\\b' + w + '\\b').test(t))) medios.push(md.id);
  }
  return { rubro, comercio, monto, fecha, semana, medios };
}
const mapsUrl = (q) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q + ' cerca de ' + (state.perfil.barrio ? state.perfil.barrio + ', ' + (state.perfil.zona === 'PBA' ? 'Provincia de Buenos Aires' : 'CABA') : 'mí'));

/* Cercanía: sucursales reales con OpenStreetMap (gratis). La ubicación se redondea a ~100 m y no se guarda en ningún servidor. */
let loc = null;
const cachePOI = new Map();
const radioKm = () => Number(state.perfil.radio) || 2;
const r3 = (x) => Math.round(x * 1000) / 1000;
async function ubicacion(forzarGPS) {
  if (loc && !forzarGPS && Date.now() - loc.t < 10 * 60e3 && (loc.fuente === 'gps') === !!state.perfil.gps) return loc;
  if ((state.perfil.gps || forzarGPS) && navigator.geolocation) {
    try {
      const p = await new Promise((ok, mal) => navigator.geolocation.getCurrentPosition(ok, mal, { enableHighAccuracy: false, timeout: 12000, maximumAge: 600000 }));
      loc = { lat: r3(p.coords.latitude), lon: r3(p.coords.longitude), fuente: 'gps', label: 'Tu ubicación', t: Date.now() };
      if (!state.perfil.gps) { state.perfil.gps = true; save(); }
      return loc;
    } catch (e) { if (forzarGPS) toast('No pudimos usar tu ubicación. Revisá el permiso del navegador.'); }
  }
  const b = state.perfil.barrio; if (!b) return null;
  const k = KEY + '.geo.' + norm(b) + '.' + state.perfil.zona;
  try { const c = JSON.parse(localStorage.getItem(k) || 'null'); if (c) { loc = { ...c, fuente: 'barrio', label: b, t: Date.now() }; return loc; } } catch (e) {}
  const q = b + ', ' + (state.perfil.zona === 'PBA' ? 'Provincia de Buenos Aires' : 'Ciudad Autónoma de Buenos Aires') + ', Argentina';
  const r = await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=ar&accept-language=es&q=' + encodeURIComponent(q));
  const j = await r.json(); if (!Array.isArray(j) || !j.length) return null;
  const v = { lat: r3(+j[0].lat), lon: r3(+j[0].lon) };
  try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  loc = { ...v, fuente: 'barrio', label: b, t: Date.now() };
  return loc;
}
const FILTRO_OSM = {
  super: ['nwr[shop~"^(supermarket|convenience|wholesale)$"]'],
  nafta: ['nwr[amenity=fuel]'],
  farmacia: ['nwr[amenity=pharmacy]', 'nwr[shop=chemist]'],
  cercania: ['nwr[shop~"^(butcher|greengrocer|bakery|convenience|deli|seafood|farm|dairy)$"]', 'nwr[amenity=marketplace]'],
  comer: ['nwr[amenity~"^(restaurant|cafe|fast_food|ice_cream)$"]']
};
function dist(a, b, c, d) { const R = 6371e3, t = Math.PI / 180; const x = Math.sin((c - a) * t / 2) ** 2 + Math.cos(a * t) * Math.cos(c * t) * Math.sin((d - b) * t / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); }
const distTxt = (m) => m < 1000 ? Math.max(50, Math.round(m / 50) * 50) + ' m' : (m / 1000).toLocaleString('es-AR', { maximumFractionDigits: 1 }) + ' km';
async function lugaresCerca(rubro, l, km) {
  const f = FILTRO_OSM[rubro]; if (!f) return [];
  const R = Math.round(km * 1000);
  const key = rubro + '|' + l.lat + '|' + l.lon + '|' + R;
  if (cachePOI.has(key)) return cachePOI.get(key);
  const q = '[out:json][timeout:20];(' + f.map((x) => x + '(around:' + R + ',' + l.lat + ',' + l.lon + ');').join('') + ');out center tags 400;';
  let j = null;
  for (const srv of ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter']) {
    try { const r = await fetch(srv, { method: 'POST', body: 'data=' + encodeURIComponent(q), headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }); if (r.ok) { j = await r.json(); break; } } catch (e) {}
  }
  if (!j) throw new Error('sin datos');
  const out = (j.elements || []).map((e) => {
    const lat = e.lat ?? e.center?.lat, lon = e.lon ?? e.center?.lon, t = e.tags || {};
    return { lat, lon, nombre: [t.brand, t.name].filter(Boolean).join(' '), titulo: t.name || t.brand || '', dir: [t['addr:street'], t['addr:housenumber']].filter(Boolean).join(' '), d: dist(l.lat, l.lon, lat, lon) };
  }).filter((x) => x.lat != null).sort((a, b) => a.d - b.d);
  cachePOI.set(key, out);
  return out;
}
const cadenasDe = (comercio) => comercio.split(/,| o /).map((x) => x.trim()).filter(Boolean);
const generico = (comercio) => /adherid|cercan|feria|mercados/.test(norm(comercio));
const escRe = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function sucursal(comercio, pois) {
  if (generico(comercio)) return pois[0] || null;
  const res = cadenasDe(comercio).map((c) => new RegExp('\\b' + escRe(norm(c).replace(/\s+/g, ' ')) + '\\b'));
  return pois.find((p) => { const n = norm(p.nombre); return res.some((re) => re.test(n) || re.test(n.replace(/\s+/g, ''))); }) || null;
}
const comoLlegar = (p) => 'https://www.google.com/maps/dir/?api=1&destination=' + p.lat + ',' + p.lon;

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
const NO_ENTENDI = '<div class="card col" style="gap:10px"><b>No me quedó claro qué querés comprar.</b><span class="small mute">Probá con algo como «tengo que comprar leche y fideos», «cargar nafta el viernes» o «qué día me conviene ir al súper». O tocá un rubro:</span><div class="chips">' + ['super', 'nafta', 'farmacia', 'cercania'].map((r) => '<button class="chip" data-act="atajo" data-r="' + r + '">' + { super: 'Súper', nafta: 'Nafta', farmacia: 'Farmacia', cercania: 'Cercanía' }[r] + '</button>').join('') + '</div></div>';
VIEWS.consultar = () => {
  const c = ui.consulta || {};
  const ub = state.perfil.gps ? 'Mi ubicación' : (state.perfil.barrio || 'Elegí tu zona');
  return '<div class="col" style="gap:14px">' +
    '<div class="row"><h1 class="grow" style="font-size:24px;font-weight:600">Preguntale a Conviene</h1>' + HELP + '</div>' +
    '<div class="chips" data-g="contexto"><button class="chip" data-act="ubic">' + PIN + esc(ub) + '</button><button class="chip" data-act="radio" aria-label="Cambiar radio de búsqueda">Hasta ' + radioKm() + ' km</button><span class="chip" style="cursor:default">' + esc(DIAS[hoy().getDay()]) + ' ' + new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' }) + '</span></div>' +
    '<div class="chips" data-g="atajos">' + ['super', 'nafta', 'farmacia', 'cercania'].map((r) => '<button class="chip" data-act="atajo" data-r="' + r + '" aria-pressed="' + (c.rubro === r) + '">' + rubroNombre(r) + '</button>').join('') + '</div>' +
    '<form class="col" id="cform" data-g="pedido" style="gap:8px"><label class="field"><span>Escribí lo que necesitás, como se lo dirías a alguien</span><input type="text" id="c-t" value="' + esc(c.texto || '') + '" placeholder="Ej.: tengo que comprar pañales y leche, unos 40 mil" enterkeyhint="send"></label>' +
    '<div class="row"><label class="field grow"><span>Monto aproximado (opcional)</span><input type="text" inputmode="decimal" id="c-m" value="' + (c.monto ? esc(Math.round(c.monto)) : '') + '" placeholder="Ej.: 60000"></label><button class="btn" style="align-self:flex-end">Ver</button></div></form>' +
    '<div id="res" class="col" data-g="res"><div class="card empty">Contame qué tenés que comprar o tocá un atajo.</div></div></div>';
};
function entendido(c) {
  const partes = [rubroNombre(c.rubro)];
  if (c.comercio) partes.push(c.comercio);
  if (c.monto) partes.push(plata(c.monto));
  partes.push(c.semana ? 'próximos 7 días' : (iso(c.fecha || hoy()) === iso(hoy()) ? 'hoy' : DIAS[(c.fecha).getDay()].toLowerCase() + ' ' + c.fecha.getDate()));
  if (c.medios && c.medios.length) partes.push('con ' + c.medios.map((id) => medioNombre(state.medios.find((m) => m.id === id))).join(' o '));
  return '<div class="tiny mute">Entendí: <b style="color:var(--ink)">' + esc(partes.join(' · ')) + '</b></div>';
}
function lineaCerca(o, cerca) {
  if (cerca.estado === 'buscando') return '<span class="small">Buscando sucursales cerca…</span>';
  if (cerca.estado === 'ok' && o.suc) return '<span class="small">' + (generico(o.p.comercio) ? esc(o.suc.titulo || 'Comercio') + ' · ' : '') + 'a ' + distTxt(o.suc.d) + (o.suc.dir ? ' · ' + esc(o.suc.dir) : '') + '</span>';
  if (cerca.estado === 'ok') return '<span class="small">No encontramos sucursales a menos de ' + radioKm() + ' km.</span>';
  if (cerca.estado === 'sinubic') return '<span class="small">Activá tu ubicación o cargá tu barrio para ver la más cercana.</span>';
  return '<span class="small">No pudimos buscar sucursales ahora.</span>';
}
function linkLugar(o, cerca, clase, texto) {
  const url = o.suc ? comoLlegar(o.suc) : mapsUrl(cadenasDe(o.p.comercio)[0]);
  return '<a class="' + clase + '" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(o.suc ? 'Cómo llegar' : texto) + '</a>';
}
function resultado(c, cerca) {
  cerca = cerca || { estado: 'buscando' };
  if (!state.medios.length) return '<div class="card empty">Primero cargá tus medios en <a href="#medios">Mis medios</a>.</div>';
  const { ops, montoUsado, supuesto } = recomendar(c);
  const dia = DIAS[(c.fecha || hoy()).getDay()].toLowerCase();
  if (!ops.length) return entendido(c) + '<div class="card empty">El ' + esc(dia) + ' no encontramos promos de ' + esc(rubroNombre(c.rubro).toLowerCase()) + (c.comercio ? ' en ' + esc(c.comercio) : '') + ' para ' + (c.medios && c.medios.length ? 'ese medio' : 'tus medios') + '. <button class="btn sm line" data-act="versemana" style="margin-top:10px">¿Qué día me conviene?</button></div>';
  let lista = ops;
  if (cerca.estado === 'ok') {
    lista = ops.map((o) => ({ ...o, suc: sucursal(o.p.comercio, cerca.pois) }));
    lista = lista.filter((o) => o.suc).concat(lista.filter((o) => !o.suc));
  }
  const best = lista[0];
  const vistos = new Set([best.p.comercio]);
  const otros = lista.filter((o) => o !== best && o.ahorro > 0 && !vistos.has(o.p.comercio) && vistos.add(o.p.comercio)).slice(0, 4);
  return entendido(c) +
    '<div class="hero col" style="gap:10px"><div class="small" style="color:#FFE1D2">Te conviene ' + (c.rubro === 'super' || c.rubro === 'nafta' ? 'ir a' : 'comprar en') + '</div>' +
    '<div class="row between" style="align-items:flex-start"><div><h2 style="font-size:26px">' + esc(best.p.comercio) + '</h2>' + lineaCerca(best, cerca) + '</div><span style="background:rgba(26,24,54,.45);border-radius:14px;padding:8px 10px;text-align:center;flex:none"><b style="font-size:22px;display:block;line-height:1">' + esc(pctTexto(best.p)) + '</b><span class="tiny">' + esc(tipoTexto(best.p)) + '</span></span></div>' +
    '<div style="background:rgba(26,24,54,.45);border-radius:14px;padding:10px 12px;font-size:15px">Pagá con <b>' + esc(medioNombre(best.m)) + '</b> (' + esc(best.p.medio) + '). Ahorrás <b>' + plata(best.ahorro) + '</b>' + (supuesto ? ' en una compra de ' + plata(montoUsado) : '') + '.' + (best.nota ? '<br><span class="small">' + esc(best.nota) + '</span>' : '') + '<br><span class="small">' + esc(topeTexto(best.p)) + '</span></div>' +
    '<div class="row">' + linkLugar(best, cerca, 'btn grow', 'Ver cerca en Maps') + '<button class="btn ghost grow" data-act="yapague" data-id="' + esc(best.p.id) + '" data-m="' + esc(best.m.id) + '" data-a="' + Math.round(best.ahorro) + '" style="border-color:rgba(255,225,210,.6)">Ya pagué</button></div></div>' +
    (otros.length ? '<h3 style="font-size:16px;margin-top:4px">Otras opciones</h3><div class="list">' + otros.map((o) => '<div class="card row"><div class="grow"><b>' + esc(o.p.comercio) + '</b><div class="small mute">' + esc(medioNombre(o.m)) + ' · ' + esc(pctTexto(o.p)) + ' ' + esc(tipoTexto(o.p)) + '</div>' + (cerca.estado === 'ok' ? '<div class="tiny mute">' + (o.suc ? 'a ' + distTxt(o.suc.d) : 'sin sucursal a menos de ' + radioKm() + ' km') + '</div>' : '') + '</div><b style="color:var(--peach)">' + plata(o.ahorro) + '</b>' + linkLugar(o, cerca, 'btn sm ghost', 'Maps') + '</div>').join('') + '</div>' : '') +
    '<p class="tiny mute" style="margin:0">Sucursales: datos de OpenStreetMap. Confirmá la promo en la app de tu banco antes de pagar.</p>';
}
function resultadoSemana(c) {
  if (!state.medios.length) return '<div class="card empty">Primero cargá tus medios en <a href="#medios">Mis medios</a>.</div>';
  const filas = Array.from({ length: 7 }, (_, i) => addDays(hoy(), i)).map((d) => { const r = recomendar({ ...c, fecha: d }); return { d, o: r.ops[0], monto: r.montoUsado, sup: r.supuesto }; });
  const con = filas.filter((f) => f.o && f.o.ahorro > 0);
  if (!con.length) return entendido(c) + '<div class="card empty">En los próximos 7 días no encontramos promos de ' + esc(rubroNombre(c.rubro).toLowerCase()) + ' para tus medios.</div>';
  const mejor = con.slice().sort((a, b) => b.o.ahorro - a.o.ahorro)[0];
  const nombreDia = (d) => (iso(d) === iso(hoy()) ? 'Hoy' : DIAS[d.getDay()]) + ' ' + d.getDate();
  return entendido(c) +
    '<div class="hero col" style="gap:10px"><div class="small" style="color:#FFE1D2">El mejor día es</div><h2 style="font-size:26px">' + esc(nombreDia(mejor.d)) + '</h2>' +
    '<div style="background:rgba(26,24,54,.45);border-radius:14px;padding:10px 12px;font-size:15px">' + esc(mejor.o.p.comercio) + ' con <b>' + esc(medioNombre(mejor.o.m)) + '</b>: ' + esc(pctTexto(mejor.o.p) + ' ' + tipoTexto(mejor.o.p)) + '. Ahorrás <b>' + plata(mejor.o.ahorro) + '</b>' + (mejor.sup ? ' en una compra de ' + plata(mejor.monto) : '') + '.</div>' +
    '<button class="btn" data-act="verdia" data-f="' + iso(mejor.d) + '">Ver ese día y la sucursal</button></div>' +
    '<div class="list">' + filas.map((f) => '<button class="card row" data-act="verdia" data-f="' + iso(f.d) + '" style="border:0;color:var(--ink);text-align:left;cursor:pointer"><b style="width:92px;flex:none">' + esc(nombreDia(f.d)) + '</b><span class="grow small">' + (f.o && f.o.ahorro > 0 ? esc(f.o.p.comercio + ' · ' + medioNombre(f.o.m)) : '<span class="mute">Sin promos</span>') + '</span><b style="color:var(--peach)">' + (f.o && f.o.ahorro > 0 ? plata(f.o.ahorro) : '') + '</b></button>').join('') + '</div>';
}
async function consultar(c) {
  ui.consulta = c;
  const box = $('#res'); if (!box) return;
  sincConsulta();
  if (!c.rubro) { box.innerHTML = NO_ENTENDI; return; }
  if (c.semana) { box.innerHTML = resultadoSemana(c); return; }
  box.innerHTML = resultado(c, { estado: 'buscando' });
  if (!state.medios.length || !recomendar(c).ops.length) return;
  const tok = (ui.tok = (ui.tok || 0) + 1);
  let cerca;
  try {
    const l = await ubicacion(false);
    cerca = l ? { estado: 'ok', pois: await lugaresCerca(c.rubro, l, radioKm()) } : { estado: 'sinubic' };
  } catch (e) { cerca = { estado: 'error' }; }
  if (tok !== ui.tok || !$('#res') || ui.consulta !== c) return;
  $('#res').innerHTML = resultado(c, cerca);
}
function sincConsulta() {
  const c = ui.consulta || {};
  $$('[data-act=atajo]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.r === c.rubro)));
  if ($('#c-m') && c.monto) $('#c-m').value = Math.round(c.monto);
}
AFTER.consultar = () => {
  const c = ui.consulta;
  if (c) {
    if (c.texto && !c.rubro && !c.listo) { const r = interpretar(c.texto); consultar({ ...r, texto: c.texto, monto: c.monto || r.monto, listo: true }); }
    else if (c.rubro) consultar(c);
  }
  $('#cform').addEventListener('submit', (e) => {
    e.preventDefault();
    const t = $('#c-t').value.trim(), m = parseMonto($('#c-m').value);
    const prev = ui.consulta || {};
    const r = t ? interpretar(t) : { rubro: prev.rubro, comercio: '', monto: 0, fecha: hoy(), semana: false, medios: [] };
    if (t && !r.rubro && prev.rubro && prev.texto !== t) r.rubro = null;
    consultar({ ...r, texto: t, monto: m && m !== Math.round(prev.monto || 0) ? m : (r.monto || m), listo: true });
  });
};

/* ---------- Registrar pago ---------- */
const DRAFT = KEY + '.borrador';
function guardarBorrador() { try { const { foto, ...p } = ui.pago || {}; sessionStorage.setItem(DRAFT, JSON.stringify(p)); } catch (e) {} }
function nuevoPago() { return { modo: 'importe', monto: '', comercio: '', rubro: '', medioId: state.medios[0]?.id || '', fecha: iso(hoy()), promoId: undefined, ahorro: 0, auto: false, enCaja: null, descManual: '', descModo: '$', guardaFoto: true }; }
VIEWS.pagar = () => {
  if (!ui.pago) { try { const d = JSON.parse(sessionStorage.getItem(DRAFT) || 'null'); if (d) ui.pago = { ...nuevoPago(), ...d, recuperado: !!d.esperandoFoto }; } catch (e) {} }
  const p = ui.pago || (ui.pago = nuevoPago());
  const rubros = [...RUBROS, ...state.rubrosCustom];
  return '<div class="col" style="gap:14px">' +
    '<div class="row">' + BACK('ahorro') + '<h1 class="grow" style="font-size:22px;font-weight:600">Registrar pago</h1>' + HELP + '</div>' +
    '<div class="seg" data-g="modo"><button data-act="pmodo" data-v="importe" aria-pressed="' + (p.modo === 'importe') + '">Escribir importe</button><button data-act="pmodo" data-v="ticket" aria-pressed="' + (p.modo === 'ticket') + '">Foto del ticket</button></div>' +
    (p.modo === 'ticket' ? '<div class="card col" data-g="ticket" style="gap:10px;border:1.5px dashed #5A4F8A;background:transparent">' +
      '<div class="small mute">Se lee en tu celular: tomamos comercio, fecha y total. Nunca números de tarjeta.</div>' +
      (p.recuperado ? '<div class="small" style="color:var(--peach)">Parece que la App se reinició al abrir la cámara. Probá con «Elegir de la galería» después de sacar la foto con la cámara del celular.</div>' : '') +
      '<div class="row"><label class="btn grow" style="cursor:pointer" data-act="fotoclick">Sacar foto<input type="file" accept="image/*" capture="environment" class="sr" data-foto></label><label class="btn ghost grow" style="cursor:pointer" data-act="fotoclick">Elegir de la galería<input type="file" accept="image/*" class="sr" data-foto></label></div>' +
      '<img id="p-thumb" alt="Foto del ticket" style="display:none;max-height:180px;width:100%;border-radius:12px;object-fit:contain;background:#000">' +
      '<div id="ocr" class="small mute" aria-live="polite"></div>' +
      '<label class="row between small"><span>Guardar la foto en este celular</span><input type="checkbox" id="p-guardafoto"' + (p.guardaFoto ? ' checked' : '') + ' style="width:22px;height:22px"></label></div>' : '') +
    '<label class="field" data-g="monto"><span>¿Cuánto pagaste? (el total del ticket)</span><input type="text" inputmode="decimal" id="p-monto" value="' + esc(p.monto) + '" placeholder="$ 0" style="font-size:28px;font-weight:700;min-height:56px"></label>' +
    '<div class="card col" data-g="datos" style="gap:10px"><label class="field"><span>Comercio</span><input type="text" id="p-com" list="p-coms" value="' + esc(p.comercio) + '" placeholder="Ej.: Coto"><datalist id="p-coms">' + CADENAS.map((c) => '<option value="' + esc(c) + '">').join('') + '</datalist></label>' +
    '<label class="field"><span>Medio de pago</span><select id="p-medio">' + (state.medios.length ? state.medios.map((m) => '<option value="' + esc(m.id) + '"' + (m.id === p.medioId ? ' selected' : '') + '>' + esc(medioNombre(m)) + '</option>').join('') : '<option value="">Cargá tus medios primero</option>') + '</select></label>' +
    '<label class="field"><span>Fecha</span><input type="date" id="p-fecha" value="' + esc(p.fecha) + '"></label></div>' +
    '<div class="col" data-g="rubro" style="gap:8px"><div class="row between"><b class="small">Rubro</b><span class="tiny" id="p-rubtxt" style="color:var(--peach)">' + (p.auto ? '✦ Detectado automáticamente · tocá para cambiar' : 'Elegí el rubro') + '</span></div>' +
    '<div class="chips">' + rubros.map((r) => '<button class="chip" data-act="prubro" data-v="' + esc(r.id) + '" aria-pressed="' + (p.rubro === r.id) + '">' + esc(r.n) + '</button>').join('') + '<button class="chip add" data-act="nuevorubro">+ Crear rubro</button></div></div>' +
    '<div class="card col" data-g="descuento" style="gap:10px"><b class="small">Descuento</b><div id="p-promos"></div>' +
    '<div class="col" style="gap:6px"><span class="tiny mute">¿El descuento ya está en el total que pagaste?</span><div class="seg"><button data-act="encaja" data-v="1" aria-pressed="' + (p.enCaja !== false) + '">Sí, en la caja</button><button data-act="encaja" data-v="0" aria-pressed="' + (p.enCaja === false) + '">No, me lo devuelven</button></div></div>' +
    '<div class="row" style="align-items:flex-end"><label class="field grow"><span>¿Otro descuento? Cargalo a mano</span><input type="text" inputmode="decimal" id="p-desc" value="' + esc(p.descManual) + '" placeholder="Ej.: 5000 o 20"></label><div class="seg" style="width:96px"><button data-act="descmodo" data-v="$" aria-pressed="' + (p.descModo === '$') + '">$</button><button data-act="descmodo" data-v="%" aria-pressed="' + (p.descModo === '%') + '">%</button></div></div></div>' +
    '<div id="p-res" data-g="ahorro"></div>' +
    '<button class="btn block" data-act="guardarpago" data-g="guardar">Guardar en Mi ahorro</button></div>';
};
function candidatosPago(p) {
  const m = state.medios.find((x) => x.id === p.medioId); const d = fromIso(p.fecha);
  return promosData.promos.filter((x) => (!p.rubro || x.rubro === p.rubro) && x.dias.includes(d.getDay()) && vigente(x, d) && m && medioCoincide(x, m) && (!p.comercio || generico(x.comercio) || cadenasDe(x.comercio).some((k) => norm(k).includes(norm(p.comercio)) || norm(p.comercio).includes(norm(k)))));
}
/* Ahorro de un pago. monto = lo que pagaste. Si el descuento fue en la caja, el precio lleno era mayor. */
function calcAhorroPago(p, promo, monto, d) {
  const man = parseMonto(p.descManual);
  if (man > 0) {
    if (p.descModo === '%') { const pct = Math.min(man, 95); return { ahorro: p.enCaja !== false ? monto * pct / (100 - pct) : monto * pct / 100, nota: 'Descuento del ' + pct + '% cargado a mano' }; }
    return { ahorro: man, nota: 'Descuento cargado a mano' };
  }
  if (!promo || !monto) return { ahorro: 0, nota: '' };
  if (promo.tipo === 'cuotas') return calcular(promo, monto, d);
  const base = p.enCaja !== false ? monto / (1 - promo.pct / 100) : monto;
  return calcular(promo, base, d);
}
function pagoPromos() {
  const p = ui.pago, box = $('#p-promos'); if (!box) return;
  const cands = candidatosPago(p);
  if (p.promoId === undefined || (p.promoId && !cands.some((c) => c.id === p.promoId))) {
    p.promoId = cands[0]?.id || '';
    if (p.enCaja == null && cands[0]) p.enCaja = cands[0].tipo === 'descuento';
  }
  box.innerHTML = cands.length
    ? '<label class="field"><span>Promo aplicada</span><select id="p-promo">' + cands.map((c) => '<option value="' + esc(c.id) + '"' + (c.id === p.promoId ? ' selected' : '') + '>' + esc(pctTexto(c) + ' ' + tipoTexto(c) + ' · ' + c.comercio + ' · ' + c.entidad) + '</option>').join('') + '<option value=""' + (!p.promoId ? ' selected' : '') + '>Sin promo</option></select></label>'
    : '<span class="small mute">No encontramos una promo para ese día, medio y rubro. Si tuviste descuento, cargalo a mano abajo.</span>';
  $('#p-promo')?.addEventListener('change', (e) => { p.promoId = e.target.value; const pr = cands.find((c) => c.id === p.promoId); if (pr) { p.enCaja = pr.tipo === 'descuento'; $$('[data-act=encaja]').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.v === '1') === (p.enCaja !== false)))); } pagoRes(); });
  pagoRes();
}
function pagoRes() {
  const p = ui.pago, box = $('#p-res'); if (!box) return;
  const monto = parseMonto(p.monto), d = fromIso(p.fecha);
  const promo = promosData.promos.find((x) => x.id === p.promoId);
  const r = calcAhorroPago(p, promo, monto, d);
  p.ahorro = r.ahorro;
  const real = p.enCaja !== false ? monto : monto - r.ahorro;
  box.innerHTML = '<div class="hero col" style="gap:6px"><div class="small" style="color:#FFE1D2">Te ahorraste</div><div class="big">' + plata(r.ahorro) + '</div>' +
    (r.nota ? '<div class="small">' + esc(r.nota) + '</div>' : '') +
    (monto ? '<div class="small">' + (p.enCaja !== false ? 'Sin descuento hubieras pagado ' + plata(monto + r.ahorro) + '.' : 'Pagaste ' + plata(monto) + ' y te devuelven ' + plata(r.ahorro) + ': tu gasto real es ' + plata(real) + '.') + '</div>' : '<div class="small">Escribí el total para calcular.</div>') + '</div>';
  guardarBorrador();
}
function detectarRubro(com) {
  const c = norm(com); if (!c) return '';
  if (state.aprendizaje[c]) return state.aprendizaje[c];
  const r = interpretar(com); return r.rubro || '';
}
AFTER.pagar = () => {
  const p = ui.pago;
  const sync = () => { p.monto = $('#p-monto').value; p.comercio = $('#p-com').value; p.medioId = $('#p-medio').value; p.fecha = $('#p-fecha').value || iso(hoy()); };
  $('#p-monto').addEventListener('input', () => { sync(); pagoRes(); });
  $('#p-desc').addEventListener('input', (e) => { p.descManual = e.target.value; pagoRes(); });
  $('#p-com').addEventListener('change', () => { sync(); autoRubro(); pagoPromos(); });
  $('#p-medio').addEventListener('change', () => { sync(); p.promoId = undefined; pagoPromos(); });
  $('#p-fecha').addEventListener('change', () => { sync(); p.promoId = undefined; pagoPromos(); });
  $('#p-guardafoto')?.addEventListener('change', (e) => { p.guardaFoto = e.target.checked; guardarBorrador(); });
  $$('[data-foto]').forEach((inp) => inp.addEventListener('change', (e) => { const f = e.target.files && e.target.files[0]; p.esperandoFoto = false; p.recuperado = false; guardarBorrador(); if (f) leerTicket(f); e.target.value = ''; }));
  if (p.foto) { const t = $('#p-thumb'); if (t) { t.src = p.foto; t.style.display = 'block'; } }
  pagoPromos();
};
function autoRubro() {
  const p = ui.pago; const r = detectarRubro(p.comercio);
  if (r) { p.rubro = r; p.auto = true; $$('[data-act=prubro]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === r))); const t = $('#p-rubtxt'); if (t) t.textContent = '✦ Detectado automáticamente · tocá para cambiar'; }
}
function cargarScript(src) {
  return new Promise((ok, mal) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => mal(new Error('No se pudo cargar ' + src)); document.head.appendChild(s); });
}
function cargarImagen(file) {
  return new Promise((ok, mal) => { const u = URL.createObjectURL(file); const i = new Image(); i.onload = () => { ok(i); setTimeout(() => URL.revokeObjectURL(u), 1000); }; i.onerror = () => { URL.revokeObjectURL(u); mal(new Error('imagen')); }; i.src = u; });
}
function achicar(img, max, calidad, gris) {
  const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
  const c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
  const x = c.getContext('2d'); x.drawImage(img, 0, 0, c.width, c.height);
  if (gris) { const d = x.getImageData(0, 0, c.width, c.height), a = d.data; for (let i = 0; i < a.length; i += 4) { let v = 0.299 * a[i] + 0.587 * a[i + 1] + 0.114 * a[i + 2]; v = Math.max(0, Math.min(255, (v - 128) * 1.35 + 128)); a[i] = a[i + 1] = a[i + 2] = v; } x.putImageData(d, 0, 0); }
  return calidad ? c.toDataURL('image/jpeg', calidad) : c;
}
let ocrWorker = null, ocrLog = null;
async function trabajadorOCR() {
  if (!window.Tesseract) await cargarScript('ocr/tesseract.min.js');
  if (!ocrWorker) {
    const base = new URL('ocr/', location.href).href;
    ocrWorker = await window.Tesseract.createWorker('spa', 1, { workerPath: base + 'worker.min.js', corePath: base, langPath: base + 'lang', gzip: true, logger: (m) => ocrLog && ocrLog(m) });
  }
  return ocrWorker;
}
async function leerTicket(file) {
  const out = $('#ocr'); if (!out) return;
  out.innerHTML = '<b style="color:var(--ink)">Foto recibida.</b> Leyendo el ticket…<div class="prog" style="margin-top:6px"><i id="ocr-p"></i></div>';
  let img;
  try { img = await cargarImagen(file); } catch (e) { out.textContent = 'No pudimos abrir esa imagen. Probá con otra foto o cargá el total a mano.'; return; }
  ui.pago.foto = achicar(img, 1000, 0.6, false);
  const th = $('#p-thumb'); if (th) { th.src = ui.pago.foto; th.style.display = 'block'; }
  ocrLog = (m) => { const b = $('#ocr-p'); if (b && m.status === 'recognizing text') b.style.width = Math.round((m.progress || 0) * 100) + '%'; };
  try {
    const w = await trabajadorOCR();
    const { data } = await w.recognize(achicar(img, 1800, 0, true));
    const r = analizarTicket(data.text || '');
    const p = ui.pago;
    if (r.total) { p.monto = String(Math.round(r.total)); $('#p-monto').value = p.monto; }
    if (r.comercio) { p.comercio = r.comercio; $('#p-com').value = r.comercio; autoRubro(); }
    if (r.fecha) { p.fecha = r.fecha; $('#p-fecha').value = r.fecha; }
    p.promoId = undefined; pagoPromos();
    out.textContent = r.total ? 'Listo: total ' + plata(r.total) + (r.comercio ? ' en ' + r.comercio : '') + '. Revisá que esté bien y corregí lo que haga falta.' : 'No pudimos leer el total. Escribilo a mano, por favor.';
  } catch (e) {
    out.textContent = 'No se pudo leer el ticket en este celular. Cargá el total a mano; la foto igual se puede guardar.';
  } finally { ocrLog = null; }
}
function analizarTicket(txt) {
  const lineas = txt.split(/\n+/).map((l) => l.trim()).filter(Boolean);
  const num = (s) => { const m = s.match(/(\d{1,3}(?:[.\s]\d{3})*(?:,\d{2})|\d+,\d{2}|\d{1,3}(?:\.\d{3})+|\d{3,})/g); return m ? m.map(parseMonto) : []; };
  let total = 0;
  for (const l of lineas) { const n = norm(l); if (/total|a pagar|importe/.test(n) && !/subtotal|sub total|iva|descuento|ahorro/.test(n)) { const v = num(l); if (v.length) total = Math.max(total, v[v.length - 1]); } }
  if (!total) { const todos = lineas.flatMap(num).filter((v) => v < 10000000); total = todos.length ? Math.max(...todos) : 0; }
  let comercio = '';
  const t = norm(txt);
  for (const k of CADENAS) { if (/^d[ií]a$/i.test(k)) continue; if (t.includes(norm(k))) { comercio = k.replace(/Changomas|Chango Más/, 'ChangoMás'); break; } }
  if (!comercio && /\b(supermercado|super|dia %|dia argentina)\s*dia\b|\bdia argentina\b/.test(t)) comercio = 'Día';
  let fecha = '';
  const f = txt.match(/(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})/);
  if (f) { let y = +f[3]; if (y < 100) y += 2000; const d = new Date(y, +f[2] - 1, +f[1]); if (!isNaN(d) && d <= addDays(hoy(), 1) && d >= addDays(hoy(), -400)) fecha = iso(d); }
  return { total, comercio, fecha };
}
/* Fotos de tickets: solo en este celular (IndexedDB). */
const fotos = {
  db: null,
  abrir() { return this.db || (this.db = new Promise((ok, mal) => { const r = indexedDB.open('conviene', 1); r.onupgradeneeded = () => r.result.createObjectStore('tickets'); r.onsuccess = () => ok(r.result); r.onerror = () => mal(r.error); })); },
  async op(modo, fn) { const db = await this.abrir(); return new Promise((ok, mal) => { const tx = db.transaction('tickets', modo); const r = fn(tx.objectStore('tickets')); tx.oncomplete = () => ok(r && r.result); tx.onerror = () => mal(tx.error); }); },
  guardar(id, v) { return this.op('readwrite', (s) => s.put(v, id)); },
  leer(id) { return this.op('readonly', (s) => s.get(id)); },
  borrar(id) { return this.op('readwrite', (s) => s.delete(id)); }
};

/* ---------- Mi ahorro ---------- */
const enCaja = (p) => p.enCaja != null ? p.enCaja !== false : !p.reintegro;
const gastoReal = (p) => (+p.monto || 0) - (enCaja(p) ? 0 : (+p.ahorro || 0));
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
  const gasto = ps.reduce((s, p) => s + gastoReal(p), 0), aho = ps.reduce((s, p) => s + (Number(p.ahorro) || 0), 0);
  const dur = Math.round((b - a) / 864e5) + 1;
  const prev = ui.filtro === 'todo' ? [] : pagosEn(addDays(a, -dur), addDays(a, -1));
  const ahoPrev = prev.reduce((s, p) => s + (Number(p.ahorro) || 0), 0);
  const porR = new Map();
  for (const p of ps) { const x = porR.get(p.rubro) || { g: 0, a: 0 }; x.g += gastoReal(p); x.a += +p.ahorro || 0; porR.set(p.rubro, x); }
  const filas = [...porR.entries()].sort((x, y) => y[1].g - x[1].g);
  const colores = ['#FFBB94', '#F39590', '#DC586D', '#A33757', '#852E4E', '#E0B4B2'];
  const pend = state.pagos.filter((p) => !enCaja(p) && !p.cobrado && p.ahorro > 0);
  const etiqueta = { mes: 'Este mes', pasado: 'Mes pasado', '3m': '3 meses', todo: 'Todo', rango: 'Fechas' };
  return '<div class="col" style="gap:14px">' +
    '<div class="row"><h1 class="grow" style="font-size:24px;font-weight:600">Mi ahorro</h1>' + HELP + '</div>' +
    '<div class="col" data-g="filtro" style="gap:8px"><div class="chips">' + Object.entries(etiqueta).map(([k, v]) => '<button class="chip" data-act="filtro" data-v="' + k + '" aria-pressed="' + (ui.filtro === k) + '">' + v + '</button>').join('') + '</div>' +
    (ui.filtro === 'rango' ? '<div class="row"><label class="field grow"><span>Desde</span><input type="date" id="f-d" value="' + esc(ui.desde) + '"></label><label class="field grow"><span>Hasta</span><input type="date" id="f-h" value="' + esc(ui.hasta) + '"></label></div>' : '') +
    '<span class="tiny mute">Del ' + esc(a.toLocaleDateString('es-AR')) + ' al ' + esc(b.toLocaleDateString('es-AR')) + '</span></div>' +
    '<div class="hero col" data-g="resumen" style="gap:12px;background:linear-gradient(150deg,#42164B 0%,#852E4E 50%,#DC586D 85%,#F39A6E 100%)"><div><div class="small" style="color:#FFE1D2">Ahorraste</div><div class="big">' + plata(aho) + '</div>' +
    (ui.filtro !== 'todo' && (ahoPrev || aho) ? '<div class="small" style="color:#FFE1D2">' + (aho >= ahoPrev ? plata(aho - ahoPrev) + ' más' : plata(ahoPrev - aho) + ' menos') + ' que el período anterior</div>' : '') + '</div>' +
    '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px"><div style="background:rgba(26,24,54,.4);border-radius:14px;padding:10px 12px"><div class="tiny" style="color:#FFE1D2">Gastaste</div><b style="font-size:18px">' + plata(gasto) + '</b></div><div style="background:rgba(26,24,54,.4);border-radius:14px;padding:10px 12px"><div class="tiny" style="color:#FFE1D2">Ahorro sobre el precio lleno</div><b style="font-size:18px">' + (gasto + aho ? (aho / (gasto + aho) * 100).toLocaleString('es-AR', { maximumFractionDigits: 1 }) : '0') + '%</b></div></div></div>' +
    '<a class="btn block" href="#pagar" data-act="nuevopago">+ Registrar un pago</a>' +
    '<div class="col" data-g="rubros" style="gap:12px"><h2 style="font-size:17px">Por rubro</h2>' + (filas.length ? filas.map(([r, x], i) => '<div class="col" style="gap:6px"><div class="row between small"><b>' + esc(rubroNombre(r)) + '</b><span>' + plata(x.g) + ' <span style="color:var(--peach)">· ahorro ' + plata(x.a) + '</span></span></div><div class="bar"><i style="width:' + (gasto ? (x.g / gasto * 100).toFixed(1) : 0) + '%;background:' + colores[i % colores.length] + '"></i></div></div>').join('') : '<div class="card empty">Todavía no registraste pagos en este período.</div>') + '</div>' +
    '<div class="col" data-g="reintegros" style="gap:8px"><h2 style="font-size:17px">Reintegros por cobrar</h2>' + (pend.length ? pend.map((p) => '<div class="card row"><div class="grow"><b>' + plata(p.ahorro) + '</b><div class="small mute">' + esc(p.comercio || rubroNombre(p.rubro)) + ' · ' + esc(fechaCorta(p.fecha)) + '</div></div><button class="btn sm ghost" data-act="cobrado" data-id="' + esc(p.id) + '">Me llegó</button></div>').join('') : '<div class="small mute">No tenés reintegros pendientes.</div>') + '</div>' +
    (ps.length ? '<details><summary>Ver pagos (' + ps.length + ')</summary><div class="list" style="margin-top:10px">' + ps.slice().sort((x, y) => y.fecha.localeCompare(x.fecha)).map((p) => '<div class="card row"><div class="grow"><b>' + esc(p.comercio || rubroNombre(p.rubro)) + '</b><div class="tiny mute">' + esc(fechaCorta(p.fecha)) + ' · ' + esc(rubroNombre(p.rubro)) + ' · ' + esc(medioNombre(state.medios.find((m) => m.id === p.medioId)) || '—') + '</div></div><div style="text-align:right"><b>' + plata(p.monto) + '</b><div class="tiny" style="color:var(--peach)">-' + plata(p.ahorro) + '</div></div>' + (p.foto ? '<button class="icon-btn" data-act="verticket" data-id="' + esc(p.id) + '" aria-label="Ver foto del ticket"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg></button>' : '') + '<button class="icon-btn" data-act="borrarpago" data-id="' + esc(p.id) + '" aria-label="Borrar pago">×</button></div>').join('') + '</div></details>' : '') +
    consejosCard(ps) + '<button class="btn line block" data-act="excel" data-g="excel">Exportar a Excel (con fotos y consejos)</button></div>';
};
function consejosCard(ps) {
  if (!ps.length) return '';
  const an = analisis(ps);
  return '<div class="card col" data-g="consejos" style="gap:10px"><h2 style="font-size:17px">Dónde se va tu plata y cómo ahorrar</h2>' + an.tips.slice(0, 4).map((t) => '<div class="row" style="align-items:flex-start"><span style="color:var(--peach);flex:none">●</span><span class="small">' + esc(t) + '</span></div>').join('') + '</div>';
}
AFTER.ahorro = () => {
  const upd = () => { ui.desde = $('#f-d').value; ui.hasta = $('#f-h').value; if (ui.desde && ui.hasta) render(); };
  $('#f-d')?.addEventListener('change', upd); $('#f-h')?.addEventListener('change', upd);
};
/* Análisis de gastos y consejos (todo calculado en el celular). */
function mejorPromoSemana(rubro, monto) {
  let best = null;
  for (let k = 0; k < 7; k++) {
    const d = addDays(hoy(), k);
    for (const p of promosData.promos) {
      if (p.rubro !== rubro || !p.dias.includes(d.getDay()) || !vigente(p, d) || !zonaOk(p) || p.tipo === 'cuotas') continue;
      const ms = misMediosPara(p); if (!ms.length) continue;
      const bruto = monto * p.pct / 100, ah = p.tope ? Math.min(bruto, p.tope) : bruto;
      if (!best || ah > best.ahorro) best = { p, m: ms[0], d, ahorro: ah };
    }
  }
  return best;
}
function analisis(ps) {
  const total = ps.reduce((s, p) => s + gastoReal(p), 0), aho = ps.reduce((s, p) => s + (+p.ahorro || 0), 0);
  const agrupar = (key) => { const m = new Map(); for (const p of ps) { const k = key(p); if (!k) continue; const x = m.get(k) || { k, g: 0, a: 0, n: 0 }; x.g += gastoReal(p); x.a += +p.ahorro || 0; x.n++; m.set(k, x); } return [...m.values()].sort((x, y) => y.g - x.g); };
  const porRubro = agrupar((p) => p.rubro).map((x) => ({ ...x, nombre: rubroNombre(x.k) }));
  const porComercio = agrupar((p) => (p.comercio || '').trim()).map((x) => ({ ...x, nombre: x.k }));
  const umbral = Math.max(3000, Math.round(total * 0.02));
  const chicas = ps.filter((p) => gastoReal(p) > 0 && gastoReal(p) <= umbral);
  const hormiga = chicas.length >= 4 ? { n: chicas.length, total: chicas.reduce((s, p) => s + gastoReal(p), 0), umbral } : null;
  let potencial = 0, sinPromo = 0;
  for (const p of ps) { if (+p.ahorro > 0 || !p.rubro) continue; sinPromo++; const b = mejorPromoSemana(p.rubro, +p.monto || 0); if (b) potencial += b.ahorro; }
  const pend = state.pagos.filter((p) => !enCaja(p) && !p.cobrado && p.ahorro > 0).reduce((s, p) => s + (+p.ahorro || 0), 0);
  const i = (Number(state.perfil.inflacion) || 0) / 100;
  const cuotas3 = i > 0 ? (1 - [1, 2, 3].reduce((s, k) => s + 1 / 3 / Math.pow(1 + i, k), 0)) * 100 : 0;
  const tips = [];
  if (porRubro[0] && total) {
    const r = porRubro[0], b = mejorPromoSemana(r.k, r.g / Math.max(1, r.n));
    tips.push('Tu mayor gasto es ' + r.nombre + ': ' + plata(r.g) + ' (' + Math.round(r.g / total * 100) + '% del total).' + (b ? ' Concentrá esas compras el ' + DIAS[b.d.getDay()].toLowerCase() + ' en ' + cadenasDe(b.p.comercio)[0] + ' con ' + medioNombre(b.m) + ' (' + b.p.pct + '% ' + b.p.tipo + (b.p.tope ? ', tope ' + plata(b.p.tope) : '') + ').' : ''));
  }
  if (sinPromo && potencial > 0) tips.push('En ' + sinPromo + (sinPromo === 1 ? ' compra' : ' compras') + ' no usaste ninguna promo. Con la mejor promo de la semana para cada rubro podrías haber ahorrado cerca de ' + plata(potencial) + '.');
  if (hormiga) tips.push('Gastos hormiga: hiciste ' + hormiga.n + ' compras chicas (de hasta ' + plata(hormiga.umbral) + ') que suman ' + plata(hormiga.total) + '. Ponete un tope semanal para esos gastos y anotá en qué se van.');
  if (porComercio[0] && porComercio[0].n >= 2) tips.push('Donde más gastás es ' + porComercio[0].nombre + ': ' + plata(porComercio[0].g) + ' en ' + porComercio[0].n + ' compras. Fijate qué días tiene promo con tus medios en la pestaña Semana.');
  if (pend > 0) tips.push('Tenés ' + plata(pend) + ' en reintegros por cobrar. Revisá que lleguen y marcá «Me llegó».');
  if (cuotas3 > 0) tips.push('Con una inflación de ' + Number(state.perfil.inflacion).toLocaleString('es-AR') + '% mensual, pagar en 3 cuotas sin interés equivale a un descuento de ' + cuotas3.toLocaleString('es-AR', { maximumFractionDigits: 1 }) + '% frente al contado. Si el contado tiene más descuento que eso, conviene el contado.');
  tips.push('Antes de una compra grande, preguntale a Conviene «qué día me conviene»: muchas promos tienen tope y rinden más repartiendo las compras en la semana.');
  return { total, aho, porRubro, porComercio, hormiga, potencial, sinPromo, pend, tips };
}

/* Excel con resumen, detalle, análisis y fotos de tickets (todo se arma en el celular). */
async function exportarExcel() {
  try {
    toast('Preparando el Excel…');
    if (!window.ExcelJS) await cargarScript('lib/exceljs.min.js');
    const [a, b] = rango(); const ps = pagosEn(a, b).slice().sort((x, y) => x.fecha.localeCompare(y.fecha));
    const an = analisis(ps);
    const wb = new ExcelJS.Workbook(); wb.creator = 'Conviene'; wb.created = new Date();
    const PESOS = '"$" #,##0';
    const head = (row) => { row.font = { bold: true, color: { argb: 'FF1A1836' } }; row.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFBB94' } }; row.alignment = { vertical: 'middle' }; };
    const titulo = (ws, t) => { ws.addRow([t]).font = { bold: true, size: 14 }; ws.addRow(['Del ' + a.toLocaleDateString('es-AR') + ' al ' + b.toLocaleDateString('es-AR')]).font = { italic: true, color: { argb: 'FF6B5F7A' } }; ws.addRow([]); };

    const s1 = wb.addWorksheet('Resumen');
    titulo(s1, 'Conviene · Resumen por rubro');
    head(s1.addRow(['Rubro', 'Gasto real', 'Ahorrado', '% ahorro sobre precio lleno', 'Compras']));
    for (const r of an.porRubro) s1.addRow([r.nombre, Math.round(r.g), Math.round(r.a), r.g + r.a ? r.a / (r.g + r.a) : 0, r.n]);
    const tot = s1.addRow(['Total', Math.round(an.total), Math.round(an.aho), an.total + an.aho ? an.aho / (an.total + an.aho) : 0, ps.length]); tot.font = { bold: true };
    tot.getCell(2).numFmt = PESOS; tot.getCell(3).numFmt = PESOS; tot.getCell(4).numFmt = '0.0%';
    s1.columns = [{ width: 18 }, { width: 14, style: { numFmt: PESOS } }, { width: 14, style: { numFmt: PESOS } }, { width: 26, style: { numFmt: '0.0%' } }, { width: 10 }];

    const s2 = wb.addWorksheet('Detalle de pagos');
    const s4 = ps.some((p) => p.foto) ? wb.addWorksheet('Tickets') : null;
    titulo(s2, 'Conviene · Detalle de pagos');
    head(s2.addRow(['Fecha', 'Comercio', 'Rubro', 'Medio', 'Pagado', 'Ahorro', 'Gasto real', 'Promo', 'Reintegro', 'Ticket']));
    let fila4 = 1;
    for (const p of ps) {
      const pr = promosData.promos.find((x) => x.id === p.promoId);
      const [fy, fm, fd] = p.fecha.split('-').map(Number);
      const row = s2.addRow([new Date(Date.UTC(fy, fm - 1, fd)), p.comercio || '', rubroNombre(p.rubro), medioNombre(state.medios.find((m) => m.id === p.medioId)) || '', Math.round(+p.monto || 0), Math.round(+p.ahorro || 0), Math.round(gastoReal(p)), pr ? pctTexto(pr) + ' ' + tipoTexto(pr) + ' · ' + pr.entidad : '', !enCaja(p) && p.ahorro > 0 ? (p.cobrado ? 'Cobrado' : 'Pendiente') : '', '']);
      if (p.foto && s4) {
        let src = null; try { src = await fotos.leer(p.id); } catch (e) {}
        if (src) {
          const dim = await new Promise((ok) => { const im = new Image(); im.onload = () => ok([im.naturalWidth, im.naturalHeight]); im.onerror = () => ok([600, 900]); im.src = src; });
          const w = 320, h = Math.round(w * dim[1] / dim[0]), filas = Math.ceil(h / 20) + 2;
          const t = s4.getRow(fila4); t.getCell(1).value = p.fecha.split('-').reverse().join('/') + ' · ' + (p.comercio || rubroNombre(p.rubro)) + ' · ' + plata(p.monto); t.font = { bold: true };
          t.getCell(5).value = { text: '← Volver al detalle', hyperlink: "#'Detalle de pagos'!A" + row.number };
          const id = wb.addImage({ base64: src.replace(/^data:image\/\w+;base64,/, ''), extension: 'jpeg' });
          s4.addImage(id, { tl: { col: 0, row: fila4 }, ext: { width: w, height: h } });
          row.getCell(10).value = { text: 'Ver ticket', hyperlink: "#'Tickets'!A" + fila4 };
          row.getCell(10).font = { color: { argb: 'FF2D5BD8' }, underline: true };
          fila4 += filas + 1;
        }
      }
    }
    s2.columns = [{ width: 12, style: { numFmt: 'dd/mm/yyyy' } }, { width: 20 }, { width: 14 }, { width: 22 }, { width: 13, style: { numFmt: PESOS } }, { width: 12, style: { numFmt: PESOS } }, { width: 13, style: { numFmt: PESOS } }, { width: 30 }, { width: 11 }, { width: 12 }];
    if (s4) s4.columns = [{ width: 12 }, { width: 12 }, { width: 12 }, { width: 12 }, { width: 22 }];

    const s3 = wb.addWorksheet('Análisis y consejos');
    titulo(s3, 'Conviene · Dónde se va tu plata y cómo ahorrar');
    head(s3.addRow(['Consejos']));
    an.tips.forEach((t, k) => { const r = s3.addRow([(k + 1) + '. ' + t]); r.alignment = { wrapText: true, vertical: 'top' }; });
    s3.addRow([]);
    head(s3.addRow(['Comercio', 'Gasto real', 'Compras']));
    for (const c of an.porComercio.slice(0, 10)) s3.addRow([c.nombre, Math.round(c.g), c.n]);
    s3.addRow([]);
    if (an.hormiga) { head(s3.addRow(['Gastos hormiga'])); s3.addRow(['Compras de hasta ' + plata(an.hormiga.umbral) + ': ' + an.hormiga.n + ' compras, ' + plata(an.hormiga.total)]); }
    s3.columns = [{ width: 90 }, { width: 14, style: { numFmt: PESOS } }, { width: 10 }];
    wb.worksheets.forEach((w, k) => { w.properties.tabColor = { argb: ['FFFFBB94', 'FFF39590', 'FFDC586D', 'FF852E4E'][k % 4] }; });

    const buf = await wb.xlsx.writeBuffer();
    const blob = new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = URL.createObjectURL(blob); const l = document.createElement('a'); l.href = url; l.download = 'Conviene ' + iso(a) + ' a ' + iso(b) + '.xlsx';
    document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast('Excel listo');
  } catch (e) { console.error(e); toast('No se pudo generar el Excel.'); }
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
    '<label class="field"><span>Apodo</span><input type="text" id="fm-a" value="' + esc(m.apodo) + '" placeholder="Ej.: Visa principal, Tarjeta para el súper" maxlength="40"></label>' +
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
  '<div class="card col" data-g="cercania" style="gap:10px"><b>Cercanía</b><div class="row between"><span>Usar mi ubicación (GPS)<br><span class="tiny mute">Redondeada a ~100 m. No se guarda en ningún servidor.</span></span><button class="switch" role="switch" data-act="gpson" aria-checked="' + !!state.perfil.gps + '" aria-label="Usar mi ubicación"></button></div><span class="small mute">Buscar comercios hasta</span><div class="seg">' + [1, 2, 5].map((k) => '<button data-act="radioset" data-v="' + k + '" aria-pressed="' + (radioKm() === k) + '">' + k + ' km</button>').join('') + '</div></div>' +
  '<div class="card col" data-g="inflacion"><label class="field"><span>Inflación mensual estimada (%) para comparar cuotas sin interés</span><input type="number" step="0.1" min="0" max="50" id="a-i" value="' + esc(state.perfil.inflacion) + '"></label></div>' +
  '<div class="card col" data-g="guia" style="gap:10px"><div class="row between"><span>Mostrar la guía la primera vez</span><button class="switch" role="switch" data-act="guiaon" aria-checked="' + state.perfil.guia + '" aria-label="Mostrar la guía"></button></div><button class="btn sm ghost" data-act="guiareset">Volver a ver todas las guías</button></div>' +
  '<div class="card col" data-g="respaldo" style="gap:10px"><b>Respaldo</b><span class="small mute">Tus datos viven solo en este celular. Bajá una copia para pasarlos a otro (las fotos de tickets no se incluyen).</span><div class="row"><button class="btn sm grow" data-act="backup">Descargar copia</button><label class="btn sm ghost grow" style="cursor:pointer">Cargar copia<input type="file" accept="application/json,.json" id="a-f" class="sr"></label></div></div>' +
  '<button class="btn ghost block" data-act="borrartodo" style="color:var(--coral)">Borrar todos mis datos</button>' +
  '<p class="tiny mute" style="margin:0">Conviene no pide ni guarda números de tarjeta, claves ni datos bancarios. Las promos son públicas y se actualizan todos los días; confirmalas en tu banco antes de pagar.</p></div>';
AFTER.ajustes = () => {
  $('#a-b').addEventListener('change', (e) => { state.perfil.barrio = e.target.value.trim(); loc = null; save(); toast('Barrio guardado'); });
  $('#a-z').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; state.perfil.zona = b.dataset.z; loc = null; save(); render(); });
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
  consultar: [['[data-g=contexto]', 'Dónde y cuándo', 'Tocá la ubicación para usar el GPS o tu barrio, y el radio para buscar a 1, 2 o 5 km. Las promos cambian según el día.', 'b'], ['[data-g=atajos]', 'Atajos rápidos', 'Tocá un rubro y te respondemos al instante.', 'b'], ['[data-g=pedido]', 'Escribí tu pedido', 'Con tus palabras: «tengo que comprar leche y pañales», «cargar nafta el viernes», «qué día me conviene ir al súper», «con mercado pago». El monto es opcional.', 'b'], ['[data-g=res]', 'La mejor opción', 'Dónde ir, a cuántos metros está, con qué pagar y cuánto ahorrás. «Cómo llegar» abre Google Maps.', 't']],
  pagar: [['[data-g=modo]', 'Dos formas de cargar', 'Escribí el importe o usá la foto del ticket: sacala o elegila de la galería.', 'b'], ['[data-g=monto]', 'Importe', 'Cuánto pagaste en total.', 'b'], ['[data-g=datos]', 'Datos de la compra', 'Comercio, medio y fecha. Corregí lo que haga falta.', 'b'], ['[data-g=rubro]', 'Rubro', 'Se detecta solo. Si lo cambiás, la app aprende para la próxima.', 't'], ['[data-g=descuento]', 'Descuento', 'Elegí la promo, si el descuento fue en la caja o te lo devuelven, o cargalo a mano en $ o %.', 't'], ['[data-g=ahorro]', 'Tu ahorro', 'Calculamos el ahorro según la promo y el tope que te queda.', 't'], ['[data-g=guardar]', 'Guardar', 'Suma el pago a Mi ahorro.', 't']],
  ahorro: [['[data-g=filtro]', 'Filtrá por fecha', 'Elegí un período rápido o un rango exacto.', 'b'], ['[data-g=resumen]', 'Resumen', 'Cuánto ahorraste y gastaste, y la comparación con el período anterior.', 'b'], ['[data-g=rubros]', 'Por rubro', 'En qué gastás más y cuánto ahorrás en cada rubro.', 't'], ['[data-g=reintegros]', 'Reintegros por cobrar', 'Marcá «Me llegó» cuando el banco te devuelva la plata.', 't'], ['[data-g=consejos]', 'Consejos', 'Dónde gastás más, gastos hormiga y cómo ahorrar según tus compras.', 't'], ['[data-g=excel]', 'Exportar a Excel', 'Resumen, detalle con link a cada ticket, análisis con consejos y las fotos de los tickets.', 't']],
  medios: [['[data-g=agregar]', 'Agregar un medio', 'Sumá tarjetas, billeteras o efectivo. Solo el nombre.', 'b'], ['[data-g=wallet]', 'Tu billetera', 'Deslizá para ver tus medios y tocá uno para editarlo.', 'b'], ['[data-g=apodo]', 'Apodo', 'Ponele el nombre que quieras. Así aparece en las recomendaciones.', 't'], ['[data-g=activo]', 'Usar en recomendaciones', 'Apagalo para pausar un medio sin borrarlo.', 't']],
  ajustes: [['[data-g=cercania]', 'Cercanía', 'Activá el GPS para ver sucursales reales cerca y elegí hasta cuántos km buscar.', 'b'], ['[data-g=zona]', 'Tu zona', 'Tu barrio se usa para buscar en Google Maps. La zona filtra promos de Provincia.', 'b'], ['[data-g=inflacion]', 'Inflación', 'Sirve para saber cuánto ganás pagando en cuotas sin interés.', 'b'], ['[data-g=respaldo]', 'Respaldo', 'Bajá una copia de tus datos para no perderlos si cambiás de celular.', 't']]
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
    'calc-promo': () => { closeSheet(); ui.consulta = { texto: '', rubro: b.dataset.rubro, comercio: cadenasDe(b.dataset.com)[0], monto: 0, fecha: hoy(), listo: true }; },
    atajo: () => { const c0 = ui.consulta || {}; consultar({ texto: '', rubro: b.dataset.r, comercio: '', monto: parseMonto($('#c-m')?.value) || c0.monto || 0, fecha: hoy(), semana: false, medios: [], listo: true }); },
    versemana: () => consultar({ ...(ui.consulta || {}), semana: true }),
    verdia: () => { window.scrollTo(0, 0); consultar({ ...(ui.consulta || {}), semana: false, fecha: fromIso(b.dataset.f) }); },
    ubic: () => sheet('<div class="col"><div class="row between"><h2 style="font-size:22px">¿Dónde buscamos?</h2><button class="icon-btn" data-close aria-label="Cerrar">×</button></div>' +
      '<button class="btn block" data-act="gpsahora">Usar mi ubicación (GPS)</button><span class="tiny mute">Se usa redondeada a unos 100 m, solo para buscar sucursales cerca. No se guarda en ningún servidor.</span>' +
      '<a class="btn ghost block" href="#ajustes" data-close>Usar mi barrio' + (state.perfil.barrio ? ' (' + esc(state.perfil.barrio) + ')' : '') + '</a></div>'),
    gpsahora: async () => { closeSheet(); toast('Buscando tu ubicación…'); const l = await ubicacion(true); if (l) { toast('Listo, usamos tu ubicación'); if (ruta() === 'consultar') render(); } },
    radio: () => { const op = [1, 2, 5]; state.perfil.radio = op[(op.indexOf(radioKm()) + 1) % op.length]; save(); const c = ui.consulta; render(); toast('Buscando hasta ' + radioKm() + ' km'); },
    yapague: () => {
      const c2 = ui.consulta || {}; const pr = promosData.promos.find((x) => x.id === b.dataset.id); const ah = +b.dataset.a || 0;
      const caja = pr ? pr.tipo === 'descuento' : true;
      const monto = c2.monto ? Math.round(caja ? c2.monto - ah : c2.monto) : '';
      ui.pago = { ...nuevoPago(), monto: monto ? String(monto) : '', comercio: pr ? cadenasDe(pr.comercio)[0] : '', rubro: c2.rubro || '', medioId: b.dataset.m, fecha: iso(c2.fecha || hoy()), promoId: b.dataset.id, auto: !!c2.rubro, enCaja: caja };
      go('pagar');
    },
    pmodo: () => { ui.pago.modo = b.dataset.v; guardarBorrador(); render(); },
    fotoclick: () => { if (ui.pago) { ui.pago.esperandoFoto = true; guardarBorrador(); } },
    encaja: () => { ui.pago.enCaja = b.dataset.v === '1'; $$('[data-act=encaja]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); pagoRes(); },
    descmodo: () => { ui.pago.descModo = b.dataset.v; $$('[data-act=descmodo]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); pagoRes(); },
    prubro: () => {
      const p = ui.pago; p.rubro = b.dataset.v; p.auto = false; p.promoId = undefined;
      $$('[data-act=prubro]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const t = $('#p-rubtxt'); if (t) t.textContent = 'Elegiste el rubro'; pagoPromos();
    },
    nuevorubro: () => sheet('<form class="col" id="nr"><h2 style="font-size:22px">Crear rubro</h2><label class="field"><span>Nombre</span><input type="text" id="nr-n" maxlength="24" placeholder="Ej.: Mascotas"></label><button class="btn block">Crear</button></form>', (el) => {
      $('#nr', el).addEventListener('submit', (ev) => { ev.preventDefault(); const n = $('#nr-n', el).value.trim(); if (!n) return; const id = 'c-' + uid(); state.rubrosCustom.push({ id, n }); ui.pago.rubro = id; ui.pago.auto = false; save(); closeSheet(); render(); });
    }),
    guardarpago: async () => {
      const p = ui.pago; const monto = parseMonto($('#p-monto').value);
      if (!monto) { toast('Escribí el importe'); $('#p-monto').focus(); return; }
      if (!p.rubro) { toast('Elegí un rubro'); return; }
      p.comercio = $('#p-com').value.trim();
      const det = (() => { const c = norm(p.comercio); return c ? (interpretar(p.comercio).rubro || '') : ''; })();
      if (p.comercio && p.rubro !== det) state.aprendizaje[norm(p.comercio)] = p.rubro;
      const id = uid();
      let foto = false;
      if (p.foto && p.guardaFoto) { try { await fotos.guardar(id, p.foto); foto = true; } catch (e) { toast('No se pudo guardar la foto en este celular'); } }
      state.pagos.push({ id, fecha: $('#p-fecha').value || iso(hoy()), comercio: p.comercio, rubro: p.rubro, monto, ahorro: Math.round(p.ahorro || 0), medioId: $('#p-medio').value, promoId: p.promoId || '', enCaja: p.enCaja !== false, reintegro: p.enCaja === false && p.ahorro > 0, cobrado: false, foto });
      save(); ui.pago = null; try { sessionStorage.removeItem(DRAFT); } catch (e) {} toast('Pago guardado'); go('ahorro');
    },
    nuevopago: () => { ui.pago = null; try { sessionStorage.removeItem(DRAFT); } catch (e) {} },
    filtro: () => { ui.filtro = b.dataset.v; render(); },
    cobrado: () => { const p = state.pagos.find((x) => x.id === b.dataset.id); if (p) { p.cobrado = true; save(); render(); toast('¡Bien! Reintegro cobrado'); } },
    verticket: async () => { let src = null; try { src = await fotos.leer(b.dataset.id); } catch (e) {} sheet('<div class="col"><div class="row between"><h2 style="font-size:20px">Foto del ticket</h2><button class="icon-btn" data-close aria-label="Cerrar">×</button></div>' + (src ? '<img alt="Foto del ticket" style="width:100%;border-radius:12px" src="' + esc(src) + '">' : '<p class="mute">No encontramos la foto en este celular.</p>') + '</div>'); },
    borrarpago: () => sheet('<div class="col"><h2 style="font-size:20px">¿Borrar este pago?</h2><p class="mute" style="margin:0">Se borra también la foto del ticket, si la guardaste. No se puede deshacer.</p><div class="row"><button class="btn ghost grow" data-close>Cancelar</button><button class="btn grow" id="ok-b">Borrar</button></div></div>', (el) => { $('#ok-b', el).addEventListener('click', () => { state.pagos = state.pagos.filter((x) => x.id !== b.dataset.id); fotos.borrar(b.dataset.id).catch(() => {}); save(); closeSheet(); render(); }); }),
    gpson: async () => { if (state.perfil.gps) { state.perfil.gps = false; loc = null; save(); render(); } else { const l = await ubicacion(true); if (!l) toast('No pudimos activar la ubicación'); render(); } },
    radioset: () => { state.perfil.radio = +b.dataset.v; save(); render(); },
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
    borrartodo: () => sheet('<div class="col"><h2 style="font-size:20px">¿Borrar todos tus datos?</h2><p class="mute" style="margin:0">Se borran tus medios, pagos, fotos de tickets y ajustes de este celular. No se puede deshacer.</p><div class="row"><button class="btn ghost grow" data-close>Cancelar</button><button class="btn grow" id="ok-t">Borrar todo</button></div></div>', (el) => { $('#ok-t', el).addEventListener('click', () => { state = structuredClone(BASE); save(); try { indexedDB.deleteDatabase('conviene'); sessionStorage.removeItem(DRAFT); } catch (e) {} closeSheet(); go('hoy'); render(); }); })
  };
  S[a] && S[a]();
});

/* ---------- Inicio ---------- */
window.addEventListener('hashchange', render);
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
cargarPromos().then(render);
render();
})();
