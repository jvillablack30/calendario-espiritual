// Guarda el calendario en el teléfono la primera vez que se abre. Las 366 fotos las guarda index.html en la caché "fotos-1".
// Al cambiar cualquier archivo, sube el número de VERSION para que los teléfonos reciban lo nuevo.
// Si se reemplaza la foto de algún día, hay que cambiar también "fotos-1" aquí y en index.html.
const VERSION = 'calendario-2', FOTOS = 'fotos-1';
const ARCHIVOS = ['./', 'index.html', 'creditos.html', 'dias.js', 'manifest.webmanifest', 'iconos/icono-180.png', 'iconos/icono-192.png', 'iconos/icono-512.png',
  'letras/alegreya-latin-400-normal.woff2', 'letras/alegreya-latin-700-normal.woff2', 'letras/alegreya-latin-400-italic.woff2', 'letras/alegreya-sans-latin-400-normal.woff2', 'letras/alegreya-sans-latin-700-normal.woff2',
  ...Array.from({ length: 12 }, (_, m) => `fotos/mes-${String(m + 1).padStart(2, '0')}.webp`)];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS.map(a => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== VERSION && n !== FOTOS && /^(calendario|fotos)-/.test(n)).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).catch(() => e.request.mode === 'navigate' ? caches.match('./') : Response.error())));
});
