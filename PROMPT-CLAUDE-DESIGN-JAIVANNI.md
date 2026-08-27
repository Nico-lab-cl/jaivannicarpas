# Prompt para Claude Design — Sitio web Carpas Jaivanni

> Cópialo completo. Está escrito para el skill `/design` (canvas de artboards).
> Antes de pegarlo, reemplaza los bloques `[[CONFIRMAR: ...]]` con los datos reales
> (están listados al final en la sección 14).

---

## PROMPT

Actúa como director de diseño de producto especializado en conversión (CRO) para pymes
de servicios B2B/B2C en Chile. Vas a diseñar el sitio web de **Carpas Jaivanni**.

No quiero un sitio "bonito genérico". Quiero un sistema de diseño y una landing construidos
sobre decisiones de conversión justificadas, respetando con rigor un manual de marca que ya
existe. Cada decisión visual debe poder explicarse con una regla de este brief.

---

### 1. El negocio

Carpas Jaivanni arrienda **carpas estructurales y de eventos** en el **Litoral Central de Chile**
(Región de Valparaíso): Algarrobo, El Quisco, El Tabo, Cartagena, Santo Domingo, San Antonio,
Tunquen, Leyda, Placilla, Santa María del Mar, Las Vertientes.

Sirve a cuatro segmentos, todos reales y documentados:

| Segmento | Clientes reales | Qué necesita ver |
|---|---|---|
| **Portuario / industrial** | DP World, EPSA (Empresa Portuaria San Antonio), STI Puerto San Antonio, Cementos San Juan, Copagua | Seguridad estructural, montaje sin detener la operación, cumplimiento |
| **Público / institucional** | Municipalidad de San Antonio, DIDECO Cartagena, Capitanía de la Armada de Chile (Algarrobo), Estadio Algarrobo, inauguración Paseo Borde Costero Norte, Banco Central | Formalidad, factura, plazos, experiencia con licitaciones |
| **Educación** | Instituto del Puerto, CFT, Colegio Carlos Alessandri, Colegio Pukalán, Colegio Nueva Providencia (licenciaturas) | Capacidad por número de personas, fecha fija inamovible |
| **Social / matrimonios** | Matrimonios en Tunquen y Santo Domingo, Viña Leyda (instalando ahí **desde 2015**), Fundo Leyda, Huertos de Chile, condominios, cumpleaños | Estética, cómo se ve por dentro, protección ante lluvia y viento |

**Ese cruce es la ventaja competitiva y debe ser el eje del sitio:** la misma empresa que monta
para un puerto y para una municipalidad monta el matrimonio. Es prueba de solvencia técnica
aplicada a un evento social, y ningún competidor chileno del benchmark lo comunica.

---

### 2. Objetivo de conversión

**Objetivo único y repetido:** obtener una solicitud de cotización calificada.
Nada más compite por la atención. Dos rutas según intención:

- **Ruta A — B2B / institucional (fricción calificada):** formulario multipaso de 3 pasos con
  preguntas de negocio (tipo de evento, fecha, comuna, n° de personas, tipo de piso, si requiere
  factura). Filtrar aquí es deseable: acortar formularios sin criterio degrada la conversión a
  venta cerrada un **21,7 %** (CXL) porque atrae leads sin intención.
- **Ruta B — social / rápida (fricción mínima):** botón flotante de WhatsApp, siempre visible,
  con mensaje pre-cargado que incluye la comuna y el tipo de evento si el usuario ya los eligió.

Métrica norte: **tasa de inicio de conversación** (clics a WhatsApp + inicios de formulario).
Benchmark del sector B2C servicios: 2,5–4,0 % visitante→lead; 21,4 % de quienes interactúan
con el formulario lo completan; la brecha de conversión móvil vs escritorio es del **32 %**,
así que **diseña móvil primero y trata el desktop como la adaptación**.

---

### 3. Marca — reglas no negociables

Vienen del *Manual de Normas Gráficas Carpas Jaivanni v1.0 (nov 2019)*. Respétalas al pie de la letra.

