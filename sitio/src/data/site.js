/* Every fact on the site lives here, so a pending figure is changed in one place.
   Anything not confirmed by the client carries a literal [[CONFIRMAR]] marker and
   renders as visibly pending — never as an invented number. */

export const PENDING = '[[CONFIRMAR]]';

/* Legal identity from the Registro de Empresas y Sociedades certificate
   (CVE CR3IeaQWptgF, emitido 21-08-2026). Confirmado, no inferido. */
export const CONTACTO = {
  correo: 'contacto@jaivannicarpas.cl',
  razonSocial: 'Inversiones Bauzá Tapia Limitada',
  rut: '78.496.341-1',
  domicilio: 'San Antonio, Región de Valparaíso',

  /* Mismo número para llamar y para WhatsApp mientras no haya una línea fija
     distinta. `whatsappDigits` va sin signos porque wa.me sólo acepta dígitos. */
  telefono: '+56 9 8584 8124',
  whatsappDigits: '56985848124',
};

/* El mensaje con que se abre WhatsApp. Dice de dónde viene la persona, para que
   quien conteste sepa que es de la web y no de un aviso o una referencia. */
export const WA_MENSAJE = 'Hola, vengo de la página web y necesito más información para cotizar una carpa.';

/** wa.me con el mensaje precargado, o null mientras no haya número real. */
export const waLink = (msg = WA_MENSAJE) =>
  CONTACTO.whatsappDigits
    ? `https://wa.me/${CONTACTO.whatsappDigits}?text=${encodeURIComponent(msg)}`
    : null;

/* Clientes reales, cada uno con una carpeta propia en el archivo 2023.

   `logo` queda en null a propósito: reproducir la marca de un tercero necesita su
   autorización escrita, y en el caso de la Armada el emblema institucional está
   regulado. Cuando llegue el permiso de un cliente, se pone acá la ruta del
   archivo (p. ej. '/assets/clientes/dpworld.svg') y el carrusel lo muestra sin
   otro cambio. Ver ClientesCarrusel.jsx. */
export const CLIENTES = [
  { nombre: 'DP World', detalle: 'Terminal portuario', logo: '/assets/clientes/dpworld.webp' },
  { nombre: 'Puerto San Antonio', detalle: 'Empresa Portuaria', logo: '/assets/clientes/epsa.webp' },
  { nombre: 'Armada de Chile', detalle: 'Capitanía, Algarrobo', logo: '/assets/clientes/armada.webp' },
  { nombre: 'Municipalidad de San Antonio', detalle: 'Sede municipal', logo: '/assets/clientes/municipalidad-san-antonio.webp' },
  { nombre: 'Municipalidad de Cartagena', detalle: 'DIDECO', logo: '/assets/clientes/dideco-cartagena.webp' },
  { nombre: 'Viña Leyda', detalle: '15 años montando ahí', logo: '/assets/clientes/vina-leyda.webp' },
  { nombre: 'CFT Estatal Valparaíso', detalle: 'Educación', logo: '/assets/clientes/cft.webp' },
  { nombre: 'Huertos de Chile', detalle: 'Matrimonios', logo: '/assets/clientes/huertos-chile.webp' },
  /* Sin logo entregado — la tarjeta cae al nombre compuesto, que es justamente
     por qué el carrusel soporta ambas formas. */
  { nombre: 'Cementos San Juan', detalle: 'Faena industrial', logo: null },
];

/** Sólo los nombres, para donde no cabe el carrusel. */
export const CLIENTS = CLIENTES.map((c) => c.nombre);

/* Coverage.
   The first version of this site said "Litoral Central" everywhere, which
   under-sold the company by a whole region: the work is Santiago-predominant and
   covers Valparaíso entire, and the 2023 archive even includes a job in Marchihue
   (Región de O'Higgins). Kept as zones rather than a flat list of comunas, so the
   page can say "Santiago" first — which is where most of the volume is — without
   dropping the coastal names that carry the institutional references. */
