# Sitio Carpas Jaivanni

Sitio de producción, construido sobre el design system de `../design-system/`.
Vite + React 18 + Three.js.

```bash
npm run dev       # http://localhost:5173
npm run build     # dist/
npm run check     # verifica la geometría de la carpa 3D
npm run assets    # regenera public/assets/ desde el archivo fotográfico
npm run gallery   # procesa las 466 fotos de /galeria
npm run normalmap # recalcula el relieve de la lona
npm run heroes    # regenera los heroes (uno por página)
npm run logos     # normaliza los logos de clientes
npm run responsive # plan de comprobación por ancho de pantalla
```

## Qué cambió respecto al prototipo

El UI kit del design system es un prototipo: React vía Babel en el navegador,
globales en `window`, y una prop `mobile` para simular los dos anchos. Esto es la
versión de producción de lo mismo.

| Prototipo | Producción |
|---|---|
| `window.CarpasJaivanni…` | módulos ES con imports reales |
| prop `mobile` | CSS responsive mobile-first en `app.css` |
| Babel en el navegador | build de Vite, 246 KB (72 KB gzip) |
| una vista con botonera | rutas reales (`/servicios`, `/casos`…), 404 incluido |
| Lucide por CDN | `lucide-react`, con el trazo de marca forzado |
| JPG originales de 2 MB | WebP en dos anchos + `srcset` |
| `PlanFigure` en SVG | carpa 3D paramétrica, con el SVG como respaldo |

## La carpa 3D

Es el motivo de plano técnico llevado a tres dimensiones, y es **geometría
generada, no un modelo descargado**. `src/three/tentGeometry.js` toma dos números
en metros y devuelve los miembros estructurales: pórticos cada 5 m, vigas de
alero y cumbrera, correas, y el perímetro de seguridad punteado a 1,5 m.

Eso importa por una razón concreta: lo que el visitante gira es la carpa que se le
cotizaría. El configurador de `/servicios` mueve el modelo con el deslizador —
20 personas dibujan el pabellón de 6 × 12, 200 dibujan el estructural de 10 × 30 —
y de ahí pasa los datos al cotizador sin volver a preguntarlos.

La aritmética está cubierta por `npm run check`, que valida las cuatro medidas del
catálogo: número de miembros, separación de pórticos, que ningún vértice se escape
de la envolvente y que el perímetro cierre.

**Rendimiento.** Three.js son 843 KB y la mayoría de las visitas decide antes de
llegar al modelo, así que va en un chunk aparte que sólo se descarga cuando el
panel está por entrar en pantalla. Si no hay WebGL, o si la escena falla, se
dibuja la planta 2D del design system: no es un fallback degradado, es el plano
del que el modelo es una vista.

**Movimiento.** El giro automático se detiene con `prefers-reduced-motion` y en
cuanto el visitante toma el modelo con el mouse. Sin bounce, sin parallax, sin
scroll-jacking — el sistema de diseño los prohíbe.

## La ficha técnica

La marca promete "recibe el plano antes de firmar". El configurador emite ese
documento: una hoja A4 con la planta acotada, trece especificaciones, las notas
técnicas y el pie con razón social y RUT. Se imprime o se guarda como PDF desde
el botón, antes de que nadie haya pedido un teléfono.

Para un comprador municipal o portuario eso no es un detalle: es el documento que
tiene que adjuntar a la solicitud de permiso, y poder emitirlo en un clic es la
diferencia entre un proveedor y un contratista.

Va dibujada en SVG y no en WebGL a propósito: el vector imprime a la resolución
de la impresora y sobrevive a una fotocopia, mientras que un canvas sale como
captura de pantalla o, en varios navegadores, como recuadro en blanco.

La regla de impresión usa `visibility` en vez de `display`: ocultar los ancestros
con `display:none` se llevaría la ficha con ellos, mientras que `visibility` se
hereda pero se puede revertir en el elemento — así se imprime exactamente una
cosa, sin importar qué tan anidada esté.

## Cobertura: Santiago, no sólo el Litoral

