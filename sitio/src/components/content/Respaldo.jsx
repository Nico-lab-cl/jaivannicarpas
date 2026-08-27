import React from 'react';
import { Icon } from '../../lib/Icon.jsx';
import { EXPERIENCIA, CLIENTES } from '../../data/site.js';

/* Lo que va donde irían los testimonios.

   Un testimonio inventado y atribuido a DP World, a la Armada o a una
   municipalidad es publicidad engañosa bajo la Ley 19.496 — y ante este comprador
   en particular, que puede levantar el teléfono y preguntar, es además la forma
   más rápida de perder la venta. Así que acá no hay citas.

   Hay algo que para un comprador institucional pesa más: hechos verificables.
   Los años son públicos, los clientes tienen nombre, las fotografías se tomaron
   en sus instalaciones, y las referencias se entregan a pedido. Todo esto se
   puede comprobar, que es exactamente lo que un testimonio no permite.

   Cuando lleguen testimonios REALES —con nombre, cargo y autorización— este
   bloque se reemplaza por el componente Testimonial, que ya existe. */

const HECHOS = [
  {
    icon: 'calendar-check',
    dato: `${EXPERIENCIA.anios} años`,
    titulo: 'Operando sin interrupción',
    detalle: 'Una carpa mal anclada se cae una vez. Treinta y cinco años es el plazo en que eso no ha pasado.',
  },
  {
    icon: 'shield-check',
    dato: `${EXPERIENCIA.leyda} años`,
    titulo: 'Con el mismo cliente',
    detalle: 'Viña Leyda nos renueva desde hace quince años. Nadie renueva quince veces por precio.',
  },
  {
    icon: 'hard-hat',
    dato: `${CLIENTES.length}`,
    titulo: 'Clientes con nombre',
    detalle: 'Puertos, municipalidades, la Armada, viñas e institutos. Cada uno con su carpeta de fotos en esta misma página.',
  },
  {
    icon: 'file-text',
    dato: 'A pedido',
    titulo: 'Referencias verificables',
    detalle: 'Pida el contacto de cualquiera de ellos y se lo damos. Eso es lo que un testimonio no le deja hacer.',
  },
];

export function Respaldo({ tone = 'dark' }) {
  const dark = tone === 'dark';
  return (
    <div className="respaldo">
      {HECHOS.map((h) => (
        <article key={h.titulo} className="respaldo__item" data-dark={dark ? '1' : '0'}>
          <Icon name={h.icon} size={22} color={dark ? 'rgba(255,255,255,.75)' : 'var(--jv-grafito-700)'} />
          <span className="respaldo__dato">{h.dato}</span>
          <h3 className="respaldo__titulo">{h.titulo}</h3>
          <p className="respaldo__detalle">{h.detalle}</p>
        </article>
      ))}
    </div>
  );
}