export const ZONAS = [
  {
    id: 'rm',
    region: 'Región Metropolitana',
    lead: 'Santiago y alrededores',
    detail: 'La mayor parte de nuestros montajes.',
    comunas: ['Santiago', 'Providencia', 'Las Condes', 'Vitacura', 'Lo Barnechea', 'Huechuraba', 'La Reina', 'Peñalolén', 'Colina', 'Chicureo', 'Pirque', 'Buin'],
    nota: '[[CONFIRMAR: comunas exactas de la RM donde se opera]]',
  },
  {
    id: 'v',
    region: 'Región de Valparaíso',
    lead: 'Región completa',
    detail: 'Incluye todo el Litoral Central, donde están las referencias institucionales.',
    comunas: ['Valparaíso', 'Viña del Mar', 'Concón', 'Quintero', 'Casablanca', 'Algarrobo', 'El Quisco', 'El Tabo', 'Cartagena', 'Santo Domingo', 'San Antonio', 'Tunquén', 'Leyda', 'Placilla', 'Santa María del Mar', 'Las Vertientes'],
  },
  {
    id: 'otras',
    region: 'Fuera de esas regiones',
    lead: 'Se evalúa caso a caso',
    detail: 'Hemos montado en O\'Higgins (Marchihue). El traslado se cotiza aparte y se informa antes, no en la factura.',
    comunas: [],
  },
];

/* Flat list, for the quote form's comuna selector. */
export const COMUNAS = [...ZONAS[0].comunas, ...ZONAS[1].comunas, 'Otra comuna'];

/* Where the technical visit carries no charge. The old copy promised it "entre
   Algarrobo y Santo Domingo", which no longer matches the real operating area. */
export const VISITA_SIN_COSTO = '[[CONFIRMAR: radio de visita técnica sin costo]]';

export const SEGMENTS = ['Todos', 'Portuario', 'Institucional', 'Educación', 'Matrimonios', 'Viñas', 'Social'];

export const CASES = [
  { photo: 'dpworld-1', segment: 'Portuario', eventType: 'Actividad en terminal DP World', comuna: 'San Antonio', year: '2023' },
  { photo: 'dpworld-2', segment: 'Portuario', eventType: 'Carpa sobre losa de terminal', comuna: 'San Antonio', year: '2023' },
  { photo: 'cementos-1', segment: 'Portuario', eventType: 'Cementos San Juan', comuna: 'San Antonio', year: '2023' },
  { photo: 'cementos-2', segment: 'Portuario', eventType: 'Cementos San Juan, faena', comuna: 'San Antonio', year: '2023' },
  { photo: 'armada-1', segment: 'Institucional', eventType: 'Capitanía de la Armada de Chile', comuna: 'Algarrobo', year: '2023' },
  { photo: 'armada-2', segment: 'Institucional', eventType: 'Capitanía de la Armada, montaje', comuna: 'Algarrobo', year: '2023' },
  { photo: 'bordecostero-1', segment: 'Institucional', eventType: 'Inauguración Paseo Borde Costero Norte', comuna: 'San Antonio', year: '2023' },
  { photo: 'bordecostero-2', segment: 'Institucional', eventType: 'Paseo Borde Costero Norte', comuna: 'San Antonio', year: '2023' },
  { photo: 'municipalidad-1', segment: 'Institucional', eventType: 'Sede Municipalidad de San Antonio', comuna: 'San Antonio', year: '2023' },
  { photo: 'municipalidad-2', segment: 'Institucional', eventType: 'Sede Municipalidad, interior', comuna: 'San Antonio', year: '2023' },
  { photo: 'dideco-1', segment: 'Institucional', eventType: 'DIDECO Cartagena', comuna: 'Cartagena', year: '2023' },
  { photo: 'dideco-2', segment: 'Institucional', eventType: 'DIDECO Cartagena, terreno', comuna: 'Cartagena', year: '2023' },
  { photo: 'cft-1', segment: 'Educación', eventType: 'Instituto CFT', comuna: 'San Antonio', year: '2023' },
  { photo: 'cft-2', segment: 'Educación', eventType: 'Instituto CFT, interior', comuna: 'San Antonio', year: '2023' },
  { photo: 'cft-3', segment: 'Educación', eventType: 'Instituto CFT, patio', comuna: 'San Antonio', year: '2023' },
  { photo: 'tunquen-1', segment: 'Matrimonios', eventType: 'Matrimonio en Tunquén', comuna: 'Tunquén', year: '2023' },
  { photo: 'tunquen-2', segment: 'Matrimonios', eventType: 'Matrimonio en Tunquén, interior', comuna: 'Tunquén', year: '2023' },
  { photo: 'tunquen-3', segment: 'Matrimonios', eventType: 'Matrimonio en Tunquén, montaje', comuna: 'Tunquén', year: '2023' },
  { photo: 'santamaria-2', segment: 'Matrimonios', eventType: 'Santa María del Mar', comuna: 'Santo Domingo', year: '2023' },
  { photo: 'santamaria-1', segment: 'Matrimonios', eventType: 'Santa María del Mar, jardín', comuna: 'Santo Domingo', year: '2023' },
  { photo: 'huertos-1', segment: 'Matrimonios', eventType: 'Huertos de Chile', comuna: 'Leyda', year: '2023' },
  { photo: 'huertos-2', segment: 'Matrimonios', eventType: 'Huertos de Chile, contraluz', comuna: 'Leyda', year: '2023' },
  { photo: 'leyda-1', segment: 'Viñas', eventType: 'Viña Leyda en San Juan', comuna: 'Leyda', year: 'desde 2015' },
  { photo: 'leyda-2', segment: 'Viñas', eventType: 'Viña Leyda, interior con piso', comuna: 'Leyda', year: 'desde 2015' },
  { photo: 'fundoleyda-1', segment: 'Viñas', eventType: 'Fundo Leyda', comuna: 'Leyda', year: '2023' },
  { photo: 'fundoleyda-2', segment: 'Viñas', eventType: 'Fundo Leyda, pabellones', comuna: 'Leyda', year: '2023' },
  { photo: 'cata-1', segment: 'Social', eventType: 'Cata de vinos, Plaza de las Flores', comuna: 'San Antonio', year: '2023' },
  { photo: 'cata-2', segment: 'Social', eventType: 'Cata de vinos, montaje', comuna: 'San Antonio', year: '2023' },
  { photo: 'pista-1', segment: 'Social', eventType: 'Pista de baile damero', comuna: 'Algarrobo', tentSize: '6 × 6 m', year: '2023' },
  { photo: 'pista-2', segment: 'Social', eventType: 'Pista de baile, instalada', comuna: 'Algarrobo', tentSize: '6 × 6 m', year: '2023' },
];

