# Carpas Jaivanni — Design System

Carpas Jaivanni rents **structural and event tents** across the **Litoral Central of Chile**
(Región de Valparaíso): Algarrobo, El Quisco, El Tabo, Cartagena, Santo Domingo, San Antonio,
Tunquén, Leyda, Placilla, Santa María del Mar, Las Vertientes.

The company's competitive position — and the axis this whole system is built around — is a
crossover almost nobody in the Chilean market communicates: **the same company that rigs for a
port and a municipality rigs the wedding.** Technical solvency, applied to a social event.

## Who it sells to

| Segment | Real clients on file | What they need to see |
|---|---|---|
| **Port / industrial** | DP World, EPSA (Empresa Portuaria San Antonio), STI Puerto San Antonio, Cementos San Juan, Copagua | Structural safety, assembly without stopping operations, compliance |
| **Public / institutional** | Municipalidad de San Antonio, DIDECO Cartagena, Capitanía de la Armada de Chile (Algarrobo), Estadio Algarrobo, Paseo Borde Costero Norte, Banco Central | Formality, invoicing, deadlines, tender experience |
| **Education** | Instituto del Puerto, CFT, Colegio Carlos Alessandri, Colegio Pukalán, Colegio Nueva Providencia | Capacity by headcount, an immovable fixed date |
| **Social / weddings** | Weddings in Tunquén and Santo Domingo, Viña Leyda (installing there **since 2015**), Fundo Leyda, Huertos de Chile, condominiums, birthdays | Aesthetics, how it looks inside, protection from rain and wind |

## Products in this system

There is **one digital product**: the Carpas Jaivanni website. It is a conversion surface, not a
catalogue — a single repeated objective (a qualified quote request) with two routes into it: a
three-step qualified form for B2B/institutional buyers, and a floating WhatsApp button for the
fast residential path. The UI kit under `ui_kits/sitio-web/` recreates it as five navigable pages
— Inicio, Servicios, Casos, Nosotros, Contacto — plus two documented surfaces (the size
configurator and the six error-recovery states).

Both audiences share one site rather than splitting into two. On **Servicios** the B2B/B2C
difference is a toggle that rewrites one line per service card; on **Casos** it is a segment
filter; on **Nosotros** it is two columns of the same standard. Splitting the brand in two would
cost the crossover argument, which is the only thing the competition cannot copy.

## Sources

| Source | Path / link | What was taken from it |
|---|---|---|
| Brand manual | `uploads/jaivanni_manual.pdf` (also `../JAIVANNI LOGO/jaivanni_manual.pdf`) | *Manual de Normas Gráficas, Imagen Gráfica Carpas Jaivanni, v1.0, noviembre 2019*, 15 pages, by Enzo Núñez M. / NÚCLEO. Colour, typography, logo construction grid, autonomy area, minimum sizes, reversibility, correct/incorrect uses |
| Design brief | `../PROMPT-CLAUDE-DESIGN-JAIVANNI.md` | The full design specification: token values, component inventory, page structure, error states, acceptance criteria. **This file is the ground truth for everything the manual does not cover.** |
| Conversion research | `../CONTEXTO-CRO-JAIVANNI.md` | Distilled from a NotebookLM notebook, "UX Design for Conversion and Error Recovery", 84 sources — https://notebooklm.google.com/notebook/4840a0f6-174c-4c5a-be75-125b3ccae716 · MECLABS, Fogg B=MAP, LIFT/WiderFunnel, Unbounce, HubSpot, CXL, Portent, NN/g. Plus a benchmark of tent-rental sites in Chile, LATAM, USA and the UK |
| Logo files | `../JAIVANNI LOGO/` | `Jm_color.png`, `Jm_blanco.png`, `Jm_negro.png`, `Ji_*.png` (the reduction icon). Copied into `assets/logo/` |
| Photography | `../Mejores Fotos/`, `../Panorámico_/`, `../Fotos/`, `../2022/`, `../2023/` | ~2,243 real operational photos. The **`2023/` folder is organised one directory per client**, which is what makes the case gallery real: DP World, Capitanía de la Armada (Algarrobo), Municipalidad de San Antonio, DIDECO Cartagena, Cementos San Juan, Instituto CFT, Viña Leyda, Fundo Leyda, Huertos de Chile, Santa María del Mar, Tunquén, Cata de Vinos Plaza de las Flores, Inauguración Paseo Borde Costero Norte, Pista de Baile Algarrobo. 46 photos in `assets/photos/`, named by client |

## A note on the manual's first page

