import React from 'react';
import { PAGES, RUTAS_EXTRA, SEO, SITIO } from './data/site.js';

/* El nav principal muestra PAGES; el router resuelve además las rutas que sólo
   viven en el footer, como la política de privacidad. */
const TODAS = [...PAGES, ...RUTAS_EXTRA];

/* A five-page brochure site does not need a routing library. This is the whole
   router: real URLs via the History API (so pages are linkable, shareable and
   indexable), back/forward through popstate, and — the part usually forgotten —
   focus moved to the new <main> on navigation, so a keyboard or screen-reader
   visitor is not silently left at the top of a page that already changed. */

const RouterContext = React.createContext(null);

/**
 * Pone en el documento el título, la descripción y el canonical de una ruta.
 *
 * Cada archivo HTML servido ya trae los suyos correctos —los escribe
 * `build-seo.mjs` al construir—, así que esto no existe para el primer render.
 * Existe para la navegación del lado del cliente: al pasar de /servicios a
 * /casos no se pide HTML nuevo, y sin esto el documento se queda con el título
 * y el canonical de la página anterior. Eso lo ve cualquiera que comparta el
 * enlace, y lo ve un buscador que renderice el sitio navegando.
 */
function aplicarMeta(id) {
  const meta = SEO[id];
  if (!meta) return;
  document.title = meta.titulo;

  /* Crea la etiqueta si no está. No debería faltar ninguna —el HTML servido las
     trae— pero una página abierta desde un archivo suelto o un HTML recortado
     por una extensión no debe dejar el título de la ruta anterior pegado. */
  const fijar = (sel, atributo, nombre) => {
    let el = document.head.querySelector(sel);
    if (!el) {
      el = document.createElement(atributo === 'name' || atributo === 'property' ? 'meta' : 'link');
      el.setAttribute(atributo, nombre);
      document.head.appendChild(el);
    }
    return el;
  };

  fijar('meta[name="description"]', 'name', 'description')
    .setAttribute('content', meta.descripcion);

  const ruta = (TODAS.find((p) => p.id === id) || {}).path || '/';
  const url = SITIO.url + (ruta === '/' ? '/' : ruta);

  fijar('link[rel="canonical"]', 'rel', 'canonical').setAttribute('href', url);

  /* og:url y og:title siguen al canonical: si alguien comparte desde una ruta
     interna, la tarjeta debe describir esa página y no la portada. */
  const ogUrl = document.head.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute('content', url);
  const ogTit = document.head.querySelector('meta[property="og:title"]');
  if (ogTit) ogTit.setAttribute('content', meta.titulo);
  const ogDes = document.head.querySelector('meta[property="og:description"]');
  if (ogDes) ogDes.setAttribute('content', meta.descripcion);
}

const idFromPath = (path) => {
  const hit = TODAS.find((p) => p.path === path);
  return hit ? hit.id : path === '' || path === '/' ? 'home' : '404';
};
const pathFromId = (id) => (TODAS.find((p) => p.id === id) || {}).path || '/';

export function RouterProvider({ children }) {
  const [page, setPage] = React.useState(() => idFromPath(window.location.pathname));
  const mainRef = React.useRef(null);
  const first = React.useRef(true);

  React.useEffect(() => {
    const onPop = () => setPage(idFromPath(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const go = React.useCallback((id, { replace = false } = {}) => {
    const path = pathFromId(id);
    if (window.location.pathname !== path) {
      window.history[replace ? 'replaceState' : 'pushState']({}, '', path);
    }
    setPage(id);
    window.scrollTo(0, 0);
  }, []);

  /* Skip the very first render: moving focus on load would steal it from the
     browser's own restoration and read the page title twice. */
  React.useEffect(() => {
    if (first.current) { first.current = false; return; }
    mainRef.current?.focus();
    aplicarMeta(page);
  }, [page]);

  const value = React.useMemo(() => ({ page, go, mainRef }), [page, go]);
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  const ctx = React.useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used inside <RouterProvider>');
  return ctx;
}