export const HALLAZGOS = [
  {
    cond: 'Arena suelta y viento de tarde',
    donde: 'El Tabo, Santo Domingo, Santa María del Mar',
    costo: 'La estaca no toma. A las seis de la tarde la carpa se mueve con los invitados dentro.',
    resuelve: 'Contrapesos calculados por superficie, no estacas.',
  },
  {
    cond: 'Losa de hormigón, prohibido perforar',
    donde: 'Terminal DP World, Cementos San Juan',
    costo: 'Llega el camión, nadie puede anclar y la faena se detiene esperando una solución.',
    resuelve: 'Lastre sobre losa, con el plano firmado antes de entrar al recinto.',
  },
  {
    cond: 'Pasto sobre terreno en pendiente',
    donde: 'Fundo Leyda, Huertos de Chile, Tunquén',
    costo: 'Las mesas quedan chuecas y el agua de lluvia entra por el lado bajo.',
    resuelve: 'Piso nivelado y caída de lona orientada según la pendiente real.',
  },
  {
    cond: 'La municipalidad pide antecedentes técnicos',
    donde: 'San Antonio, Cartagena, Algarrobo',
    costo: 'Se piden dos semanas antes, no el día del montaje. Sin papeles no hay evento.',
    resuelve: 'El plano y las especificaciones salen con la propuesta.',
  },
];

export const PASOS = [
  { n: 1, icon: 'map-pin', title: 'Visita técnica sin costo', body: 'Vamos al terreno, medimos y fotografiamos. Sin cargo en Santiago y la Región de Valparaíso.' },
  { n: 2, icon: 'ruler', title: 'Propuesta con plano y dimensiones', body: 'Recibe la huella exacta, el área de seguridad y el valor. Antes de firmar.' },
  { n: 3, icon: 'hard-hat', title: 'Montaje y anclaje certificado', body: 'Estacas o contrapesos según el terreno. Sin detener la operación del sitio.' },
  { n: 4, icon: 'truck', title: 'Retiro', body: 'En la ventana acordada, con el terreno como lo encontramos.' },
];

