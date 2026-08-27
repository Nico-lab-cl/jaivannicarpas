# Contexto del proyecto — Carpas Jaivanni
Fuente: NotebookLM · cuaderno **"UX Design for Conversion and Error Recovery"**
URL: https://notebooklm.google.com/notebook/4840a0f6-174c-4c5a-be75-125b3ccae716
84 fuentes · extraído el 2026-08-25

---

## 0. Qué es este cuaderno
Base de conocimiento para rediseñar el sitio web de **Carpas Jaivanni** (arriendo de
carpas para eventos, Chile) con foco en conversión (CRO), UX y recuperación de errores.
Contiene 3 documentos núcleo + ~81 fuentes de respaldo:

1. `jaivanni_manual.pdf` — Manual de Normas Gráficas (marca), v1.0, noviembre 2019.
2. `Informe de Deep Research: Marco Operativo de Diseño y Conversión Web` (framework B2B/B2C/E-commerce).
3. `Informe de Investigación: Sitios Web de Carpas con Excelente Conversión` (benchmark Chile/LATAM/USA/Europa).

---

## 1. Manual de marca — Carpas Jaivanni

| Elemento | Norma |
|---|---|
| Composición | Logotipo (tipográfico horizontal) + bajada + ícono de reducción. **Prohibido añadir cualquier otro elemento.** |
| Uso por defecto | Versión **horizontal** |
| Grilla constructiva | Unidad **X** = altura de las letras del logotipo. Marca = **9X alto × 25X ancho** |
| Área de autonomía | **3X** por cada lado → área mínima **31X × 15X** |
| Reversibilidad | Funciona en positivo y negativo; se decide según contraste con el fondo |
| Color primario | **#373A36** · RGB 55/58/54 · CMYK 69/60/64/54 · Pantone 369 C |
| Color secundario | **#EA6852** (coral/naranja) · RGB 234/104/82 · CMYK 3/73/70/0 · Pantone 7416 C |
| Escala de grises | Logotipo al **60%** de trama; sólo sobre fondo blanco / marca de agua |
| Versión outline | Para plotter de corte, grabado láser, trazados vectoriales |
| Tamaño mínimo | **70 px de alto** (digital) · **3 cm de alto** (impresión) |
| Tipografía logo | **ITC New Baskerville Std Bold** |
| Tipografía bajada | **Montserrat Light** |
| Tipografía general | **Montserrat** (web, editorial, promocional) |

**Usos correctos:** marca sobre negro; sobre color corporativo; negro sobre −80% color;
blanco sobre +80% color; blanco sobre transparencia 70%; ícono sobre negro o color corporativo.

**Usos incorrectos:** bordes/outline sobre fondo negro o blanco como versión principal;
aplicar colores no corporativos; blanco sobre −40% color; negro sobre +60% color;
marca (blanca o a color) directamente sobre imágenes; escalar elementos por separado;
eliminar elementos; cambiar orientación o ángulo de la marca.

> Nota: la página introductoria del PDF menciona "QUINTA VERGARA PARQUE" — es un
> arrastre de plantilla del diseñador (Enzo Núñez M. / NÚCLEO); el manual es de Carpas Jaivanni.

---

## 2. Framework operativo de conversión (Deep Research)

### 2.1 Base teórica (3 modelos unificados)
- **Heurística MECLABS:** `C = 4m + 3v + 2(i − f) − 2a`
  (m = motivación, v = propuesta de valor, i = incentivo, f = fricción, a = ansiedad)
- **Heurística de propuesta de valor MECLABS:** `v = (a·e) / (co·cr)`
  (a = apelación al deseo, e = exclusividad, co = coste percibido, cr = escepticismo/credibilidad)
- **Modelo de Fogg:** `B = MAP` (Motivación × Habilidad × Prompt, simultáneos).
  Cadena de sencillez: tiempo, dinero, esfuerzo físico, esfuerzo mental, rutina.
- **Modelo LIFT (WiderFunnel):** valor, relevancia, claridad, ansiedad, distracción, urgencia.
- **Thought Sequence Heuristic:** `ts → eyeflow → motivation → value → close`

