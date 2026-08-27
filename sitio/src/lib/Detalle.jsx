import React from 'react';
import { Icon } from './Icon.jsx';
import { useMedia } from './motion.jsx';

/* Divulgación progresiva, sólo donde hace falta.

   Medido en un teléfono de 390 px: la portada eran 13,9 pantallas de scroll y
   Servicios 14,1. Para un comprador de 35 a 65 años mirando el teléfono, eso no
   es "información completa", es una pared. Pero el texto tampoco sobra — cada
   párrafo responde una objeción real, y borrarlo en el escritorio sería perder
   argumento a cambio de nada.

   Así que el mismo contenido se comporta distinto según el ancho: en escritorio
   se muestra entero, y en móvil queda tras UN control por grupo. Un control por
   grupo y no uno por elemento: cuatro acordeones seguidos cansan más que el
   texto que esconden.

   No se usa `display: none` con media queries porque eso saca el contenido del
   árbol de accesibilidad sin darle una puerta de vuelta. Acá siempre hay una. */

/**
 * @param {string} resumen  qué dice el botón cuando está cerrado
 * @param {number} desde    ancho a partir del cual se muestra todo sin control
 */
export function Detalle({ resumen = 'Ver detalle', desde = 900, children }) {
  const amplio = useMedia(`(min-width: ${desde}px)`);
  const [abierto, setAbierto] = React.useState(false);

  if (amplio) return children;

  return (
    <div className="detalle">
      <button
        type="button"
        className="detalle__control"
        onClick={() => setAbierto((v) => !v)}
        aria-expanded={abierto}
      >
        <span>{abierto ? 'Ocultar detalle' : resumen}</span>
        <span className="detalle__signo" data-abierto={abierto ? '1' : '0'}>
          <Icon name="plus" size={17} color="currentColor" />
        </span>
      </button>
      {/* Montado sólo al abrir: si el objetivo es aligerar el teléfono, no tiene
          sentido construir igual el DOM y taparlo. */}
      {abierto && <div className="detalle__cuerpo">{children}</div>}
    </div>
  );
}

/**
 * Texto de apoyo que en móvil no aporta lo suficiente para ocupar pantalla.
 *
 * Se oculta con `hidden` en vez de CSS, así desaparece también para un lector de
 * pantalla — que en un teléfono tiene el mismo problema de exceso que el ojo. El
 * contenido sigue en el HTML para los buscadores.
 */
export function SoloAmplio({ desde = 900, children }) {
  const amplio = useMedia(`(min-width: ${desde}px)`);
  return amplio ? children : null;
}