export const SERVICIOS = [
  {
    icon: 'tent', name: 'Carpas estructurales', photo: 'santamaria-2',
    preset: { personas: 150, formato: 'banquete' },
    lead: 'Estructura de aluminio y lona impermeable, anclada según el terreno. Es el servicio base y el que sostiene todo lo demás.',
    b2b: 'Montaje sin detener la operación, antecedentes técnicos para permisos, factura.',
    b2c: 'Se ve limpia por dentro, resiste el viento del litoral y se monta el día anterior.',
    specs: ['6 × 12 m', '10 × 15 m', '10 × 20 m', '10 × 30 m'],
  },
  {
    icon: 'layout-grid', name: 'Pistas de baile y piso', photo: 'pista-1',
    preset: { producto: 'Pista de baile 6 × 6' },
    lead: 'Piso nivelado sobre pasto, arena o tierra. Pista de baile con terminación damero.',
    b2b: 'Superficie segura para actividades municipales y ferias sobre terreno irregular.',
    b2c: 'La pista queda a nivel, sin tacos hundiéndose en el pasto.',
    specs: ['Pista 6 × 6 m', 'Piso a medida'],
  },
  {
    icon: 'armchair', name: 'Mobiliario y equipamiento', photo: 'leyda-2',
    preset: { personas: 120, formato: 'banquete' },
    lead: 'Mesas, sillas, mantelería, iluminación y calefacción, coordinados con la carpa.',
    b2b: 'Una sola orden de compra en vez de cuatro proveedores distintos.',
    b2c: 'Llega todo junto y montado. Usted no arrienda sillas por separado.',
    specs: ['[[CONFIRMAR: inventario]]'],
  },
  {
    icon: 'users', name: 'Promotores y personal de evento', photo: 'cata-1',
    preset: { personas: 200, formato: 'coctel' },
    lead: 'Promotores, anfitriones y personal de apoyo con uniforme identificado.',
    b2b: 'Personal para activaciones, inauguraciones y stands de feria.',
    b2c: 'Anfitriones para recibir invitados y coordinar el programa.',
    specs: ['[[CONFIRMAR: perfiles y tarifas]]'],
  },
  {
    icon: 'ruler', name: 'Visita técnica y plano de montaje', photo: 'armada-2',
    preset: { personas: 150, formato: 'ceremonia' },
    lead: 'Vamos al terreno, medimos y entregamos la huella exacta con el área de seguridad.',
    b2b: 'El plano es el documento que la municipalidad o el puerto va a pedir.',
    b2c: 'Sabe exactamente cuánto ocupa la carpa antes de decidir.',
    specs: ['Sin costo en Santiago y Valparaíso'],
  },
  {
    icon: 'calendar-check', name: 'Producción integral del evento', photo: 'bordecostero-1',
    preset: { personas: 300, formato: 'feria' },
    lead: 'Coordinación de proveedores, cronograma de montaje y presencia en terreno el día del evento.',
    b2b: 'Un interlocutor único responsable de plazos y cumplimiento.',
    b2c: 'Alguien de la empresa está en el lugar mientras el evento ocurre.',
    specs: ['[[CONFIRMAR: alcance del servicio]]'],
  },
];

/* Una fila por entrada de INVENTARIO, en el mismo orden.
   `tipo` y `medida` son preliminares (ver CATALOGO_PRELIMINAR); capacidades y
   precios nunca se inventaron y siguen marcados. */
export const CATALOGO = {
  columns: ['Producto', 'Medida', 'Superficie', 'Sentados', 'Cóctel', 'Inversión'],
  rows: [
    ['Pabellón', '6 × 12 m', '72 m²', '[[CONF.]]', '[[CONF.]]', '[[CONF.]]'],
    ['Estructural', '10 × 15 m', '150 m²', '[[CONF.]]', '[[CONF.]]', '[[CONF.]]'],
    ['Estructural', '10 × 20 m', '200 m²', '[[CONF.]]', '[[CONF.]]', '[[CONF.]]'],
    ['Estructural', '10 × 30 m', '300 m²', '[[CONF.]]', '[[CONF.]]', '[[CONF.]]'],
    ['Pista de baile', '6 × 6 m', '36 m²', '—', '—', '[[CONF.]]'],
  ],
  note: 'Los valores definitivos se emiten tras la visita técnica.',
  aviso: 'Catálogo preliminar. Los tipos y medidas de esta sección son estructuras verosímiles puestas para que el configurador funcione, no la flota real de Jaivanni. [[CONFIRMAR: inventario real — tipos, medidas, capacidades y rangos de inversión]]',
};

