/* Academia Iceberg · service worker (generado por herramientas/generar_app.py — no editar a mano) */
const VERSION = '__VERSION__';
const FILES = __FILES__;            // ruta relativa → huella del contenido
const CACHE = 'academia-' + VERSION;
const BASE = new URL('./', self.location).pathname;   // /iceberg-proyecto/
const keyOf = (p) => BASE + p + '?__h=' + FILES[p];

function rutaDe(url) {
  const u = new URL(url);
  if (u.origin !== self.location.origin || !u.pathname.startsWith(BASE)) return null;
  let p = decodeURIComponent(u.pathname.slice(BASE.length));
  if (p === '' || p.endsWith('/')) p += 'index.html';
  return Object.prototype.hasOwnProperty.call(FILES, p) ? p : null;
}
async function avisar(msg) {
  const cs = await self.clients.matchAll({ includeUncontrolled: true });
  cs.forEach(c => c.postMessage(msg));
}
self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const lista = Object.keys(FILES);
    // primero lo liviano, al final los videos
    lista.sort((a, b) => (/\.(mp4|webm)$/.test(a) ? 1 : 0) - (/\.(mp4|webm)$/.test(b) ? 1 : 0));
    let hechos = 0, fallos = 0;
    const cola = lista.slice();
    async function trabajador() {
      while (cola.length) {
        const p = cola.shift(), k = keyOf(p);
        try {
          let r = await caches.match(k);                 // ya estaba en una versión anterior: se reutiliza
          if (!r) {
            r = await fetch(BASE + p, { cache: 'reload' });
            if (!r.ok) throw new Error(r.status);
          }
          await cache.put(k, r);
        } catch (err) { fallos++; }
        hechos++;
        if (hechos % 5 === 0 || hechos === lista.length) avisar({ tipo: 'progreso', hechos, total: lista.length, fallos, version: VERSION });
      }
    }
    await Promise.all([trabajador(), trabajador(), trabajador(), trabajador()]);
    if (!self.registration.active) self.skipWaiting();   // primera instalación: se activa de una vez
  })());
});
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('academia-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
    avisar({ tipo: 'activa', version: VERSION });
  })());
});
self.addEventListener('message', (e) => {
  if (e.data === 'ACTUALIZAR') self.skipWaiting();
  if (e.data === 'VERSION' && e.source) e.source.postMessage({ tipo: 'version', version: VERSION });
});
async function conRango(req, res) {
  const rango = req.headers.get('range');
  if (!rango) return res;
  const buf = await res.arrayBuffer(), total = buf.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(rango) || [];
  let ini = m[1] ? parseInt(m[1], 10) : 0, fin = m[2] ? parseInt(m[2], 10) : total - 1;
  if (!m[1] && m[2]) { ini = total - parseInt(m[2], 10); fin = total - 1; }
  fin = Math.min(fin, total - 1);
  return new Response(buf.slice(ini, fin + 1), { status: 206, headers: {
    'Content-Type': res.headers.get('Content-Type') || 'video/mp4', 'Content-Range': `bytes ${ini}-${fin}/${total}`,
    'Content-Length': String(fin - ini + 1), 'Accept-Ranges': 'bytes' } });
}
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // Material de formularios (infografías en Drive y portadas de YouTube): se guarda al verlo para usar sin señal
  const h = new URL(req.url).hostname;
  if (h === 'lh3.googleusercontent.com' || h === 'i.ytimg.com') {
    e.respondWith((async () => {
      const c = await caches.open('material-academia');
      const r = await c.match(req.url);
      if (r) return r;
      try { const n = await fetch(req); if (n.ok || n.type === 'opaque') c.put(req.url, n.clone()); return n; }
      catch (err) { return new Response('', { status: 504 }); }
    })());
    return;
  }
  const p = rutaDe(req.url);
  if (!p) return;                                     // fuera de la Academia: red normal
  e.respondWith((async () => {
    const k = keyOf(p);
    let r = await caches.match(k);
    if (!r) {
      try {
        r = await fetch(BASE + p);
        if (r.ok) { const c = await caches.open(CACHE); c.put(k, r.clone()); }
      } catch (err) {
        return new Response('<h1 style="font-family:sans-serif">Sin señal</h1><p style="font-family:sans-serif">Esta página aún no está guardada en el equipo. Ábrela una vez con señal.</p>', { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
      }
    }
    return conRango(req, r);
  })());
});
// Envío en segundo plano (Android/Chrome): evaluaciones guardadas en IndexedDB
function idb() {
  return new Promise((ok, mal) => { const r = indexedDB.open('academia', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('cola', { keyPath: 'id' });
    r.onsuccess = () => ok(r.result); r.onerror = () => mal(r.error); });
}
async function enviarCola() {
  const db = await idb();
  const items = await new Promise((ok) => { const t = db.transaction('cola').objectStore('cola').getAll(); t.onsuccess = () => ok(t.result || []); });
  for (const it of items) {
    try {
      const r = await fetch(it._url, { method: 'POST', body: JSON.stringify(it.datos) });
      const j = await r.json();
      if (j && j.ok) await new Promise((ok) => { const t = db.transaction('cola', 'readwrite'); t.objectStore('cola').delete(it.id); t.oncomplete = ok; });
    } catch (err) { throw err; }                      // sin señal: el sistema reintenta luego
  }
}
self.addEventListener('sync', (e) => { if (e.tag === 'envios-academia') e.waitUntil(enviarCola()); });
