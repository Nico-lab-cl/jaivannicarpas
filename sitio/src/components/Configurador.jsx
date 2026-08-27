import React from 'react';
import { Button } from './actions/Button.jsx';
import { Icon } from '../lib/Icon.jsx';
import { Model } from '../three/Model.jsx';
import { useRouter } from '../router.jsx';
import { FichaTecnica } from './FichaTecnica.jsx';
import { Detalle } from '../lib/Detalle.jsx';
import { useMedia } from '../lib/motion.jsx';
import { FORMATOS, INVENTARIO, PISOS } from '../data/site.js';

const KEY = 'jv:cotizacion';

/** What the configurator hands the quote form, so it opens partly answered. */
export function readPrefill() {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function Stat({ k, v }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, paddingTop: 'var(--space-3)', borderTop: '1px solid var(--border-hairline)' }}>
      <span className="eyebrow">{k}</span>
      <span style={{ font: 'var(--type-h4)', fontSize: '1.25rem', color: 'var(--text-strong)', fontVariantNumeric: 'tabular-nums' }}>{v}</span>
    </div>
  );
}

/**
 * The planner stops imagining and starts seeing.
 *
 * Headcount and format pick a real tent out of the catalogue, and the 3D model
 * beside it is generated from that tent's own dimensions — so the structure the
 * visitor rotates is the one they would be quoted, not an illustration. The
 * result is handed to the quote form rather than asked for a second time.
 */
/**
 * @param {{personas?: number, formato?: string, producto?: string}} preset
 *   Lo que trae el visitante al llegar desde una tarjeta de servicio. `producto`
 *   fija una unidad concreta del inventario (la pista de baile, que no se
 *   dimensiona por número de personas). Nada de esto bloquea el configurador:
 *   en cuanto el visitante mueve el deslizador, vuelve a elegir solo.
 */