/* EL CATÁLOGO NO ESTÁ CONFIRMADO.
   ---------------------------------------------------------------------------
   Estos tipos y medidas no vienen de Jaivanni. Salieron del brief de diseño
   (`PROMPT-CLAUDE-DESIGN-JAIVANNI.md`), que en su sección 14 lista
   "Inventario real: tipos y medidas de carpa" como dato FALTANTE, y el design
   system los rotula como ilustrativos en su caveat 7. Son estructuras
   verosímiles, no la flota real.

   Se dejan porque el configurador y el modelo 3D necesitan números para
   funcionar, pero la interfaz los marca como preliminares en vez de mostrarlos
   como hechos. Al llegar el catálogo real se reemplaza esta lista y se pone
   `PRELIMINAR = false`; nada más cambia. */
export const CATALOGO_PRELIMINAR = true;

export const INVENTARIO = [
  { label: 'Pabellón 6 × 12', w: 12, d: 6, tipo: 'carpa' },
  { label: 'Estructural 10 × 15', w: 15, d: 10, tipo: 'carpa' },
  { label: 'Estructural 10 × 20', w: 20, d: 10, tipo: 'carpa' },
  { label: 'Estructural 10 × 30', w: 30, d: 10, tipo: 'carpa' },
  /* La pista de baile sí es un producto real y documentado: hay una carpeta
     entera del archivo 2023 dedicada a ella. Antes quedaba fuera de las tarjetas
     porque no es una carpa y el componente sólo sabía dibujar carpas — un error
     de implementación, no una decisión. */
  { label: 'Pista de baile 6 × 6', w: 6, d: 6, tipo: 'piso' },
];

/* Los cuatro pisos sobre los que se monta, con el anclaje que le corresponde a
   cada uno.

   Esto es la tesis técnica del sitio hecha interfaz: la página repite que «el
   anclaje cambia según el terreno», y hasta ahora el modelo 3D mostraba siempre
   hormigón. Cambiar el piso en el configurador muestra la superficie real y
   dice, en la misma pantalla, qué implica para el montaje. */
export const PISOS = [
  {
    id: 'pasto', label: 'Pasto',
    textura: '/assets/texture/piso-pasto.webp', escala: 2.4,
    anclaje: 'Estaca larga. Es el piso que mejor toma, siempre que abajo haya tierra y no relleno.',
  },
  {
    id: 'arena', label: 'Arena',
    textura: '/assets/texture/piso-arena.webp', escala: 3.0,
    anclaje: 'Contrapesos calculados por superficie. La estaca no toma en arena suelta, y el viento de tarde del litoral es el que manda.',
  },
  {
    id: 'pavimento', label: 'Pavimento',
    textura: '/assets/texture/piso-pavimento.webp', escala: 3.2,
    anclaje: 'Lastre sobre losa, sin perforar. Es lo que exigen los terminales portuarios y las plantas.',
  },
  {
    id: 'tierra', label: 'Tierra',
    textura: '/assets/texture/piso-tierra.webp', escala: 2.6,
    anclaje: 'Estaca, con nivelación previa si el terreno tiene pendiente.',
  },
];

export const FORMATOS = [
  { id: 'banquete', label: 'Banquete', m2: 1.4, note: 'Mesas redondas de 10' },
  { id: 'coctel', label: 'Cóctel', m2: 0.8, note: 'De pie, mesas altas' },
  { id: 'ceremonia', label: 'Ceremonia', m2: 1.0, note: 'Sillas en filas' },
  { id: 'feria', label: 'Feria', m2: 2.0, note: 'Stands y circulación' },
];

