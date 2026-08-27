# Carpas Jaivanni — sitio web

Sitio de **Inversiones Bauzá Tapia Limitada** (RUT 78.496.341-1), arriendo de
carpas estructurales y producción de eventos en Santiago y la Región de
Valparaíso.

Vite + React 18. El modelo 3D es geometría generada por código a partir de las
medidas reales del catálogo, no un modelo importado.

---

## Poner a andar

```bash
cd sitio
npm install
npm run dev
```

Construir para producción:

```bash
cd sitio
npm run build
```

`build` corre dos cosas: `vite build` y después `scripts/build-seo.mjs`, que es
lo que produce el HTML por ruta, el sitemap y el robots. Nunca construya con
`vite build` a secas para publicar: el sitio funcionaría, pero las seis páginas
saldrían compartiendo título y canonical.

---

## ANTES DE PUBLICAR

Pendientes antes de salir a producción.

**1. ~~El dominio~~ — resuelto.** Es **jaivannicarpas.cl**, ya aplicado. Está
escrito una sola vez de verdad, en `SITIO.url` dentro de `sitio/src/data/site.js`;
`index.html` sólo lleva un marcador que el script de construcción sustituye. De
ahí salen los canonical, el sitemap, el robots, `og:image` y el JSON-LD.

Si algún día se muda, se cambia esa línea y se reconstruye **antes** de pedir
indexación: un canonical que apunta a un dominio que no responde le dice a Google
que la página buena está en otra parte.

**2. El catálogo de carpas es inventado.** `CATALOGO_PRELIMINAR = true` en
`site.js` mantiene un aviso ámbar visible en el sitio mientras sea así. Las
medidas, capacidades y rangos de inversión son marcadores de posición hasta que
Jaivanni entregue los datos reales. Publicar cifras inventadas sin ese aviso
sería publicidad engañosa (Ley 19.496).

**3. Marcadores `[[CONFIRMAR]]`.** Quedan repartidos en `site.js` y en el texto:

```bash
grep -rn "CONFIRMAR" sitio/src
```

Cubren comunas exactas de la RM, radio de visita técnica sin costo,
certificaciones de viento y estanqueidad, plazo de reserva, política de cambio
de fecha y el endpoint del formulario.

**Autorización de logos.** Los ocho logos institucionales del carrusel se
publican por decisión del cliente. Conviene tener la autorización escrita de cada
institución — el emblema de la Armada está además regulado. Para retirar uno
basta borrar su campo `logo` en `CLIENTES`; la tarjeta cae sola al nombre
compuesto.

---

## Despliegue (Cloudflare)

El repositorio está conectado a Cloudflare por GitHub: cada push a `main`
despliega solo.

**No hace falta configurar nada en el panel.** El único campo que importa es
*Deploy command*, que ya viene con `npx wrangler deploy`. El resto lo define
`wrangler.jsonc`, incluida la construcción.

Eso es deliberado. Al principio el build vivía en el campo *Build command* del
panel, y el sitio se publicó dos veces en blanco porque ese campo estaba vacío:
Cloudflare subía `sitio/` tal cual, cuyo `index.html` carga `/src/main.jsx`, y
el navegador no sabe ejecutar JSX. `sitio/dist/` no está versionado a propósito
—así lo publicado nunca queda desfasado del código—, de modo que si nadie
construye, no hay nada que subir. Con `build.command` dentro de
`wrangler.jsonc`, el repositorio se despliega solo y no hay un campo que alguien
pueda vaciar y volver a romper el sitio sin que se note.

Se puede reproducir el despliegue entero clonando el repositorio en limpio y
corriendo el mismo comando que corre Cloudflare:

```bash
git clone https://github.com/Nico-lab-cl/jaivannicarpas.git
cd jaivannicarpas && npm run build
```

`wrangler.jsonc` define lo demás: `sitio/dist` como directorio de assets,
`auto-trailing-slash` para que `/servicios` sirva `/servicios/index.html`, y
`404-page` para que una URL inexistente devuelva el 404 real. **No lo cambie a
`single-page-application`**: eso reescribiría todas las rutas a la portada y las
siete páginas volverían a compartir metadatos, que es justo lo que
`build-seo.mjs` existe para evitar.