### 2.2 Secuencia de 8 micro-yes (antes del macro-yes)
1. ¿Prestaré atención? → patrón de interrupción + titular de impacto
2. ¿Me involucraré? → encuadre relevante del problema
3. ¿Entiendo la propuesta? → explicación simplificada
4. ¿Creo lo que me dicen? → prueba social y autoridad
5. ¿Lo quiero ahora? → conveniencia / urgencia
6. ¿Lo quiero de este proveedor? → diferenciación y exclusividad
7. ¿Acepto el intercambio? (macro-yes) → compra o cesión de datos
8. ¿Completaré el proceso? → superar la fricción técnica final

### 2.3 Matriz B2B vs B2C vs E-commerce (benchmarks 2026)

**B2B (captura de leads / demos)**
- Visitor-to-Lead 1.1–2.0 % · Lead→MQL 20–40 % · MQL→SQL 32–40 %
- SQL→Oportunidad 40–55 % · Oportunidad→Cierre 20–25 % · Form de demo 4.6 %
- Hero: propuesta cuantitativa orientada a ROI + logos de clientes + certificaciones
- Fricción **calificada**: formulario dinámico multipaso con preguntas de negocio

**B2C / Servicios (conversión rápida)** ← *modelo dominante para Jaivanni residencial*
- Visitor-to-Lead 2.5–4.0 % · Contact form CVR 21.4 % (de quienes interactúan)
- Brecha móvil vs escritorio: **32 %**
- North Star: tasa de inicio de conversación directa (clics WhatsApp / llamada)
- Hero: promesa de resolución rápida sin jerga + foto real del equipo trabajando + rating agregado
- Fricción **mínima**: un clic, botón flotante de mensajería

**E-commerce (transacción directa)**
- CVR 1.0–4.0 % · Abandono de carrito global **70.22 %**
- Móvil 76.98–80.39 % · Escritorio 64.78–66.4 %
- Fricción **cero** en checkout: guest checkout obligatorio + pago express

### 2.4 Contradicción clave sobre fricción
Reducir campos artificialmente puede **degradar 21.7 %** la conversión a venta cerrada
(estudio CXL): atrae leads de baja intención. Distinguir:
- **Fricción perjudicial ("sludge")**: pasos redundantes, inestabilidad técnica.
- **Fricción inteligente**: calificación de leads B2B de alto valor.

### 2.5 Arquitectura visual
- **Patrón Gutenberg** (poco texto, mucha imagen): valor arriba-izquierda, CTA final abajo-derecha.
- **Patrón F** (texto denso): diferenciadores en los dos primeros bloques horizontales.
- **Patrón Z** (landing promocional): autoridad sobre la diagonal, CTA al final de la traza inferior.
- **Bento Grid**: cognitive chunking; los contenedores grandes reciben **2.6× más tiempo de fijación
  ocular** independientemente de su posición → la escala de la tarjeta es el control de atención.
  Construcción: CSS Grid bidimensional de **12 columnas**, `gap: 16px`, `padding: 24px`.
  Tier 1 hero `span 6 / row-span 2`; Tier 2 `span 3`; Tier 3 métricas `span 3`.
  En móvil, reordenar con `order-*` para que Tier 1 quede primero.

### 2.6 Anatomía de la landing de máxima conversión
1. Above the fold: logo, H1 de beneficio, H2 aclaratorio, imagen/demo real, prueba social, CTA de alto contraste sin scroll
2. Contexto de problema / encuadre del dolor
3. Mecanismo de la solución (cómo se entrega el valor, en pasos)
4. Prueba de autoridad y mitigación de objeciones (testimonios con nombre, cargo y cifras)
5. Módulo de oferta (qué incluye, rangos de inversión, garantías)
6. Cierre y CTA (formulario optimizado + microcopy anti-ansiedad)
7. Footer de conformidad legal, **sin menús de navegación redundantes**

