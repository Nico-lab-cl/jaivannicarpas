/* Genera, después de `vite build`, todo lo que un buscador necesita y que un
   SPA no produce solo:

     dist/<ruta>/index.html   un HTML real por URL, con su título, su
                              descripción y su canonical propios
     dist/404.html            respaldo para hosts estáticos
     dist/sitemap.xml
     dist/robots.txt

   POR QUÉ UN HTML POR RUTA
   ------------------------
   Vite construye un solo index.html. Servido en /servicios, /casos y /galeria,
   las seis páginas comparten título, descripción y canonical — y un buscador
   que no ejecute JavaScript ve seis copias del mismo documento. Google
   normalmente sí renderiza, pero lo hace en una segunda pasada, días después, y
   el resto (Bing, WhatsApp, LinkedIn, Slack, los previsualizadores de enlaces)
   casi nunca. Con un archivo por ruta, cada URL responde con sus propios
   metadatos en el primer byte.

   Esto NO es prerender: no ejecuta ningún componente y no escribe contenido en
   el <body>. Sólo reescribe el <head>. Es deliberado — el sitio usa
   `matchMedia`, `IntersectionObserver` y WebGL en el árbol de componentes, y
   renderizarlo en Node exigiría guardas en todas partes a cambio de un riesgo
   de romper la página que no compensa. El HTML que se sirve queda idéntico al
   que ya funciona; lo único que cambia es la cabeza.

   Efecto secundario útil: como /servicios/index.html existe de verdad, el sitio
   funciona en GitHub Pages y en cualquier host estático sin reglas de reescritura. */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGES, RUTAS_EXTRA, SEO, SITIO, CONTACTO } from '../src/data/site.js';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(raiz, 'dist');

const base = SITIO.url.replace(/\/$/, '');
const rutas = [...PAGES, ...RUTAS_EXTRA];

/* La URL absoluta de una ruta, siempre con barra final. Hay que elegir una
   forma y usar siempre la misma, porque /servicios y /servicios/ son URLs
   distintas para un buscador — pero la forma no se elige al gusto: la decide
   el servidor. El `html_handling: "auto-trailing-slash"` del wrangler.jsonc
   sirve /servicios/ y responde 307 a /servicios, así que la URL final es la
   que lleva barra.
   Sin la barra, el canonical de cada página apuntaba a una dirección que
   redirige de vuelta a ella misma, y las seis entradas del sitemap eran
   redirecciones en vez de páginas. Google las resuelve igual, pero ignora el
   canonical — justo lo que este guión existe para que no pase. */
const urlDe = (ruta) => (ruta === '/' ? `${base}/` : `${base}${ruta}/`);

if (!fs.existsSync(path.join(dist, 'index.html'))) {
  console.error('No hay dist/index.html. Ejecute `vite build` antes que esto.');
  process.exit(1);
}

const plantilla = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

/* Reemplaza el contenido de una etiqueta que ya existe en la plantilla. Si no
   existe, avisa en vez de fallar en silencio: significa que alguien la sacó de
   index.html y la página quedaría sin ese metadato sin que nadie se entere. */
const faltantes = new Set();

function fijar(html, descripcion, patron, reemplazo) {
  if (!patron.test(html)) {
    faltantes.add(descripcion);
    return html;
  }
  return html.replace(patron, reemplazo);
}