Page 3 of the PDF says the manual defines the mark "QUINTA VERGARA PARQUE". That is a template
leftover from the designer's own file; every other page, the running header, and the colour and
type specifications are Carpas Jaivanni's. Treat the Quinta Vergara mention as an error.

---

# Content fundamentals

All copy is **Chilean Spanish, formal register (usted), never tú.** This is not a stylistic
preference: the buyer is often a municipal official, a port supervisor or a school principal, and
half the sale is looking like a company that files paperwork correctly.

**Person.** The company speaks as *nosotros*; the client is *usted*. Buttons and form
confirmations flip to **first person from the client's side** — "Obtener **mi** cotización sin
costo", not "Obtenga su cotización". First-person CTA copy lifts click-through by up to 90%, and
the shift also makes the button read as the visitor's decision rather than the company's demand.

**Concreteness over adjectives.** Every claim carries a number, a place name or a client name.

- Yes: "Visita técnica sin costo entre Algarrobo y Santo Domingo."
- Yes: "Las mismas carpas que montamos para DP World, la Armada y la Municipalidad de San Antonio."
- No: "Soluciones integrales para eventos inolvidables."
- No: "Amplia experiencia en el rubro."

**Name the problem honestly.** The brand's voice is that of the person who has actually been on
site at 6am: "La fecha no se mueve, el viento del litoral sí." "Quien no vio el terreno lo
descubre el día del montaje, con usted mirando." It is plain, slightly blunt, never folksy and
never salesy.

**Error and system messages never blame and always carry the fix.**

- Yes: "El teléfono necesita 9 dígitos, sin el +56"
- Yes: "Fue un problema nuestro, no suyo. Todo lo que escribió sigue abajo, intacto."
- No: "Teléfono inválido." · "Ha ocurrido un error inesperado." · "Campo obligatorio."

**Success states state what happens next and when.** "Recibimos su solicitud. Le respondemos hoy
antes de las 19:00 con una propuesta y un plano de montaje." Never a bare "¡Gracias!".

**Questions are written the way clients ask them**, not the way a catalogue would title them:
"¿Sirve sobre pasto, arena o pavimento?" rather than "Superficies compatibles".

**Casing.** Sentence case everywhere in headings and body. Uppercase is reserved for the 13px
eyebrow labels, where it carries 0.16em tracking. No Title Case On Headings, and no ALL CAPS
sentences.

**Numbers.** Metric, with the comma as decimal separator ("1,5 m"), spaces in measurements
("10 × 20 m", with the multiplication sign, not an x). Tabular numerals in tables and specs.

**Emoji: never.** Not in the UI, not in the copy, not as icons. The positioning is technical;
an emoji undoes it faster than anything else on this page.

**Unknown data stays visibly unknown.** Anywhere a real figure is missing, the copy carries a
literal `[[CONFIRMAR: …]]` marker — headcounts, phone numbers, RUT, prices, testimonials,
certifications. Inventing a plausible number, or a plausible quote from a municipal official,
is the single fastest way to lose a client's trust in the design. The list of what is still
missing is in section 14 of `../PROMPT-CLAUDE-DESIGN-JAIVANNI.md`.

---

# Visual foundations

## Colour

Two brand colours, and only two. **Grafito `#373A36`** (Pantone 369 C) and **coral `#EA6852`**
(Pantone 7416 C). A cool neutral ramp is derived from the grafito; one green, one amber and one
red exist strictly for system states.

**The single most important rule in this system: coral belongs to the primary action and nothing
else.** Not links, not decorative icons, not headline words, not underlines. A coral link
competing with a coral button is conversion anti-pattern number one — the CTA stops reading as
the one thing to click. The only sanctioned exceptions are 13px section numbers in `--jv-coral-ink`
and the pale `--jv-coral-wash` behind a field in error.

**Contrast.** White on `#EA6852` measures 3.16:1, which clears WCAG only as large text. So the
operating rule is: the resting coral button carries white text at 19px/600 or larger; a smaller
coral button darkens to `#C64A34` (4.71:1). The brand colour itself is never altered at rest —
only hover, active and small-text variants shift. This is specimen-carded in
`guidelines/color-contrast.card.html`.

## Type

**Display: ITC New Baskerville Std Bold** — substituted here by **Libre Baskerville 700** (see
Caveats). H1 through H3 only. **Everything else: Montserrat** (300/400/500/600) — H4 down through
body, UI, forms, buttons, tables, per the manual's explicit instruction that all web text is
Montserrat.

