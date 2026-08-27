import React from 'react';
import { Button } from './actions/Button.jsx';
import { Icon } from '../lib/Icon.jsx';
import { Model } from '../three/Model.jsx';
import { useRouter } from '../router.jsx';
import { INVENTARIO, CATALOGO, CATALOGO_PRELIMINAR } from '../data/site.js';

/* The catalogue, drawn instead of tabulated.

   This was a table: six columns of text on white, where "10 × 15 m" and
   "10 × 30 m" look equally big because they are the same number of characters.
   The one thing a buyer actually needs from a catalogue — how much bigger is the
   next one up — was the one thing the table could not show.

   So every tent is drawn as a footprint on ONE shared scale. The 10 × 30 is
   visibly twice the 10 × 15, the 6 × 12 is visibly the small one, and the
   comparison happens in the eye before anyone reads a figure. Selecting a card
   drives the 3D model beside it, so the flat plan and the standing structure are
   always the same tent. */

const MAX_W = Math.max(...INVENTARIO.map((t) => t.w));
const MAX_D = Math.max(...INVENTARIO.map((t) => t.d));

/** Footprint at true relative scale, with the bay lines that make it structural. */
function Silhouette({ tent, active }) {
  const PAD = 3;
  const vbW = MAX_W + PAD * 2;
  const vbH = MAX_D + PAD * 2;
  const x = (vbW - tent.w) / 2;
  const y = (vbH - tent.d) / 2;
  const bays = Math.max(2, Math.round(tent.w / 5));

  return (
    <svg
      viewBox={`0 0 ${vbW} ${vbH}`}
      width="100%"
      role="img"
      aria-label={`Huella de ${tent.w} por ${tent.d} metros, comparada a escala con el resto del catálogo`}
      style={{ display: 'block', overflow: 'visible' }}
    >
      {/* the largest tent, ghosted, as the constant reference */}
      <rect
        x={(vbW - MAX_W) / 2} y={(vbH - MAX_D) / 2} width={MAX_W} height={MAX_D}
        fill="none" stroke="var(--jv-grafito-200)" strokeWidth="0.28" strokeDasharray="1 1"
      />
      <rect
        x={x} y={y} width={tent.w} height={tent.d}
        fill={active ? 'rgba(234,104,82,.07)' : 'var(--jv-grafito-100)'}
        stroke={active ? 'var(--jv-coral)' : 'var(--jv-grafito-700)'}
        strokeWidth="0.34"
      />
      {Array.from({ length: bays - 1 }, (_, i) => (
        <line
          key={i}
          x1={x + (tent.w / bays) * (i + 1)} y1={y}
          x2={x + (tent.w / bays) * (i + 1)} y2={y + tent.d}
          stroke="var(--jv-grafito-300)" strokeWidth="0.18" strokeDasharray="0.5 0.9"
        />
      ))}
    </svg>
  );
}

function Card({ tent, row, active, onSelect }) {
  const area = tent.w * tent.d;
  const [, medida, superficie, sentados, coctel, inversion] = row;
  const tipo = row[0];

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      className="carpa"
      data-active={active ? '1' : '0'}
    >
      <span className="carpa__tipo">{tipo}</span>
      <span className="carpa__medida">{medida}</span>

      <span className="carpa__plan"><Silhouette tent={tent} active={active} /></span>

      <span className="carpa__area">{superficie}</span>

      <span className="carpa__caps">
        <span><em>Sentados</em><b>{sentados}</b></span>
        <span><em>Cóctel</em><b>{coctel}</b></span>
        <span><em>Inversión</em><b>{inversion}</b></span>
      </span>
    </button>
  );
}

/**
 * @param {boolean} compact  cards only, no 3D stage. The home page already
 *   carries two WebGL panels; a third would cost more than it explains, and the
 *   full version lives one click away on Servicios.
 */
export function Catalogo({ compact = false }) {
  const { go } = useRouter();
  const [i, setI] = React.useState(2); // the 10 × 20, most-requested size
  const tent = INVENTARIO[i];

  const esPiso = tent.tipo === 'piso';

  return (
    <div className="catalogo">
      {CATALOGO_PRELIMINAR && (
        <p className="catalogo__aviso">
          <Icon name="triangle-alert" size={18} color="var(--jv-warning)" />
          <span>{CATALOGO.aviso}</span>
        </p>
      )}

      <div className="catalogo__cards">
        {INVENTARIO.map((t, n) => (
          <Card key={t.label} tent={t} row={CATALOGO.rows[n]} active={n === i} onSelect={() => setI(n)} />
        ))}
      </div>

      {!compact && (
        <div className="catalogo__stage">
          <Model
            width={tent.w} depth={tent.d} height={420} tipo={tent.tipo}
            label={tent.label}
            hint={esPiso
              ? 'Arrastre para girar. Terminación damero, la misma que montamos en Algarrobo.'
              : 'Arrastre para girar. Elija otra medida arriba y la estructura se redibuja.'}
          />
          <div className="catalogo__aside">
            <h3 style={{ font: 'var(--type-h3)', margin: 0 }}>{tent.label}</h3>
            <dl className="catalogo__specs">
              {(esPiso
                ? [
                    ['Huella', `${tent.w} × ${tent.d} m`],
                    ['Superficie', `${tent.w * tent.d} m²`],
                    ['Terminación', 'Damero'],
                    ['Base', 'Piso nivelado sobre pasto, arena o tierra'],
                  ]
                : [
                    ['Huella', `${tent.w} × ${tent.d} m`],
                    ['Superficie', `${tent.w * tent.d} m²`],
                    ['Pórticos', `${Math.max(2, Math.round(tent.w / 5))} vanos`],
                    ['Altura al cumbrero', '4,4 m'],
                    ['Con área de seguridad', `${(tent.w + 3) * (tent.d + 3)} m²`],
                  ]
              ).map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <div className="row">
              <Button withArrow onClick={() => go('contacto')}>Cotizar esta medida</Button>
            </div>
          </div>
        </div>
      )}


      <p className="catalogo__note measure">{CATALOGO.note}</p>
    </div>
  );
}