export const PRINCIPIOS = [
  { icon: 'ruler', t: 'Nadie cotiza sin ver el terreno', b: 'Cotizar por teléfono es improvisar. Vamos, medimos y recién entonces ponemos un número.' },
  { icon: 'file-text', t: 'El plano va antes de la firma', b: 'Usted sabe qué ocupa la carpa, dónde queda el área de seguridad y qué se ancla, antes de comprometerse.' },
  { icon: 'shield-check', t: 'El anclaje no se improvisa', b: 'Estacas o contrapesos según piso. Es el punto donde una carpa deja de ser decoración y pasa a ser estructura.' },
  { icon: 'users', t: 'Alguien de la empresa está en el evento', b: 'No entregamos la carpa y desaparecemos. Hay un responsable en terreno el día que importa.' },
];

/* "Instalando en Viña Leyda desde 2015" venía del nombre de la carpeta del
   archivo: «Carpa Viña Leyda En San Juan (desde el 2015 que instalamos ahí)».
   El dato es real, pero como titular no se entendía — parecía el comienzo de una
   frase cortada. Dicho como años de relación con un cliente que cualquiera
   reconoce, se lee solo. */
/* Los 35 años son el activo más grande que tiene la empresa y no estaban en
   ninguna parte del sitio. Van primero, porque en este rubro la antigüedad es
   literalmente la garantía: una carpa mal anclada se cae una vez, y una empresa
   que lleva 35 años montando es una que no la ha cagado. */
export const CIFRAS = [
  { k: 'Años de experiencia', v: '35+' },
  { k: 'Años montando para Viña Leyda', v: '15' },
  { k: 'Regiones con cobertura', v: 'RM + V' },
  { k: 'Visita técnica', v: 'Sin costo' },
];

export const EXPERIENCIA = {
  anios: '35+',
  desde: 1990,
  leyda: '15',
};

export const FAQS = [
  ['¿Resiste el viento del litoral?', 'Anclamos con estacas o contrapesos según el terreno, y el criterio queda escrito en el plano de montaje que recibe antes de firmar. [[CONFIRMAR: certificación de resistencia al viento]]'],
  ['¿Qué pasa si llueve?', 'Las carpas estructurales son impermeables y se montan con caída para evacuar el agua. [[CONFIRMAR: certificación de impermeabilidad]]'],
  ['¿Necesito permiso municipal?', 'Depende de la comuna y del tipo de evento. En la visita técnica le decimos qué necesita y le entregamos los antecedentes técnicos que le van a pedir.'],
  ['¿Con cuánta anticipación reservo?', '[[CONFIRMAR: plazo recomendado]]. En temporada alta de matrimonios y licenciaturas conviene reservar antes.'],
  ['¿Sirve sobre pasto, arena o pavimento?', 'Sobre los cuatro: pasto, arena, tierra y pavimento. El sistema de anclaje cambia en cada caso y eso se define en la visita.'],
  ['¿Incluye piso, iluminación y calefacción?', '[[CONFIRMAR: qué incluye el arriendo base y qué es adicional]]'],
  ['¿Trabajan con órdenes de compra y licitaciones?', 'Sí. Montamos para municipalidades, puertos e instituciones públicas, así que la documentación está resuelta.'],
  ['¿Emiten factura?', 'Sí, a nombre de [[CONFIRMAR: razón social]], RUT [[CONFIRMAR: RUT]].'],
  ['¿Qué pasa si el evento se posterga?', '[[CONFIRMAR: política de reprogramación]]'],
  ['¿También arriendan sin montaje?', '[[CONFIRMAR: si existe la opción de retiro en bodega]]'],
];

/* Ocho fotografías de la selección propia del cliente, todas horizontales
   verificadas, para la vitrina del home. Se referencian por id de la galería en
   vez de importar gallery.json, que son 65 KB y vive en su propio chunk. */
export const DESTACADAS = [
  'seleccion-001', 'seleccion-021', 'seleccion-035', 'seleccion-039',
  'seleccion-043', 'seleccion-051', 'seleccion-059', 'seleccion-063',
];


