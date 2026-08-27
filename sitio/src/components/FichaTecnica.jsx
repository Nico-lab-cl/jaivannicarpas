import React from 'react';
import { PlanFigure } from './layout/PlanFigure.jsx';
import { Logo } from '../lib/Photo.jsx';
import { CONTACTO } from '../data/site.js';

/* The brand's whole promise is "recibe el plano antes de firmar". This is that
   sentence as an object: a one-page technical sheet the visitor can print or save
   to PDF straight from the configurator, before anyone has taken their phone
   number.

   For a municipal or port buyer that is not a nicety — it is the document they
   have to attach to a permit request, and being able to produce it in one click
   is the difference between a supplier and a contractor.

   Deliberately drawn with PlanFigure (SVG) rather than the WebGL model: vector
   prints at the printer's resolution and survives a photocopier, while a canvas
   prints as a screenshot or, in several browsers, as a blank box. */

const row = { display: 'flex', justifyContent: 'space-between', gap: 16, padding: '7px 0', borderBottom: '1px solid var(--border-hairline)' };
const key = { font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', color: 'var(--text-muted)' };
const val = { font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', fontWeight: 600, color: 'var(--text-strong)', fontVariantNumeric: 'tabular-nums', textAlign: 'right' };

function Row({ k, v }) {
  return <div style={row}><span style={key}>{k}</span><span style={val}>{v}</span></div>;
}

export function FichaTecnica({ tent, people, formato, needed, short, piso }) {
  const emitida = new Date().toLocaleDateString('es-CL', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const area = tent.w * tent.d;

  return (
    <article className="ficha" aria-label="Ficha técnica preliminar">
      <header className="ficha__head">
        <Logo variant="color" height={70} />
        <div className="ficha__id">
          <span className="eyebrow">Ficha técnica preliminar</span>
          <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}>
            Emitida el {emitida}
          </span>
        </div>
      </header>

      <h2 className="ficha__title">{tent.label}</h2>

      <div className="ficha__body">
        <div className="ficha__plan">
          <PlanFigure width={tent.w} depth={tent.d} safety={1.5} tables={formato === 'banquete' ? Math.ceil(people / 10) : 0} />
        </div>

        <div className="ficha__specs">
          <Row k="Medida nominal" v={`${tent.w} × ${tent.d} m`} />
          <Row k="Superficie cubierta" v={`${area} m²`} />
          <Row k="Altura al alero" v="2,5 m" />
          <Row k="Altura al cumbrero" v="4,4 m" />
          <Row k="Separación de pórticos" v={`${(tent.w / Math.max(2, Math.round(tent.w / 5))).toFixed(1).replace('.', ',')} m`} />
          <Row k="Área de seguridad perimetral" v="1,5 m" />
          <Row k="Superficie total requerida" v={`${(tent.w + 3) * (tent.d + 3)} m²`} />
          <Row k="Formato solicitado" v={formato} />
          <Row k="Asistentes estimados" v={`${people} personas`} />
          <Row k="Superficie necesaria" v={`${needed} m²`} />
          <Row k="Estructura" v="Aluminio, pórticos a dos aguas" />
          <Row k="Cubierta" v="Lona PVC impermeable" />
          <Row k="Tipo de piso" v={piso ? piso.label : "Por definir en visita"} />
          <Row k="Anclaje" v={piso ? piso.anclaje.split(".")[0] : "Estaca o contrapeso, según terreno"} />
        </div>
      </div>

      {short && (
        <p className="ficha__warn">
          La superficie necesaria supera la carpa mayor del catálogo. Esta ficha muestra la unidad
          más grande; el montaje definitivo combina dos estructuras y se define en la visita técnica.
        </p>
      )}

      <section className="ficha__notes">
        <h3 className="ficha__notes-title">Notas</h3>
        <ol>
          <li>
            Documento <strong>preliminar y no vinculante</strong>. Las medidas son nominales y el
            anclaje definitivo se determina en la visita técnica, según el tipo de piso.
          </li>
          <li>
            El área de seguridad perimetral de 1,5 m debe quedar libre de vehículos, tendido
            eléctrico y obstáculos en todo el contorno.
          </li>
          <li>
            Capacidades calculadas sobre superficie por persona según formato.
            [[CONFIRMAR: superficie por persona real por formato]]
          </li>
          <li>
            Resistencia al viento e impermeabilidad: [[CONFIRMAR: certificaciones]].
          </li>
          <li>
            Los valores de arriendo se emiten tras la visita técnica.
            [[CONFIRMAR: radio de visita técnica sin costo]]
          </li>
        </ol>
      </section>

      <footer className="ficha__foot">
        <span>{CONTACTO.razonSocial} · {CONTACTO.rut}</span>
        <span>{CONTACTO.telefono} · {CONTACTO.correo}</span>
        <span>Santiago y Región de Valparaíso</span>
      </footer>
    </article>
  );
}