**Color**
```
--jv-grafito:  #373A36   /* primario · RGB 55 58 54 · Pantone 369 C */
--jv-coral:    #EA6852   /* secundario · RGB 234 104 82 · Pantone 7416 C */
```
Sólo estos dos son colores de marca. Puedes derivar una escala neutra fría a partir del grafito
(#F7F7F6, #E8E8E6, #C9CAC7, #6E7169) y **un solo** verde y un solo ámbar exclusivamente para
estados de sistema (éxito / advertencia). **El coral queda reservado para la acción principal.**
Si el coral aparece en un texto decorativo, en un ícono adorno o en un enlace secundario, el CTA
deja de resaltar — ese es el anti-patrón n°1 de conversión.

**Tipografía**
- Titulares (H1–H3): **ITC New Baskerville Std Bold**. Como no está disponible en Google Fonts,
  en el mockup usa **Libre Baskerville 700** y anótalo como sustituto tipográfico; en producción
  se licencia la original.
- Todo lo demás (H4 en adelante, cuerpo, UI, formularios, botones, tablas): **Montserrat**
  (300/400/500/600). El manual es explícito: *todos* los textos web van en familia Montserrat.
- El contraste serif-clásica + sans-geométrica es intencional: transmite artesanía premium con
  operación moderna, y guía el eyeflow. No lo diluyas usando Baskerville en cuerpo de texto.

**Logo**
- Archivos reales, úsalos como imagen — **nunca retipees la marca**:
  `JAIVANNI LOGO/Jm_color.png` (marca completa, coral, para fondo claro)
  `JAIVANNI LOGO/Jm_blanco.png` (para fondo grafito, foto oscura o overlay)
  `JAIVANNI LOGO/Jm_negro.png`
  `JAIVANNI LOGO/thumbnail_Ji_color.png`, `Ji_blanco.png`, `Ji_negro.png` (ícono "J" de reducción)
- La marca completa es un lockup cerrado: JAIVANNI en serif + CARPAS debajo + dos filetes
  horizontales. **Prohibido** añadirle cualquier elemento, reescalar sus partes por separado,
  eliminar los filetes, rotarla o cambiarle el ángulo.
- **Área de autonomía: 3X por lado** (X = altura de las letras del logotipo). En la práctica:
  deja como mínimo el equivalente a un tercio de la altura del logo como aire libre alrededor;
  nada de menús, botones ni bordes invadiendo ese espacio.
- **Tamaño mínimo digital: 70 px de alto.** Si en móvil el header no da para 70 px de alto de la
  marca completa, usa el ícono `Ji` en lugar de encoger la marca.
- Nunca pongas la marca a color directamente sobre una fotografía. Si va sobre foto, usa
  `Jm_blanco.png` sobre un overlay grafito de al menos 70 % de opacidad.
- Existe una versión *outline* pensada para plotter y grabado láser. **Aprovecha ese lenguaje
  técnico como recurso gráfico del sitio**: líneas finas de 1 px en coral o grafito, cotas,
  márgenes y grillas constructivas dibujadas como un plano. Es la traducción visual honesta de
  "somos la empresa que le entrega un plano de montaje".

---

### 4. Sistema de diseño a entregar

Construye y documenta:

- **Escala tipográfica** con `clamp()` (móvil→desktop). H1 ~40→68 px, H2 ~30→44 px,
  H3 ~22→28 px, cuerpo 16→17 px, micro 13–14 px. Interlineado 1,15 en display y 1,6 en cuerpo.
- **Espaciado** en escala de 4 px (4/8/12/16/24/32/48/64/96/128).
- **Grid**: 12 columnas, `gap: 16px`, `padding: 24px`, contenedor máx. 1200–1280 px.
- **Radios**: 4 px en inputs y botones, 24 px en tarjetas bento, 0 px en las líneas técnicas.
- **Botones** — cuatro variantes, cinco estados cada una (default, hover, focus-visible,
  active, disabled) y versión loading:
  - Primario: fondo `#EA6852`, texto blanco, flecha `→` a la derecha (los íconos direccionales
    suben el CTR entre 10 % y 15 %). Transición de 150–300 ms en hover (+5–12 % CTR).
  - Secundario: contorno grafito 1 px, fondo transparente.
  - Fantasma: sólo texto con subrayado, para acciones terciarias.
  - WhatsApp flotante: circular, 56 px, sombra suave, esquina inferior derecha, con etiqueta
    que se despliega al hacer scroll.
  - Altura táctil mínima **48 px** y separación de 8 px entre objetivos táctiles.
- **Campos de formulario** con los 6 estados: reposo, foco, relleno, **error**, éxito, deshabilitado.
  Etiqueta siempre visible arriba del campo (nunca placeholder-como-etiqueta), texto de ayuda
  debajo, y espacio reservado para el mensaje de error **desde el inicio** para que su aparición
  no empuje el layout.
- **Tarjetas bento** en tres tamaños (Tier 1 `span 6 / row-span 2`, Tier 2 `span 3`, Tier 3 `span 3`).
- **Sistema de íconos**: trazo de 1,5 px, esquinas rectas, estilo "plano técnico". Sin íconos rellenos.

---

### 5. Artboards a producir

Entrega estos seis, todos en el mismo canvas:

1. **`mobile-home`** — 390 × alto necesario. La página completa, móvil primero.
2. **`desktop-home`** — 1440 × alto necesario. La misma página adaptada.
3. **`cotizador`** — los 3 pasos del formulario, en móvil y desktop lado a lado, mostrando la
   barra de progreso y el resumen persistente de lo ya respondido.
4. **`estados-error`** — la pieza clave, ver sección 9.
5. **`sistema`** — tokens de color con sus valores hex, escala tipográfica, botones en todos sus
   estados, campos en sus 6 estados, tarjetas bento, íconos.
6. **`configurador`** — el esquema técnico interactivo, ver sección 7.

---

### 6. Estructura de la home, sección por sección

El orden respeta la secuencia de 8 micro-síes: atención → involucramiento → comprensión →
credibilidad → deseo → preferencia de proveedor → intercambio → finalización.

**1. Header mínimo.** Logo + teléfono + botón coral "Cotizar mi carpa". Máximo 4 enlaces de
navegación (Carpas · Casos · Preguntas · Contacto). Menús de más de 7 enlaces o dropdowns
anidados son anti-patrón. *En la landing dedicada a campañas pagadas, el header va sin ningún
enlace: sólo logo y CTA.*

**2. Hero.** Patrón Gutenberg: propuesta de valor arriba a la izquierda, CTA en el área terminal.
- H1 con la fórmula `[resultado concreto] + [mecanismo exclusivo] + [reducción de riesgo]`.
  Punto de partida a refinar:
  **"Su evento sigue en pie, llueva o sople. Carpas estructurales montadas y ancladas en el
  Litoral Central, con plano de montaje antes de que usted firme."**
- H2 aclaratorio: **"Las mismas carpas que montamos para DP World, la Armada y la Municipalidad
  de San Antonio, montadas para su matrimonio, licenciatura o inauguración. Visita técnica sin
  costo entre Algarrobo y Santo Domingo."**
- Foto de fondo: una panorámica real con overlay grafito para garantizar contraste del texto.
- Prueba social **por encima del pliegue**: `[[CONFIRMAR: X eventos montados desde AAAA]]`.
- Un solo CTA coral. Nada de "conoce más" compitiendo al lado.

**3. Franja de confianza.** Nombres de clientes institucionales en texto, en Montserrat 500,
grafito al 70 %. ⚠️ Usa **nombres, no logotipos**: reproducir logos de terceros requiere su
autorización escrita. Ponlo como "Hemos montado para" y deja los logos para cuando exista permiso.

**4. El problema.** Encuadre del dolor, honesto y local: la fecha no se mueve, el viento del
litoral sí, el pasto se moja, la municipalidad pide certificados, y el proveedor que cotiza por
teléfono sin ver el terreno improvisa el día del montaje.

**5. Cómo funciona — 4 pasos.** Visita técnica sin costo → propuesta con plano y dimensiones →
montaje y anclaje certificado → retiro. Ilustra cada paso con las líneas técnicas de la sección 3.
Esto reduce el esfuerzo mental (cadena de sencillez de Fogg) y encadena micro-síes.

**6. Catálogo con transparencia radical.** Tabla real de tipos de carpa con **medidas, superficie,
capacidad sentados, capacidad cóctel y rango de inversión**. Es el patrón que hace de Decoraz
Lounge el mejor caso del benchmark LATAM: elimina el "impuesto de cotización".
`[[DECISIÓN: si no quieren publicar precios, usa rangos "desde $X" o una franja por tamaño.
Publicar algo siempre convierte más que no publicar nada.]]`

**7. Configurador visual de tamaño.** Ver sección 7.

**8. Casos reales.** Galería filtrable por segmento (Portuario · Institucional · Educación ·
Matrimonios). Cada caso: foto, comuna, tipo de evento, n° de personas, medida de carpa usada.
Datos concretos, no adjetivos.

**9. Testimonios.** Con nombre, cargo, organización y un dato numérico. Un testimonio sin
atribución no mueve la aguja de credibilidad.

**10. Objeciones / FAQ.** Redactadas como las preguntas que el cliente sí se hace:
¿resiste el viento del litoral? · ¿qué pasa si llueve? · ¿necesito permiso municipal? · ¿con
cuánta anticipación reservo? · ¿sirve sobre pasto, arena o pavimento? · ¿incluye piso,
iluminación y calefacción? · ¿emiten factura? · ¿qué pasa si el evento se posterga?

**11. Cotizador.** El CTA principal, en su propia sección de alto contraste.

**12. Footer.** Datos de contacto reales, cobertura por comuna, razón social y RUT, políticas.
Sin repetir el menú completo ni sembrar enlaces que fuguen tráfico.

**Repite el mismo CTA exactamente tres veces**: hero, después del catálogo, y en el cierre.
Una landing con un solo objetivo de conversión promedia **13,5 %**; con tres o más CTAs
distintos cae a **10,5 %** (Unbounce).

**Copy del botón, siempre en primera persona y orientado a beneficio:**
"Obtener mi cotización sin costo" — nunca "Enviar", que resta un 3 %. La primera persona
sube el CTR hasta un 90 % frente a la segunda.

---

### 7. Configurador visual de tamaño (diferenciador)

Un módulo donde el usuario elige **n° de personas** y **formato** (banquete / cóctel /
ceremonia / feria) y ve, dibujado en planta como un plano técnico, qué carpa le corresponde:
huella en metros, superficie, disposición de mesas y **el área de seguridad perimetral**.

Es la aplicación directa del lenguaje *outline* del manual y ataca la variable de **ansiedad**
de la heurística MECLABS: el planificador deja de imaginar y pasa a ver. Ningún competidor
chileno del benchmark lo tiene; en USA, *A Grand Event* logra algo parecido sólo con texto.

Diséñalo con cotas, líneas de 1 px y relleno mínimo. Debe verse como un plano, no como un juego.
Al final, el resultado precarga el cotizador con los datos ya elegidos.

---

### 8. Fotografía

El material disponible son **2.243 fotos operativas reales** en `Mejores Fotos/`, `Panorámico_/`,
`Fotos/`, `2022/` y `2023/`, organizadas por cliente. Son documentales, tomadas con teléfono:
4:3, luz variable, muchos cielos planos, y **varias con rotación EXIF mal aplicada**. No son
fotos editoriales y el diseño no debe fingir que lo son. Trátalas así:

- Recorte cerrado y decidido. Prioriza el interior montado, el detalle de anclaje y estructura,
  y el equipo trabajando con las chaquetas de marca (aparecen en las fotos y son señal de
  confianza real: personal identificado, no informal).
- **Bloquea `aspect-ratio` en cada contenedor de imagen** y declara `width`/`height`. La
  estabilidad visual es el factor técnico con mayor correlación con la conversión de formularios
  (CLS ↔ conversión r = 0,305; el FID, en cambio, r = 0,015 — irrelevante).
- Duotono grafito/coral suave o un overlay grafito para unificar cielos dispares.
- Las panorámicas de `Panorámico_/` son las candidatas a hero. Verifica su orientación antes de usarlas.
- Nada de stock. La honestidad documental es el activo; una foto genérica de banco de imágenes
  destruye la credibilidad que construyen los nombres de la sección 3.

---

### 9. Estados de error y recuperación — artboard obligatorio

Esta parte no es decorativa: es la mitad del encargo. Diseña seis estados completos.

1. **Error de validación de campo.** Se dispara **al perder el foco** (blur), nunca mientras el
   usuario escribe. Tres indicadores redundantes: color, ícono de advertencia y mensaje.
   Lenguaje **sin culpar** y con la solución: "El teléfono necesita 9 dígitos, sin el +56"
   — jamás "Teléfono inválido" ni "Error en el campo".
2. **Error del servidor al enviar.** Mensaje concreto + **todos los datos ya tecleados intactos**.
   Perder el formulario relleno es la fuga más cara y la más fácil de evitar. Muestra
   explícitamente que nada se perdió, y ofrece WhatsApp como salida alternativa inmediata.
3. **Sin conexión / envío en curso.** Botón en estado loading con texto ("Enviando…"), bloqueado
   contra doble clic; si falla, reintento con un toque.
4. **Fecha no disponible.** No es un error del usuario: es una oportunidad. Ofrece fechas
   cercanas disponibles y mantiene la conversación viva.
5. **Éxito.** Confirma **qué pasa ahora y cuándo**: "Recibimos su solicitud. Le respondemos hoy
   antes de las 19:00 con una propuesta y un plano." Expectativa concreta, no un "¡Gracias!" vacío.
6. **404 / página vacía.** Con salida a las tres acciones más probables.

Cinco causas de abandono que el diseño debe prevenir, cada una con su antídoto visible:
desajuste de intención, barrera de confianza y privacidad, incapacidad del usuario (le piden un
dato que no tiene a mano), carga cognitiva, y falla técnica de plataforma.

Junto al campo de teléfono, microcopy de privacidad: qué se hace con el dato y qué no.
Es el campo donde más se abandona.

---

### 10. Accesibilidad y rendimiento

- Contraste **4,5:1** en texto de botón y **3:1** entre botón y fondo (WCAG).
  Verifica el coral `#EA6852`: con texto blanco encima el contraste es ajustado — si no llega
  a 4,5:1, usa texto grafito `#373A36` sobre coral, o oscurece el coral **sólo** para el estado
  hover, nunca para el color de marca en reposo.
- Objetivos táctiles ≥ 48 px, dentro de la zona natural del pulgar en móvil.
- Foco visible siempre; nunca `outline: none` sin reemplazo.
- Objetivos técnicos: **LCP < 2,5 s · INP < 200 ms · CLS < 0,1**.
- Formularios con `<form>` semántico, atributo `name` en cada campo y `autocomplete` nativo
  activado (requisito para poder medir con GTM y para reducir el esfuerzo de llenado).

---

### 11. Qué NO hacer

- Carrusel en el hero.
- Más de un CTA compitiendo en la misma pantalla.
- Coral usado como color decorativo o en enlaces de texto.
- Placeholders haciendo de etiqueta.
- Validación que grita mientras el usuario escribe.
- Menú saturado, dropdowns anidados, jerga interna.
- Iconografía genérica de "eventos" (copas, confeti, globos): contradice el posicionamiento técnico.
- Degradados de moda, glassmorphism, sombras difusas de colores. La marca es sobria: serif
  clásica, grafito, coral y líneas técnicas.
- Fotos de stock.
- Números inventados. Si un dato no está confirmado, deja el placeholder visible en el mockup.

---

### 12. Criterios de aceptación

El diseño está listo cuando:

1. Un visitante entiende **qué se vende, dónde y a quién** en menos de 5 segundos sobre el hero.
2. El mismo CTA aparece exactamente 3 veces y no compite con ningún otro.
3. El coral no aparece en ningún elemento que no sea acción principal.
4. Se puede estimar el tamaño de carpa necesario **sin hablar con nadie**.
5. Los seis estados de error están diseñados, no descritos.
6. La versión móvil está completa y es la que se diseñó primero.
7. El logo respeta 70 px mínimo y su área de autonomía en todos los artboards.
8. Todos los contenedores de imagen tienen `aspect-ratio` fijo.
9. Cada placeholder `[[CONFIRMAR]]` es visible en el mockup, no rellenado con datos inventados.

---

### 13. Entrega

Además de los artboards, incluye en el canvas un panel de **notas de diseño** que explique,
en una línea por decisión, la regla de conversión detrás de: el CTA único, el color del botón,
la validación al blur, la tabla de precios, el configurador y el tratamiento fotográfico.
Ese panel es lo que permite defender el diseño frente al cliente.

---

## 14. Datos que faltan — completar antes de pegar el prompt

Marcados en el texto como `[[CONFIRMAR]]`. Sin ellos el diseño se llena de placeholders:

| Dato | Dónde impacta |
|---|---|
| Año de fundación / años de experiencia | H2 del hero, franja de confianza |
| N° aproximado de eventos montados | Prueba social sobre el pliegue |
| Teléfono, WhatsApp y correo reales | Header, footer, botón flotante |
| Razón social y RUT | Footer legal |
| Inventario real: tipos y medidas de carpa | Tabla de catálogo y configurador |
| ¿Publican precios o rangos? | Sección 6, punto 6 — decisión estratégica |
| Capacidad por medida (sentados / cóctel) | Tabla y configurador |
| Comunas exactas de cobertura sin recargo | Hero, footer, filtro del cotizador |
| Certificaciones de anclaje / resistencia al viento | Sección de objeciones, mitigación de ansiedad |
| Plazo de respuesta comprometido | Estado de éxito del formulario |
| ¿Autorización para usar logos de clientes? | Franja de confianza |
| 3–5 testimonios con nombre y cargo | Sección 9 |

---

*Fuentes de las reglas de conversión: cuaderno de NotebookLM "UX Design for Conversion and
Error Recovery" (84 fuentes) — MECLABS, Fogg B=MAP, LIFT/WiderFunnel, Unbounce, HubSpot,
CXL, Portent, NN/g. Resumen completo en `CONTEXTO-CRO-JAIVANNI.md`.*
