import React from 'react';
import { CLIENTES } from '../../data/site.js';

/* La franja de clientes, como carrusel continuo.
   ---------------------------------------------------------------------------
   SOBRE LOS LOGOS.

   Ocho de los nueve clientes corren hoy con su logo; el noveno cae al nombre
   compuesto en la tipografía de la marca, y ese es también el comportamiento de
   respaldo si mañana hay que retirar alguno.

   PENDIENTE, y es del cliente, no del código: reproducir la marca de DP World,
   el escudo de la Armada de Chile o el emblema de una municipalidad requiere
   autorización escrita de cada institución, y en el caso de la Armada el uso del
   emblema está además regulado. Jaivanni pidió publicarlos y es su decisión,
   pero conviene tener los permisos por escrito: un logo sin autorización es
   justo el detalle que un comprador institucional nota, y puede costar la
   relación que el logo venía a demostrar. Para sacar uno basta con borrar su
   campo `logo` en CLIENTES; no hay ningún otro cambio que hacer.

   El desplazamiento es continuo y lento, se detiene al pasar el cursor o al
   enfocar con el teclado, y respeta `prefers-reduced-motion`. La lista se
   duplica para que el bucle no tenga costura visible. */

function Tarjeta({ c }) {
  /* La copia duplicada existe sólo para cerrar el bucle sin costura, así que se
     esconde del lector de pantalla: si no, cada cliente se anuncia dos veces. */
  const oculta = c.dup || undefined;
  return (
    <li className="cliente" aria-hidden={oculta}>
      {c.logo ? (
        <>
          <img
            className="cliente__logo"
            src={c.logo}
            alt={c.nombre}
            loading="lazy"
            decoding="async"
          />
          {/* El nombre se mantiene en el DOM para búsqueda y lectores de
              pantalla, oculto visualmente porque el logo ya lo dice. */}
          <span className="sr-only">{c.nombre}</span>
        </>
      ) : (
        <span className="cliente__nombre">{c.nombre}</span>
      )}
      {c.detalle && <span className="cliente__detalle">{c.detalle}</span>}
    </li>
  );
}

export function ClientesCarrusel() {
  /* Duplicada una vez: la animación recorre exactamente el 50% y vuelve a cero,
     de modo que el salto cae sobre un fotograma idéntico y no se ve. */
  const items = React.useMemo(
    () => [
      ...CLIENTES.map((c, i) => ({ ...c, key: `a${i}` })),
      ...CLIENTES.map((c, i) => ({ ...c, key: `b${i}`, dup: true })),
    ],
    []
  );

  return (
    <div className="clientes">
      <div className="clientes__pista">
        <ul className="clientes__lista" style={{ '--n': CLIENTES.length }}>
          {items.map((c) => <Tarjeta key={c.key} c={c} />)}
        </ul>
      </div>
    </div>
  );
}
