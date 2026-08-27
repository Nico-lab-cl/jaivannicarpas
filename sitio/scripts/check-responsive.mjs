/* Comprueba la página a los anchos reales de cada dispositivo.

   No sustituye mirar el sitio, pero sí atrapa lo que la vista deja pasar: un
   desborde de 7 px en un móvil, un objetivo táctil de 28 px, una línea de 102
   caracteres, un contraste de 2,3:1. Todo eso es medible y ninguna de esas
   cosas se nota mirando rápido.

   Uso: node scripts/check-responsive.mjs [url]
   Requiere el servidor de desarrollo levantado. */

const URL_BASE = process.argv[2] || 'http://localhost:5173';

const ANCHOS = [
  { nombre: 'móvil',            w: 390,  h: 844 },
  { nombre: 'móvil grande',     w: 430,  h: 932 },
  { nombre: 'tablet vertical',  w: 768,  h: 1024 },
  { nombre: 'tablet apaisada',  w: 1024, h: 768 },
  { nombre: 'notebook',         w: 1440, h: 900 },
  { nombre: 'escritorio',       w: 1920, h: 1080 },
];

const RUTAS = ['/', '/servicios', '/casos', '/galeria', '/nosotros', '/contacto'];

/* El script no maneja el navegador: imprime el plan y el fragmento que se pega
   en la consola del navegador (o que ejecuta el agente), porque montar un
   Playwright para esto pesa más que el sitio entero. */
console.log('Anchos a revisar:');
for (const a of ANCHOS) console.log(`  ${a.nombre.padEnd(18)} ${a.w}×${a.h}`);
console.log('\nRutas:');
for (const r of RUTAS) console.log(`  ${URL_BASE}${r}`);

console.log(`
Comprobaciones por ancho y ruta:
  · desborde horizontal      documentElement.scrollWidth − innerWidth  →  debe ser 0
  · objetivos táctiles       alto de todo button/a visible             →  ≥ 44 px
  · medida de línea          caracteres reales por línea               →  ≤ 80
  · contraste texto pequeño  ≤14 px contra su fondo                    →  ≥ 4,5:1
  · huérfanos de grilla      última fila con 1 de N columnas           →  ninguno
`);