export function Configurador({ preset }) {
  const { go } = useRouter();
  const [people, setPeople] = React.useState(preset?.personas ?? 150);
  const [formato, setFormato] = React.useState(preset?.formato ?? 'banquete');
  const [productoFijo, setProductoFijo] = React.useState(preset?.producto ?? null);
  const [pisoId, setPisoId] = React.useState('pavimento');
  /* Un teléfono no imprime y no tiene espacio para el texto largo de ayuda.
     El configurador funciona igual en los dos; sólo dice menos donde cabe menos. */
  const angosto = !useMedia('(min-width: 900px)');
  const piso = PISOS.find((x) => x.id === pisoId);

  /* Un preset que llega después del montaje (el visitante hace clic en otra
     tarjeta sin salir de la página) tiene que aplicarse igual. */
  React.useEffect(() => {
    if (!preset) return;
    if (preset.personas != null) setPeople(preset.personas);
    if (preset.formato) setFormato(preset.formato);
    setProductoFijo(preset.producto ?? null);
  }, [preset]);

  /* Only tents can be sized to a headcount — the dance floor is a separate
     product that happens to live in the same inventory list. */
  const carpas = React.useMemo(() => INVENTARIO.filter((t) => t.tipo === 'carpa'), []);

  const f = FORMATOS.find((x) => x.id === formato);
  const needed = Math.round(people * f.m2);
  const auto = carpas.find((t) => t.w * t.d >= needed) || carpas[carpas.length - 1];
  const fijo = productoFijo ? INVENTARIO.find((t) => t.label === productoFijo) : null;
  const pick = fijo || auto;
  const short = !fijo && pick.w * pick.d < needed;

  /* Mover el deslizador es la señal de que el visitante quiere dimensionar por
     su cuenta, así que suelta el producto fijado. Esto es lo que mantiene el
     configurador «igual de configurable» después de llegar con un preset. */
  const cambiarPersonas = (n) => { setPeople(n); setProductoFijo(null); };

  const cotizar = () => {
    try {
      sessionStorage.setItem(KEY, JSON.stringify({
        personas: String(people),
        tipo: formato === 'banquete' ? 'Matrimonio' : formato === 'feria' ? 'Feria' : '',
        piso: piso.label,
      }));
    } catch { /* private mode: the form simply opens empty */ }
    go('contacto');
  };

  return (
    <div className="cols cols--2" style={{ alignItems: 'start' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          <label htmlFor="people" className="eyebrow">Número de personas</label>
          <output htmlFor="people" style={{ font: 'var(--type-h2)', letterSpacing: 'var(--ls-display)', color: 'var(--text-strong)', fontVariantNumeric: 'tabular-nums' }}>
            {people}
          </output>
          <input
            id="people" name="people" type="range" min="20" max="600" step="10"
            value={people} onChange={(e) => cambiarPersonas(+e.target.value)}
            style={{ width: '100%', accentColor: 'var(--jv-grafito-700)', height: 32 }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', color: 'var(--text-muted)' }}>
            <span>20</span><span>600</span>
          </div>
        </div>

        <fieldset style={{ border: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          <legend className="eyebrow" style={{ padding: 0, marginBottom: 'var(--space-2)' }}>Formato</legend>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--touch-gap)' }}>
            {FORMATOS.map((o) => {
              const on = o.id === formato;
              return (
                <button
                  key={o.id} onClick={() => setFormato(o.id)} aria-pressed={on}
                  style={{
                    minHeight: 'var(--touch-min)', padding: '10px 12px', textAlign: 'left', cursor: 'pointer',
                    borderRadius: 'var(--radius-input)',
                    border: `1px solid ${on ? 'var(--border-strong)' : 'var(--border-default)'}`,
                    background: on ? 'var(--surface-inverse)' : 'transparent',
                    color: on ? 'var(--text-inverse)' : 'var(--text-body)',
                    display: 'flex', flexDirection: 'column', gap: 2, transition: 'var(--transition-hover)',
                  }}
                >
                  <span style={{ font: 'var(--type-button)' }}>{o.label}</span>
                  <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', opacity: .7 }}>{o.note}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="pisos">
          <legend className="eyebrow">Tipo de piso</legend>
          <div className="pisos__opciones">
            {PISOS.map((o) => (
              <button
                key={o.id}
                onClick={() => setPisoId(o.id)}
                aria-pressed={o.id === pisoId}
                className="piso"
                data-on={o.id === pisoId ? '1' : '0'}
              >
                <span
                  className="piso__muestra"
                  style={{ backgroundImage: `url(${o.textura})` }}
                  aria-hidden="true"
                />
                {o.label}
              </button>
            ))}
          </div>
          {/* La razón de existir del selector no es decorar el modelo: es decir
              qué cambia en el montaje. El sitio repite en cada página que el
              anclaje depende del terreno, y hasta acá era sólo una frase. */}
          <p className="piso__anclaje">
            <Icon name="anchor" size={16} color="var(--text-muted)" />
            <span>{piso.anclaje}</span>
          </p>
        </fieldset>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
          <Stat k="Superficie necesaria" v={`${needed} m²`} />
          <Stat k="Carpa sugerida" v={pick.label.replace(/^\S+\s/, '')} />
        </div>

        {fijo && (
          <p className="nota-preset">
            <Icon name="layout-grid" size={16} color="var(--text-muted)" />
            <span>Mostrando <b>{fijo.label}</b>, el producto que eligió. Mueva el deslizador para dimensionar por número de personas.</span>
          </p>
        )}

        {short && (
          <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', color: 'var(--jv-warning)', margin: 0, display: 'flex', gap: 8 }}>
            <Icon name="triangle-alert" size={17} color="var(--jv-warning)" />
            Para ese número conviene combinar dos carpas. Lo definimos en la visita técnica.
          </p>
        )}

        <div className="row">
          <Button withArrow onClick={cotizar}>Cotizar esta carpa</Button>
          {!angosto && (
            <Button variant="secondary" onClick={() => window.print()}>
              <Icon name="file-text" size={17} /> Imprimir ficha técnica
            </Button>
          )}
        </div>
        <p className="measure-tight" style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', color: 'var(--text-muted)', margin: 0 }}>
          El cotizador se abre con estos datos ya cargados.
          [[CONFIRMAR: superficie por persona real por formato]]
        </p>
      </div>

      <Model
        width={pick.w} depth={pick.d} height={440} tipo={pick.tipo} piso={piso}
        label={`Planta · ${pick.label}`}
        hint={
          angosto
            ? 'Arrastre para girar.'
            : 'Arrastre para girar. La estructura, las cotas y el perímetro de seguridad se redibujan con cada cambio.'
        }
      />

      {/* En escritorio la hoja se muestra entera y sin control: ver que el
          documento existe es la mitad del argumento, e imprimirlo es la otra.
          En un teléfono esa misma hoja son dos pantallas de filas de
          especificación colgando bajo un configurador que ya viene largo — y
          nadie imprime desde el teléfono. Ahí el argumento lo hace el propio
          botón: la ficha se nombra, y quien la quiera la abre. */}
      <div style={{ gridColumn: '1 / -1' }}>
        <Detalle resumen="Ver ficha técnica completa">
        <FichaTecnica
          tent={pick}
          people={people}
          formato={f.label}
          needed={needed}
          short={short}
          piso={piso}
        />
        </Detalle>
      </div>
    </div>
  );
}