La primera versión decía "Litoral Central" en cada página, lo que subvaloraba la
empresa en una región entera. La cobertura real es **Santiago predominante + la
Región de Valparaíso completa**, y el archivo 2023 incluso incluye un montaje en
Marchihue (O'Higgins).

Está modelado como zonas en `ZONAS` (`src/data/site.js`), no como una lista plana
de comunas, para que la página pueda decir "Santiago" primero sin perder los
nombres costeros, que son los que cargan las referencias institucionales.

La promesa vieja de "visita técnica sin costo entre Algarrobo y Santo Domingo" ya
no calza con el área real, así que quedó como `[[CONFIRMAR: radio de visita
técnica sin costo]]` en vez de inventar un radio nuevo.

## El archivo completo

`npm run gallery` procesa las 2.243 fotografías originales y publica **466** en
`/galeria`: las 299 de las carpetas por cliente de 2023 —cada una con nombre,
comuna y año reales— más las 167 de la selección propia del cliente.

Van agrupadas por cliente, con 8 de vista previa y el resto tras un clic. Dos
renditions por foto (360 px para la grilla, 1200 px para el visor), todo diferido:
el visitante descarga las que mira, no el conjunto. Son 130 MB en disco y unos
pocos cientos de KB por visita.

La página va en un chunk aparte (59 KB) porque su índice de 466 entradas no tiene
por qué pagarlo quien nunca la abre.

## Todas las imágenes se amplían

Hay un solo visor para el sitio entero (`src/lib/lightbox.jsx`). Antes sólo la
grilla de casos ampliaba, lo que enseñaba que las imágenes no son clicables y
después se contradecía a sí mismo en una página.

Ahora la galería, las tarjetas de caso y las bandas de fotos usan el mismo:
clic o Enter para abrir, flechas y swipe para moverse, Esc para salir, foco
atrapado en el diálogo y devuelto a la miniatura al cerrar.

## El catálogo, dibujado en vez de tabulado

Esto era una tabla: seis columnas de texto sobre blanco, donde "10 × 15 m" y
"10 × 30 m" se ven igual de grandes porque tienen los mismos caracteres. Lo único
que un comprador necesita de un catálogo —cuánto más grande es la siguiente— era
justo lo que la tabla no podía mostrar.

Ahora cada carpa se dibuja como huella **a una misma escala**, con la mayor
fantasma de fondo como referencia constante. La de 10 × 30 se ve el doble que la
de 10 × 15 antes de que nadie lea una cifra, y seleccionar una tarjeta maneja el
modelo 3D al lado.

## Pantallas

Medido en el navegador a los anchos reales, no supuesto. `npm run responsive`
imprime el plan de comprobación.

| | 390 | 768 | 1024 | 1440 | 1920 |
|---|---|---|---|---|---|
| Desborde horizontal | 0 | 0 | 0 | 0 | 0 |
| Titular del hero | 30 px | 34 px | 38 px | 44 px | 44 px |
| Columnas del catálogo | 2 (+1 ancho) | 3 | 3 | 5 | 5 |
| Columnas del footer | 1 | 2 | 2 | 5 | 5 |
| Modelo 3D en el hero | — | — | sí | sí | sí |
| Objetivos bajo 40 px | 0 | 0 | 0 | 0 | 0 |

Tres defectos reales que la vista no atrapaba:

- **155 px de desborde a 1024 px.** El footer usaba
  `repeat(4, minmax(max-content, auto))`: ese piso mantiene los encabezados en
  una línea de base común, pero impide encoger las columnas, y a 1024 las cinco
  no cabían. Las cinco columnas ahora sólo aparecen desde 1200.
- **Enlaces del footer de 21 px de alto.** El `padding: 0` del botón venía
  después del spread y pisaba el `paddingBlock`. Ahora 45 px.
- **La quinta tarjeta del catálogo quedaba huérfana** en una segunda fila. En dos
  columnas ocupa el ancho completo; desde 680 px la grilla pasa a tres.

## Los cuatro principios, aplicados

- **Contraste.** El titular del hero bajó de 64 a 44 px. No es menos contraste:
  el contraste que importa es el del CTA coral, y un titular que ocupaba el 100%
  del alto del hero competía con él y tapaba la fotografía. Coral sigue reservado
  a la acción primaria; ni un enlace ni un ícono decorativo lo usan.
- **Repetición.** El carrusel de clientes es el mismo componente en Inicio y en
  Casos. Todas las secciones pasan por `SectionHeading` (numeral + filete +
  título). Las tarjetas comparten dos tratamientos de sombra, no siete —
  verificado contando `box-shadow` distintos en el DOM.
- **Alineación.** Medido: todos los bloques de sección arrancan en un mismo eje
  izquierdo. Header, contenido y footer cuelgan del mismo contenedor de 1280 px
  con el mismo relleno de 24 px.
- **Proximidad.** Relleno de sección uniforme (172,8 px) frente a separaciones
  internas de 8 a 24 px, de modo que el salto entre secciones siempre es mayor
  que cualquier salto dentro de una. Los enlaces del footer ganaron área tocable
  con relleno y margen negativo: más grandes al tacto, igual de juntos a la vista.

## Auditoría y correcciones

Sobre el DOM ya renderizado, no sobre el código. Encontró y se corrigió:

| Defecto | Antes | Ahora |
|---|---|---|
| Línea de las notas de la ficha | 102 caracteres | 67 |
| Nota de la tabla de catálogo | 167 caracteres | 72 |
| Tarjetas de público en `/nosotros` | una columna a ancho completo, 171 caracteres | dos columnas, 79 |
| Contraste del pie del modelo en fondo oscuro | 2,32:1 | corregido |
| Alto de los enlaces del nav | 28 px | 48 px |

**La unidad `ch` miente.** Es el ancho del dígito cero, y en Montserrat el cero es
~15% más ancho que la letra promedio: una columna de `78ch` rinde 102 caracteres
reales, no 78. Por eso la medida está en `--measure` (em, calibrado contra texto
medido) y no en `ch`. Afectaba a todos los `max-width` heredados del design system.

## Imágenes

`npm run assets` convierte el archivo original a WebP en 800 y 1600 px, y de paso
aplica la rotación EXIF que varias fotos traían sin aplicar (el problema marcado
como caveat 4 en el design system). **100,5 MB → 20,2 MB, 80% menos.**

Todo pasa por `<Photo>`, que emite `srcset` y siempre declara `width`/`height`:
la estabilidad visual (CLS) es el factor técnico más correlacionado con la
conversión de formularios en este rubro (r = 0,305).

## El selector de piso

El sitio repite en cada página que **el anclaje cambia según el terreno**, y
hasta ahora el modelo 3D mostraba siempre hormigón. Ahora el configurador tiene
los cuatro pisos reales —pasto, arena, pavimento, tierra—, cada uno con su
textura en el modelo y, en la misma pantalla, qué implica para el montaje:

| Piso | Anclaje |
|---|---|
| Pasto | Estaca larga, si abajo hay tierra y no relleno |
| Arena | Contrapesos por superficie; la estaca no toma |
| Pavimento | Lastre sobre losa, sin perforar |
| Tierra | Estaca, con nivelación si hay pendiente |

La elección viaja a la ficha técnica imprimible y al cotizador. La muestra del
botón usa **la misma textura que el modelo**, no un color aproximado: si el botón
dice arena y el 3D dibuja otra cosa, el selector deja de informar y pasa a
decorar.

## Secciones sin imagen: ninguna

Medido recorriendo el DOM de las siete páginas y contando secciones de fondo
claro sin `img`, `canvas` ni `svg`. Había dos:

- **«Dos públicos» en Nosotros** — 694 px de dos tarjetas de texto con un ícono.
  El argumento de la página es que la misma empresa monta para un puerto y para
  un matrimonio, y eso se demuestra mostrando las dos cosas, no enumerándolas.
  Cada columna lleva ahora su fotografía con pie.
- **El cierre de Casos** — 316 px de blanco con un titular y un botón, en la
  única parte de una página que acaba de mostrar treinta montajes. Ahora es una
  banda a dos columnas con fotografía.

## Qué se generó con IA, y qué no

Cinco texturas de material para el modelo 3D, con Higgsfield (FLUX.2, 1 crédito
cada una — 5 de 210 gastados):

- `texture/lona.webp` — el tejido de la membrana.
- `texture/piso-pavimento.webp` — losa de hormigón con juntas de dilatación.
- `texture/piso-pasto.webp`, `piso-arena.webp`, `piso-tierra.webp` — los otros
  tres terrenos sobre los que se monta.

Son **muestras de material**, no afirmaciones sobre un trabajo hecho.

`texture/lona-normal.webp` NO se generó: se calcula con
`npm run normalmap`, tomando el gradiente Sobel del tejido. Los modelos de imagen
son malos justo en eso — producen algo azul y plausible cuyos canales no codifican
gradientes reales, así que la luz queda mal. Calculado, las costuras de la lona
atrapan la luz como membrana tensada.

Ninguna fotografía del sitio es generada. El sistema de diseño lo prohíbe de forma
explícita y la razón es comercial, no estética: la honestidad documental es lo que
sostiene la franja de clientes (DP World, la Armada, la Municipalidad). Una sola
imagen de stock o generada destruye esa credibilidad ante el comprador que importa,
que es un supervisor portuario o un funcionario municipal.

## Pendientes

- **Los 12 datos `[[CONFIRMAR]]`** están todos en `src/data/site.js`. Teléfono,
  WhatsApp, correo, razón social, RUT, inventario real de carpas, capacidades,
  rangos de precio, testimonios, certificaciones de viento e impermeabilidad,
  plazo de reserva y política de reprogramación. **El sitio no se publica sin
  ellos**, y el diseño los muestra a propósito en vez de inventar cifras.
- **El formulario no tiene backend.** `Cotizador` simula el envío; falta el
  endpoint.
- **`santamaria-2` es vertical.** El design system la usa como hero porque en el
  proyecto remoto es uno de los pocos encuadres horizontales; la copia que se
  derivó del archivo local es vertical, así que el recorte del hero queda apretado.
  Conviene elegir a mano un encuadre horizontal del mismo cliente.
- **Consentimiento de imagen.** Las fotos portuarias y municipales casi seguro
  requieren autorización escrita antes de publicarse.
- **Fuentes desde el CDN de Google.** Autoalojar Montserrat y Libre Baskerville
  antes de producción. Y el display real es ITC New Baskerville, con licencia;
  Libre Baskerville es sustituto.

## Estructura

```
src/
  data/site.js        todos los textos y cifras, incluidos los [[CONFIRMAR]]
  router.jsx          History API, ~50 líneas, con foco al <main> al navegar
  app.css             layout responsive (los componentes traen su propio estilo)
  lib/                Photo (srcset), Icon (Lucide con trazo de marca), motion
  chrome/Chrome.jsx   header, footer, hero, bandas, lightbox, FAB
  components/         los primitivos del design system, sin tocar
  pages/              las cinco páginas + 404
  three/              tentGeometry (puro) · TentScene (r3f) · Model (carga diferida)
```