The serif/sans contrast is deliberate and load-bearing: classical craft over modern operation.
Setting body copy in Baskerville dissolves it, which is why `--type-body` and everything below
H4 point at the sans stack.

Fluid scale via `clamp()`, 390px → 1440px: H1 40→68, H2 30→44, H3 22→28, body 16→17, micro 14,
nano 13. Line height 1.15 on display, 1.6 on body. Letter spacing −0.01em on display, +0.16em on
uppercase eyebrows.

## Spacing, grid and layout

Strict 4px scale: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128. Twelve columns, `gap: 16px`,
`padding: 24px`, container capped at 1280px. Bento tiers are span 6 / row-span 2 (tier 1), span 3
(tiers 2 and 3) — one tier-1 tile per grid, because large tiles draw roughly 2.6× the fixation
time regardless of position, which makes tile scale the attention control.

**Mobile is the design, desktop is the adaptation.** The mobile/desktop conversion gap in this
sector is about 32%. Touch targets are never below 48px, with 8px minimum separation.

Fixed elements: the header is sticky with a translucent white background and a 10px backdrop
blur, gaining a soft shadow once the page scrolls; the WhatsApp FAB is fixed bottom-right at 56px.
Those two are the only fixed things on the page — no sticky CTA bars, no scroll-triggered
overlays, no cookie-wall theatre.

**Header and footer share one container.** Both hang off the same `max-width: 1280px` and the
same 24px inline padding, so the logo, the nav, the page content and the footer's first column
all land on one left edge on every page. The footer is a CSS grid
(`minmax(220px,1fr) repeat(4,minmax(0,auto))`), not flex-wrap, so its columns keep a shared
baseline instead of reflowing differently per page.

## Backgrounds and imagery

