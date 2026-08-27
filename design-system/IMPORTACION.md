# Importación del design system — notas locales

Bajado desde el proyecto de Claude Design **"Carpas Jaivanni Design System"**
(`04f8ab47-9efd-42c3-8f57-b133ec8a76f9`) el 26-08-2026, vía el MCP `claude_design`.

## Cómo verlo

```bash
node design-system/serve.mjs
```

Y abrir `http://localhost:4321/ui_kits/sitio-web/index.html`. La píldora inferior cambia entre
las siete vistas y entre escritorio / móvil 390px.

Tiene que ser por `http://`, no abriendo el archivo directo: Babel standalone descarga los `.jsx`
por XHR y `file://` lo bloquea.

## Qué se importó tal cual

- `tokens/` (8 archivos) y `styles.css` — íntegros.
- `components/` — los 16 fuentes `.jsx` (17 componentes; `BentoCard.jsx` exporta dos).
- `ui_kits/sitio-web/` — `index.html` y los 9 `.jsx`: shell, cinco páginas y las dos superficies
  documentadas.
- `readme.md`, `SKILL.md`, `_ds_manifest.json`.

## Qué se reconstruyó localmente, y por qué

### `_ds_bundle.js` — regenerado, no descargado

El proyecto remoto lo publica ya compilado. Acá se genera desde los fuentes con
`node build-bundle.mjs`, para que el bundle y el código legible no se separen nunca: si editas un
`.jsx`, vuelves a correr el script.

Los componentes están escritos como módulos ES (`import React` + `export function`). La página los
carga con React como global UMD y sin module loader, así que el script quita el import y la
palabra `export`, y envuelve todo en un IIFE que publica
`window.CarpasJaivanniDesignSystem_04f8ab`.

### `assets/` — re-derivado del archivo original

Las imágenes no se pueden traer por el MCP (payload binario), así que `build-assets.sh` las saca
de tu propio archivo:

- **Logos:** copiados directo de `JAIVANNI LOGO/`. Son los archivos reales de marca.
  Una excepción: `Ji_color.png` no existe en tamaño completo en esa carpeta, así que se usó
  `thumbnail_Ji_color.png`. **Conviene reemplazarlo por el original a resolución completa.**
- **Fotos:** el proyecto remoto tiene una selección a mano de 46 fotos sacadas de las carpetas
  por cliente de `2023/`. Ese recorte exacto no se puede recuperar, así que el script toma las
  primeras N fotos de **la misma carpeta del mismo cliente**. Cliente, comuna y año quedan
  correctos; el fotograma puntual puede diferir del que eligió el diseño. Cambia cualquiera a
  mano libremente — nada depende de cuál sea.

Para rehacerlas: `bash build-assets.sh`.

## Pendientes conocidos

| Tema | Estado |
|---|---|
| **Peso de las fotos** | ~100 MB, originales de teléfono a resolución completa. Sirve para preview local; para producción hay que redimensionar y comprimir. |
| **`guidelines/*.card.html`** | Las 17 fichas de especímenes siguen sólo en el proyecto remoto. Son documentación visual; el sitio no las necesita para funcionar. |
| **`components/*/*.d.ts` y `*.prompt.md`** | Los contratos de props y las notas de uso siguen sólo en remoto. Los props se leen igual del `.jsx`. |
| **`components/*/*.card.html`** | Las 6 fichas de componentes, ídem. |
| **`_ds_manifest.json` → `tokens[]`** | Queda vacío a propósito: es un índice plano de las custom properties, derivable de `tokens/*.css`, y la app de Design lo regenera al publicar. Nada del UI kit lo lee. |
| **`uploads/jaivanni_manual.pdf`** | No se copió: ya lo tienes en la raíz del proyecto y en `JAIVANNI LOGO/`. |

## Verificación hecha

Las siete vistas renderizan sin errores, con 0 imágenes rotas:

| Vista | H1 | Imágenes |
|---|---|---|
| Inicio | Su evento sigue en pie, llueva o sople. | 25 |
| Servicios | Seis servicios que casi siempre se contratan juntos | 9 |
| Casos | La misma empresa que monta para un puerto… | 39 |
| Nosotros | Empezamos rigiendo para puertos… | 10 |
| Contacto | Dos maneras de llegar a nosotros… | 8 |
| Configurador | Vea qué carpa le corresponde… | 2 |
| Errores | Seis estados, diseñados | 3 |

## Sincronizar de vuelta

El MCP `claude_design` también escribe. Para subir cambios locales al proyecto remoto hay que
pasar por `finalize_plan` (que pide aprobación explícita) antes de `write_files`. Nada se ha
subido: esta importación fue sólo de lectura.