### 2.7 Copywriting y CTAs — datos duros
- Fórmula H1 = `[Resultado concreto] + [Mecanismo exclusivo] + [Reducción de coste/esfuerzo/riesgo]`
- CTA personalizado por segmento: **+202 %** (HubSpot, 330.000 CTAs)
- Densidad de CTA: **1 CTA = 13.5 %** · 2 CTAs = 11.9 % · **3+ CTAs = 10.5 %** (Unbounce)
- Primera persona ("mi" en vez de "tu"): **+90 %** CTR
- Beneficio en vez de verbo administrativo: **+38 %**; la palabra "Enviar" resta **−3 %**
- Iconografía / flechas en el botón: **+10–15 %**; micro-interacciones hover 150–300 ms: **+5–12 %**
- Casos: Yoast checkout **+11.30 %** (efecto acumulado 30 %); Insound "Continuar" → "Revisar Pedido" **+39.4 %**;
  landing de hipotecas con casilla de compromiso + microcopy **+11 %**

### 2.8 Rendimiento técnico (estudio Portent, 7 plataformas, 764k visitas/mes)
Correlaciones de Pearson:
- FCP ↔ ingresos **0.313** (moderada) · FCP ↔ sesiones −0.051 (nula)
- CLS ↔ conversiones de formulario **0.305** (la más sólida) · CLS ↔ ingresos 0.253
- FID ↔ conversiones 0.015 (sin correlación)

→ **La estabilidad visual (CLS) es el factor técnico con mayor impacto sobre formularios.**
Objetivos: LCP < 2.5 s · INP < 200 ms · CLS < 0.1

### 2.9 Taxonomía de abandono de formularios (5 bloques)
1. **Desajuste de intención** — muchas visitas, baja form-starter rate
2. **Barrera de confianza/privacidad** — caídas en teléfono, dirección, RUT
3. **Incapacidad del usuario** — pide datos que no tiene a mano
4. **Usabilidad y carga cognitiva** — tiempos largos, errores de validación repetidos
5. **Fallos técnicos** — clics repetidos sin respuesta, fallos por navegador (ej. Safari)

### 2.10 Medición (Data Layer / GTM)
Eventos: `form_validation_error` (form_metadata + error_metadata: field_name, error_type, error_message)
y `form_abandonment` (last_field_focused, fields_completed_count, total_fields_available).
- `beforeunload` **no es fiable en Safari/iOS** → usar `navigator.sendBeacon()`
- GTM exige `<form>` semántico y atributo `name` en cada input
- Tabla de leads con atribución completa: utm_*, gclid, fbclid, _fbc, _fbp, google_client_id,
  referrer, IP hasheada, user agent, estado de consentimiento, timestamps, duración de llenado, lead_crm_id
- sGTM en subdominio first-party + Meta CAPI; deduplicar con `event_id` común cliente/servidor

### 2.11 Siete anti-patrones a erradicar
1. CTA sin prominencia cromática (mismo color que enlaces/marca)
2. Navegación saturada (>7 enlaces, dropdowns multinivel, jerga interna)
3. Ausencia de señales de confianza
4. Validación de errores prematura y hostil ("Ha ocurrido un error inesperado")
5. Checkout lineal largo (5+ pantallas) y campos de cupón que fugan tráfico
6. Desatención móvil (texto ilegible, botones fuera de la zona del pulgar)
7. Choice overload (Ley de Hick)

### 2.12 Checklist de lanzamiento (10 puntos)
1. CTA unificado — sin nav superior ni enlaces externos en footer
2. Message match H1 ↔ anuncio de origen
3. `width`/`height` o `aspect-ratio` en todas las imágenes (CLS < 0.1)
4. CWV auditado en móvil gama media con red restringida (LCP < 2.5 s, INP < 200 ms)
5. Contraste WCAG: 4.5:1 texto del botón, 3:1 botón vs fondo
6. Campos obligatorios al mínimo calificado + `autocomplete` nativo
7. Validación **al blur**, con 3 indicadores redundantes (color + icono + mensaje sin culpar)
8. Persistencia de los datos ya tecleados ante error de servidor
9. Autocompletado de direcciones / geolocalización por código postal
10. Verificación de atribución sGTM + CAPI (event_id, gclid, _fbp, _fbc, UTMs) y deduplicación

---

## 3. Benchmark de sitios de carpas (Top 5 por región)