/* ---------------------------------------------------------------------------
   SEO
   ---------------------------------------------------------------------------
   El dominio vive acá y en ningún otro lugar. `index.html`, el sitemap, los
   canonical y el JSON-LD se generan a partir de esta constante, así que mover el
   sitio a otro dominio es cambiar esta línea y volver a construir.

   Confirmado por el cliente: jaivannicarpas.cl. Ojo con el orden de las
   palabras — no es carpasjaivanni.cl, que es lo que decía el borrador.

   Si algún día el sitio se muda, esto se cambia ANTES de pedir indexación: un
   canonical que apunta a un dominio que no responde le dice a Google que la
   página buena está en otro lado, y deja de mostrar la que sí existe. */
export const SITIO = {
  url: 'https://jaivannicarpas.cl',
  nombre: 'Carpas Jaivanni',
  idioma: 'es-CL',
};

/* Título y descripción reales por ruta.

   Un SPA sirve el mismo index.html en todas las URL, así que sin esto las seis
   páginas comparten título, descripción y canonical — y Google las trata como
   duplicados de la portada. Cada texto está escrito para el resultado de
   búsqueda, no copiado del H1: el título va bajo los ~60 caracteres y la
   descripción bajo los ~155, que es donde cortan los buscadores.

   `cambios` y `prioridad` alimentan el sitemap. La portada y Servicios son las
   que cambian y las que se quieren posicionar; la política de privacidad existe
   por obligación legal y no compite por nada. */
export const SEO = {
  home: {
    titulo: 'Arriendo de carpas estructurales en Santiago y Valparaíso | Jaivanni',
    descripcion:
      'Carpas estructurales montadas y ancladas en Santiago y la Región de Valparaíso. Visita técnica sin costo y plano de montaje antes de firmar. 35 años de experiencia.',
    prioridad: '1.0',
    cambios: 'monthly',
  },
  servicios: {
    titulo: 'Servicios: carpas, pisos, mobiliario y montaje | Carpas Jaivanni',
    descripcion:
      'Carpas estructurales, pistas de baile, mobiliario, personal y producción integral. Configure su carpa según el número de personas y vea el modelo en 3D.',
    prioridad: '0.9',
    cambios: 'monthly',
  },
  casos: {
    titulo: 'Casos: montajes para puertos, municipalidades y viñas | Jaivanni',
    descripcion:
      'Montajes reales para DP World, Puerto San Antonio, la Armada de Chile, Viña Leyda y municipalidades. Fotografías tomadas en terreno, con la comuna de cada una.',
    prioridad: '0.8',
    cambios: 'monthly',
  },
  galeria: {
    titulo: 'Galería: 466 fotografías de montajes reales | Carpas Jaivanni',
    descripcion:
      'Archivo fotográfico de carpas montadas entre 2022 y 2024 en Santiago y la Región de Valparaíso. Ninguna imagen es de catálogo ni de banco de fotos.',
    prioridad: '0.7',
    cambios: 'monthly',
  },
  nosotros: {
    titulo: '35 años montando carpas en Chile | Carpas Jaivanni',
    descripcion:
      'Inversiones Bauzá Tapia Ltda. lleva 35 años montando carpas estructurales, quince de ellos con Viña Leyda. Cobertura en Santiago y toda la Región de Valparaíso.',
    prioridad: '0.7',
    cambios: 'yearly',
  },
  contacto: {
    titulo: 'Cotizar una carpa | Carpas Jaivanni',
    descripcion:
      'Pida su cotización sin costo. Con la fecha y la comuna basta para empezar. Respondemos el mismo día por WhatsApp o correo.',
    prioridad: '0.9',
    cambios: 'yearly',
  },
  privacidad: {
    titulo: 'Política de privacidad | Carpas Jaivanni',
    descripcion:
      'Qué datos pedimos, para qué los usamos y cómo se eliminan, según la Ley 19.628 sobre protección de la vida privada.',
    prioridad: '0.2',
    cambios: 'yearly',
  },
};

export const RUTAS_EXTRA = [
  { id: 'privacidad', label: 'Política de privacidad', path: '/privacidad' },
];

export const PAGES = [
  { id: 'home', label: 'Inicio', path: '/' },
  { id: 'servicios', label: 'Servicios', path: '/servicios' },
  { id: 'casos', label: 'Casos', path: '/casos' },
  { id: 'galeria', label: 'Galería', path: '/galeria' },
  { id: 'nosotros', label: 'Nosotros', path: '/nosotros' },
  { id: 'contacto', label: 'Contacto', path: '/contacto' },
];