const escapar = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function paginaPara(id, ruta) {
  const meta = SEO[id];
  if (!meta) throw new Error(`Falta SEO['${id}'] en src/data/site.js`);

  const url = urlDe(ruta);
  const titulo = escapar(meta.titulo);
  const desc = escapar(meta.descripcion);

  /* Primero el dominio, en todas partes y de una sola pasada: canonical,
     og:url, og:image y los tres campos absolutos del JSON-LD. Antes esto se
     hacía etiqueta por etiqueta, y og:image y el JSON-LD quedaban fuera — al
     cambiar de dominio seguían apuntando al anterior sin que nada avisara. */
  let html = plantilla.replaceAll('__SITIO__', base);

  html = fijar(html, '<title>', /<title>[\s\S]*?<\/title>/, `<title>${titulo}</title>`);
  html = fijar(html, 'meta description',
    /<meta name="description" content="[\s\S]*?" \/>/,
    `<meta name="description" content="${desc}" />`);
  html = fijar(html, 'canonical',
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${url}" />`);
  html = fijar(html, 'og:url',
    /<meta property="og:url" content="[^"]*" \/>/,
    `<meta property="og:url" content="${url}" />`);
  html = fijar(html, 'og:title',
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${titulo}" />`);
  html = fijar(html, 'og:description',
    /<meta property="og:description" content="[\s\S]*?" \/>/,
    `<meta property="og:description" content="${desc}" />`);

  /* El JSON-LD de LocalBusiness describe la empresa, no la página, así que se
     deja igual en todas. Lo que sí cambia por ruta es la miga de pan, que es lo
     que Google usa para mostrar «jaivannicarpas.cl › servicios» en vez de la
     URL cruda en el resultado de búsqueda. */
  if (ruta !== '/') {
    const miga = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${base}/` },
        { '@type': 'ListItem', position: 2, name: rutas.find((p) => p.path === ruta).label, item: url },
      ],
    };
    html = html.replace(
      '</head>',
      `  <script type="application/ld+json">\n${JSON.stringify(miga, null, 2)}\n    </script>\n  </head>`
    );
  }

  /* Si sobrevivió un marcador, algo se escribió mal en index.html. Vale más que
     la construcción falle a publicar una etiqueta con "__SITIO__" dentro. */
  if (html.includes('__SITIO__')) {
    throw new Error(`Quedaron marcadores __SITIO__ sin sustituir en la ruta ${ruta}`);
  }

  return html;
}

/* --- un archivo por ruta --------------------------------------------------- */
let escritos = 0;
for (const { id, path: ruta } of rutas) {
  const html = paginaPara(id, ruta);
  const destino = ruta === '/' ? path.join(dist, 'index.html') : path.join(dist, ruta, 'index.html');
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.writeFileSync(destino, html);
  escritos++;
}

/* --- 404 -------------------------------------------------------------------
   GitHub Pages sirve 404.html cuando no encuentra un archivo, así que dejarle
   la misma aplicación hace que cualquier URL desconocida cargue el sitio y el
   router muestre su propia página de "no existe". Sin esto, una URL mal escrita
   devuelve la página de error de GitHub, que no se parece en nada al sitio. */
fs.writeFileSync(path.join(dist, '404.html'), paginaPara('home', '/'));

/* --- sitemap ---------------------------------------------------------------
   Se genera de PAGES para que no pueda quedar desfasado: una página nueva
   aparece en el sitemap por el solo hecho de existir en el router. */
const hoy = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${rutas
  .map(({ id, path: ruta }) => {
    const meta = SEO[id] || {};
    return `  <url>
    <loc>${urlDe(ruta)}</loc>
    <lastmod>${hoy}</lastmod>
    <changefreq>${meta.cambios || 'monthly'}</changefreq>
    <priority>${meta.prioridad || '0.5'}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);

/* --- robots ----------------------------------------------------------------
   Todo abierto. No hay panel de administración ni área privada que esconder, y
   un Disallow de más es la forma más común de sacarse el sitio de Google sin
   darse cuenta. Lo único que se bloquea son los parámetros de campaña, para que
   la misma página no se indexe varias veces por venir de un anuncio. */
const robots = `# Carpas Jaivanni
User-agent: *
Allow: /
Disallow: /*?utm_
Disallow: /*?fbclid

Sitemap: ${base}/sitemap.xml
`;
fs.writeFileSync(path.join(dist, 'robots.txt'), robots);

/* --- informe --------------------------------------------------------------- */
console.log(`SEO: ${escritos} rutas, sitemap.xml, robots.txt y 404.html en dist/`);
console.log(`     dominio: ${base}`);

if (faltantes.size) {
  console.warn(
    `\n  AVISO: no se encontraron estas etiquetas en index.html y quedaron sin\n` +
    `  reescribir, así que todas las rutas comparten su valor:\n` +
    [...faltantes].map((f) => `    - ${f}`).join('\n')
  );
}

/* Un canonical apuntando a un dominio equivocado le dice a Google que la página
   buena está en otra parte. Vale la pena que se vea al construir. */
console.log('     dominio aplicado a canonical, og:url, og:image y JSON-LD');

if (String(CONTACTO.telefono).includes('CONFIRMAR')) {
  console.warn('\n  AVISO: CONTACTO.telefono todavía es un marcador de posición.');
}