### Chile
1. **Domus Eventos** — "soluciones integrales", reduce fricción logística (B2B premium)
2. **Carpas Viña** — social proof de longevidad "30 años", paquetes (baños VIP, pistas)
3. **TodoFiestas** — segmentación geográfica (Las Condes, Vitacura, Chicureo), form de baja fricción
4. **Encarpa** — "llave en mano", reduce el coste cognitivo de contratar varios proveedores
5. **Carpas y Eventos Chile** — copy de seguridad estructural, ataca la Ansiedad (A)

### LATAM (México)
1. **Decoraz Lounge** — transparencia radical de precios (tablas de 3×3 a 10×35 con capacidad y tarifa)
2. **Shark Producciones** — exclusividad técnica "hasta 25 m libres de postes intermedios"
3. **Banquetes AlFresco** — jerarquía visual con fotografía e iluminación premium (bodas)
4. **Espacios Temporales** — B2B industrial, "renta desde un día"
5. **Domos y Carpas Innovación** — "Envíos a todo México" como señal de solvencia

### USA
1. **Select Event Group** — "socio, no proveedor"; catálogo de inventario interactivo
2. **US Event Structures** — videos time-lapse de montaje → elimina ansiedad logística
3. **Sperry Tents** — exclusividad artesanal (sailcloth cosido a mano, postes de abeto real)
4. **A Grand Event** — guía educativa "cómo elegir el tamaño de carpa" (micro-yes secuenciales)
5. **American Structure Tent** — clearspan, paredes de vidrio, HVAC; CTA "Llama al 1-800-USA-TENT"

### Europa (UK)
1. **Bohemia Canvas** — carpas militares vintage/stretch, checklist de accesorios para bodas
2. **Events Under Canvas** — copy emocional "Escape the ordinary", menú "View Our Tents"
3. **Poptop UK** — fricción cero: cotización instantánea por fecha, invitados y código postal
4. **The Stretch Tent Company** — minimalismo visual, captura de lead con un solo campo (email)
5. **Marble Structures** — B2B bespoke, certificaciones de seguridad internacionales

---

## 4. Recomendaciones ya acordadas para Jaivanni

1. **Tipografía:** ITC New Baskerville Bold en H1 (elegancia artesanal / premium) +
   Montserrat en cuerpo (modernidad) → contraste que guía el eyeflow.
2. **CTA:** botón en **#EA6852** sobre fondos **#373A36** o blanco. Un único objetivo de
   conversión repetido en hero, sección media y footer (13.5 % vs 10.5 %).
3. **Copy del CTA:** "Obtener mi cotización gratis" (primera persona + beneficio), nunca "Enviar".
4. **H1 sugerido (patrón):** "Carpas estructurales de alta resistencia montadas en menos de 24 horas".
5. **Mitigación de ansiedad:** esquema técnico interactivo con dimensiones reales de las carpas
   sobre la grilla del espacio; mostrar áreas de seguridad, certificaciones de resistencia al viento
   e impermeabilidad, planos técnicos (aprovecha el enfoque de la versión outline del manual).
6. **Doble ruta de formulario:**
   - B2B / corporativo (ej. Quinta Vergara Parque): formulario multipaso con preguntas de calificación.
   - Residencial / rápido: botón flotante de WhatsApp, fricción mínima.
7. **Diferenciadores a copiar del benchmark:** transparencia de precios (Decoraz), video time-lapse
   de montaje (US Event Structures), guía de elección de tamaño (A Grand Event), cotizador
   instantáneo por comuna/fecha/invitados (Poptop).

---

## 5. Estado del cuaderno (al 2026-08-25)
- Studio: **vacío** (sin notas, audio, mapa mental ni informes generados).
- El chat tiene una única conversación (25 ago 2026) cuyo resultado son los dos informes
  markdown ya importados como fuentes.
- Pregunta abierta que dejó NotebookLM: *"¿Diseñamos un prototipo de landing page móvil de
  alta conversión para Carpas Jaivanni con su tipografía y colores corporativos?"*
- Acceso: el MCP `notebooklm` **no está autenticado** (`authenticated: false`). La lectura se
  hizo controlando Chrome con la sesión de Google del usuario.