`sitio/public/_headers` fija el cacheo: eterno sólo para los bundles con hash en
el nombre, treinta días para las fotografías (que no llevan hash) y revalidación
siempre para el HTML.

---

## SEO

Lo que hay y dónde vive:

| Qué | Dónde |
|---|---|
| Título y descripción por ruta | `SEO` en `sitio/src/data/site.js` |
| Dominio (canonical, sitemap, OG) | `SITIO.url`, mismo archivo |
| Un HTML real por URL | lo genera `sitio/scripts/build-seo.mjs` |
| `sitemap.xml`, `robots.txt`, `404.html` | el mismo script, a `dist/` |
| JSON-LD `LocalBusiness` | `sitio/index.html` |
| JSON-LD `BreadcrumbList` | inyectado por ruta al construir |
| Metadatos en navegación interna | `aplicarMeta()` en `sitio/src/router.jsx` |

El sitemap se genera desde `PAGES`, así que una página nueva aparece en él por el
solo hecho de existir en el router; no hay una lista que mantener aparte.

Esto **no** es prerender. El script sólo reescribe el `<head>`: no ejecuta
componentes ni escribe contenido en el `<body>`. Es deliberado — el sitio usa
`matchMedia`, `IntersectionObserver` y WebGL, y renderizarlo en Node exigiría
guardas por todas partes a cambio de un riesgo de romper la página que no
compensa. Si algún día el contenido tiene que estar en el HTML servido, el paso
siguiente es Vite SSG, no parchar este script.

### Después de publicar

1. Verificar el dominio en Google Search Console y enviar `/sitemap.xml`.
2. Probar una URL con la prueba de resultados enriquecidos de Google, para
   confirmar que `LocalBusiness` y `BreadcrumbList` se leen bien.
3. Crear la ficha de Google Business Profile: para una empresa local que se busca
   por comuna, pesa más que casi todo lo demás de esta lista.

---

## Imágenes

`sitio/public/assets/` está versionado: quien clone el repositorio tiene el sitio
completo y funcionando. Son 466 fotografías en dos tamaños, unos 154 MB.

Los **originales de cámara no están** en el repositorio (6,4 GB, ver
`.gitignore`). Sólo hacen falta para volver a generar las imágenes:

```bash
cd sitio
npm run gallery    # galería, dos tamaños por foto
npm run heroes     # una cabecera por página
npm run logos      # logos de clientes, normalizados por área
npm run normalmap  # mapa de normales de la lona, derivado por Sobel
```

Si esos comandos fallan por rutas inexistentes, es esto: faltan las carpetas de
originales, no está roto el script.

---

## Verificación

```bash
cd sitio
npm run check        # geometría del modelo 3D contra las medidas del catálogo
npm run responsive   # desbordes horizontales y áreas táctiles por breakpoint
```

---

## Estructura

```
sitio/                  la página
  src/data/site.js      única fuente de todo dato: contacto, catálogo,
                        zonas, clientes, SEO, dominio
  src/three/            geometría procedural del modelo 3D
  src/lib/              movimiento, fotografía, lightbox, divulgación progresiva
  scripts/              procesamiento de imágenes y generación de SEO
  public/assets/        imágenes ya procesadas (versionadas)

design-system/          sistema de diseño importado desde Claude Design
                        (sólo el código; los JPEG originales no se versionan)
```

## Accesibilidad y rendimiento

Decisiones que conviene no deshacer sin querer:

- Todo se revela con animación de entrada, nunca al salir, y hay un temporizador
  de respaldo de 600 ms: si `IntersectionObserver` no dispara, el contenido
  aparece igual en vez de quedar en blanco.
- `useNearViewport` tiene cuatro caminos de detección porque los tres primeros se
  pueden suspender juntos. Sin el cuarto, el modelo 3D se quedaba cargando.
- En móvil el texto largo va tras un control por grupo, nunca uno por elemento:
  cuatro botones seguidos ocupan casi lo mismo que el texto que esconden.
- El texto oculto en móvil sigue en el HTML, así que los buscadores lo ven
  completo.