Three background treatments, no more: white, `--surface-sunken` (#F7F7F6) for alternating
sections, and grafito for the dark sections. **No gradient backgrounds** as decoration; the only
gradient in the system is a functional protection scrim over hero photography
(`linear-gradient(to right, rgba(34,36,31,.9), rgba(34,36,31,.62))`) so white text stays legible.

Photography is **documentary phone photography**, and the design does not pretend otherwise: the
archive is overwhelmingly portrait 2268×4032 phone stills, variable light, flat skies, some with
misapplied EXIF rotation. Treatment: tight decisive crops favouring the rigged interior, the
anchoring detail, the structure, and the crew in branded jackets; `saturate(.85)` at rest to
unify mismatched skies, lifting to full saturation and a 1.03 scale on hover; a grafito overlay
where text sits on top. Colour temperature reads cool-neutral, never warm-filtered, never black
and white, no grain. **No stock photography, ever** — the documentary honesty is the asset, and
one stock image destroys the credibility that the client-name strip builds.

**Because the source is portrait, galleries are portrait.** Case cards use `--ratio-portrait`
(3/4) and sit four across rather than three, which shows the tents standing instead of cropping
them into landscape letterboxes. Only genuinely landscape frames (`santamaria-2.jpg`, the
panoramics) go in heroes and full-bleed bands.

**Imagery gets real presence, not thumbnails.** Two devices carry it: `PhotoBand` — a full-bleed
edge-to-edge strip of 5–7 photos, 2px gutters, on a grafito ground, breaking out of the 1280px
container on purpose; and `Lightbox` — a grafito zoom view with arrow-key and Esc navigation,
opened by clicking any case card. A 2,200-photo archive is the company's single strongest asset,
so the site is built to spend it.

Every image container locks `aspect-ratio` and declares `width`/`height`. Visual stability (CLS)
is the technical factor most correlated with form conversion (r = 0.305), well ahead of
interaction latency (FID r = 0.015).

## The plan-drawing motif

The manual includes an *outline* version of the mark for cutting plotters and laser engraving.
That technical register is the system's one decorative device, used honestly: **1px hairlines,
dashed safety perimeters, dimension ticks with metric labels, dashed structural bays, square
corners, no fills.** It appears as the rule under every section heading, as the plan figure in
the configurator, and as the illustration for the four assembly steps. It is the visual
translation of "we are the company that hands you an assembly drawing".

Explicitly banned: generic event iconography (champagne glasses, confetti, balloons), fashionable
gradients, glassmorphism, coloured diffuse shadows, hero carousels.

## Corners, borders, elevation

Radii: **0** on technical lines, **4px** on inputs, buttons, chips and tags, **24px** on bento
tiles, `999px` on the FAB alone. Cards are defined by a 1px hairline inset ring
(`inset 0 0 0 1px var(--border-hairline)`), not by a shadow — flat, sober, drawn. Only two
shadows exist, both neutral-tinted: `--shadow-raised` for a floating panel and `--shadow-float`
for the FAB. Fields carry their state as an inset ring: 1px grafito-300 at rest, 1px grafito-500
when filled, 2px grafito-900 on focus, 2px danger on error.

Transparency and blur are used in exactly two places: the sticky header (94% white + 8px blur)
and the photo overlays. Nowhere else.

## Motion and interaction states

Durations 120–320ms, `cubic-bezier(.2,0,.2,1)`. Hover micro-interactions in the 150–300ms band
are worth 5–12% CTR, which is the whole reason motion exists here. No bounce, no spring, no
parallax, no scroll-jacking. `prefers-reduced-motion` collapses every duration to 1ms and skips
the scroll reveals outright.

The kit ships three motion primitives in `ui_kits/sitio-web/Chrome.jsx`:

- **`Reveal`** — fade from 0 plus a 16px rise, 420ms `ease-out`, fired once by an
  `IntersectionObserver` and never reversed on exit. Entrance only, so scrolling back up is calm.
- **`RevealGroup`** — the same, staggered 60–90ms across siblings. Used on card grids and step
  lists so a row reads left to right instead of appearing as a block.
- **`DrawRule`** — a 1px coral line that draws itself left to right over 720ms. The plan-drawing
  motif, animated. Used sparingly: once per page at most.

Beyond those, motion is confined to state: nav underlines grow from the left, the sticky header
gains a shadow past 8px of scroll, accordion and mobile-menu panels animate `max-height`, and
cards lift 2px with a darkening ring on hover.

- **Hover** darkens rather than lightens or fades: coral `#EA6852` → `#D8543D`; secondary buttons
  pick up a grafito-100 fill; links thicken their underline from 1px to 2px and drop to
  grafito-500.
- **Press** darkens one step further (`#C64A34`). Nothing scales or shrinks.
- **Focus** is always visible: a 2px grafito-900 outline at 2px offset. `outline: none` without a
  replacement is not permitted anywhere.
- **Disabled** is grafito-300 fill with grafito-500 text — visibly inert, never just faded.

---

# Iconography

**Jaivanni has no icon set of its own.** The provided sources contain the logo files and 2,243
photographs; there is no icon font, no SVG sprite, and no PNG icon set anywhere in the archive.

**Substitution, flagged:** the system uses **Lucide** from CDN, forced into the brand's register.
The `Icon` component overrides Lucide's defaults to `stroke-width: 1.5`, `stroke-linecap: square`
and `stroke-linejoin: miter`, and never fills. Lucide's own rounded terminals would soften the
plan-drawing language, so the override is not cosmetic.

```html
<script src="https://cdn.jsdelivr.net/npm/lucide@0.469.0/dist/umd/lucide.min.js"></script>
```

```jsx
<Icon name="ruler" size={24} />
```

**Approved vocabulary** — measurement, weather, site and paperwork:
`ruler` · `wind` · `cloud-rain` · `hard-hat` · `map-pin` · `calendar-check` · `calendar-x` ·
`file-text` · `anchor` · `layout-grid` · `truck` · `users` · `shield-check` · `phone` ·
`message-circle` · `triangle-alert`.

**Banned vocabulary:** anything from the generic events-industry set — champagne glasses,
confetti, balloons, party hats, sparkles. They contradict the technical positioning that the
entire site is built to establish.

**Emoji are never used as icons.** Neither are Unicode symbols dressed up as glyphs, with one
exception: the trailing `→` on the primary button, which is a typographic arrow and part of the
CTA specification (directional icons on buttons lift CTR 10–15%).

**Logo assets** live in `assets/logo/` — the real files from the brand folder, so they can be
sized precisely against the 70px minimum. Six variants: `Jm_color`, `Jm_blanco`, `Jm_negro`
(full lockup) and `Ji_color`, `Ji_blanco`, `Ji_negro` (the reduction icon). Never retype the
wordmark; never place the colour lockup directly on a photograph.

---

# Index

## Root

| File | What it is |
|---|---|
| `styles.css` | The single entry point consumers link. `@import` lines only |
| `readme.md` | This document |
| `SKILL.md` | Agent Skills manifest, for use in Claude Code |
| `_ds_bundle.js` | Generated. The compiled component namespace — see `build-bundle.mjs` |
| `_ds_manifest.json` | Component / card / starting-point index |
| `build-bundle.mjs` | Regenerates `_ds_bundle.js` from `components/` |
| `build-assets.sh` | Repopulates `assets/` from the photo archive |
| `serve.mjs` | Zero-dependency static server for the UI kit |

## Tokens — `tokens/`

`fonts.css` (webfont loading + the Baskerville substitution note) · `colors.css` ·
`typography.css` · `spacing.css` · `shape.css` (radii, borders, elevation) · `motion.css` ·
`layout.css` (grid, bento tiers, aspect ratios, breakpoints) · `base.css` (element defaults,
link colours).

## Components

**`components/actions/`** — `Button`, `WhatsAppFab`
**`components/brand/`** — `Logo`, `Icon`
**`components/forms/`** — `Field`, `Select`, `StepIndicator`
**`components/feedback/`** — `Alert`
**`components/layout/`** — `BentoCard`, `BentoGrid`, `SectionHeading`, `PlanFigure`
**`components/content/`** — `SpecTable`, `CaseCard`, `Testimonial`, `TrustStrip`, `FaqItem`

**Intentional additions** beyond the design brief, both listed because they have no explicit
counterpart in it:

- **`Icon`** — a wrapper is needed to force Lucide into the brand's 1.5px square-terminal stroke;
  without it, every consumer re-specifies the override and half of them forget.
- **`Logo`** — the brief states the logo rules as prose (70px minimum, 3X autonomy, no colour
  lockup on photography). A component enforces them instead of trusting each page to remember.

## UI kit — `ui_kits/sitio-web/`

`index.html` (interactive router, seven views, desktop / 390px mobile toggle).

**Shell:** `Chrome.jsx` — `Header` (sticky, active-page underline, mobile menu), `Footer`
(four link columns wired to the router), `Page` (the wrapper every view goes through, which is
what guarantees the alignment), `PageHero`, `Section`, `StepRow`, the `PhotoBand` /
`Lightbox` imagery devices, and the `Reveal` / `RevealGroup` / `DrawRule` motion primitives.

**Pages:** `Home.jsx` · `Servicios.jsx` (six services, each with a real installation photo, plus
a B2B/B2C toggle) · `Casos.jsx` (**30 real installations across 14 client folders**, segment
filter, click-to-zoom) · `Nosotros.jsx` (figures, four working rules, coverage, the two
audiences) · `Contacto.jsx` (three channels, the embedded quote form, ten FAQs).

**Documented surfaces:** `Cotizador.jsx` (the three-step form, reused inside Contacto) ·
`Configurador.jsx` · `EstadosError.jsx` · `README.md`.

## Assets — `assets/`

`logo/` — six real brand files.
`photos/` — 46 documentary photos. **Named by client** so a designer can pick by case:
`dpworld-*`, `cementos-*`, `armada-*`, `bordecostero-*`, `municipalidad-*`, `dideco-*`, `cft-*`,
`tunquen-*`, `santamaria-*`, `huertos-*`, `leyda-*`, `fundoleyda-*`, `cata-*`, `pista-*`, plus
the `pano-1–4` panoramics and the `evento-1–10` general set.

---

# Caveats

1. **ITC New Baskerville Std Bold is substituted by Libre Baskerville 700.** ITC New Baskerville
   is a licensed Linotype face with no webfont here. Every display line in this system renders in
   Libre Baskerville. It is close in structure but not identical — the real face is narrower and
   has sharper serifs. Send the licensed `.woff2` files to swap them into `tokens/fonts.css`.
2. **Montserrat and Libre Baskerville load from the Google Fonts CDN**, not from local binaries.
   Self-host both before production.
3. **Lucide substitutes for a non-existent icon set** (see Iconography).
4. **The photo set is a 46-image sample of 2,243.** They were chosen from the per-client `2023/`
   folders without knowing which clients have granted image consent, and none is crop-corrected
   for EXIF rotation. Confirm consent per client and re-crop before publication — the port and
   municipal images in particular are likely to need written authorisation.
5. **Third-party client logos are deliberately absent.** `TrustStrip` renders client names as
   text, because reproducing DP World's or the Armada's mark needs written authorisation.
6. **Every unknown figure is a visible `[[CONFIRMAR]]` marker**, not a placeholder number.
   Twelve data points are still missing; the list is section 14 of the design brief.
7. **The catalogue inventory is illustrative.** Tent types and dimensions in `SpecTable` and the
   configurator are plausible structures, not the real fleet. So are the m²-per-person ratios
   driving the configurator.
8. **The photos here are full-resolution originals (~100 MB total).** Fine for local preview,
   far too heavy for production — resize and compress before shipping. See `IMPORTACION.md`.
