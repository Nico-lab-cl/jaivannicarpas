import React from 'react';
import { Button } from '../components/actions/Button.jsx';
import { SectionHeading } from '../components/layout/SectionHeading.jsx';
import { Catalogo } from '../components/Catalogo.jsx';
import { Section, PageHero, ListaNumerada } from '../chrome/Chrome.jsx';
import { Reveal, RevealGroup, DrawRule, useMedia } from '../lib/motion.jsx';
import { Photo } from '../lib/Photo.jsx';
import { Icon } from '../lib/Icon.jsx';
import { Configurador } from '../components/Configurador.jsx';
import { useRouter } from '../router.jsx';
import { SERVICIOS, PASOS } from '../data/site.js';

function ServicioCard({ s, audience, onElegir }) {
  const [hover, setHover] = React.useState(false);
  const angosto = !useMedia('(min-width: 900px)');
  const text = audience === 'b2b' ? s.b2b : audience === 'b2c' ? s.b2c : null;
  return (
    <button
      type="button"
      className="servicio"
      onClick={() => onElegir(s)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      aria-label={`${s.name} — configurar y ver el modelo 3D`}
    >
      <div className="well well--wide" style={{ borderRadius: 0 }}>
        <Photo
          name={s.photo} alt="" ratio="wide" sizes="(min-width: 1000px) 30vw, 100vw"
          style={{
            objectPosition: 'center 45%',
            filter: hover ? 'none' : 'saturate(.88)',
            transform: hover ? 'scale(1.03)' : 'none',
            transition: 'filter var(--dur-base) var(--ease-standard), transform 520ms var(--ease-out)',
          }}
        />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', padding: 'var(--pad-card)', flex: 1 }}>
        <Icon name={s.icon} size={26} color="var(--jv-grafito-700)" />
        <h3 style={{ font: 'var(--type-h4)', fontSize: '1.125rem', margin: 0 }}>{s.name}</h3>
        <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-small)', color: 'var(--text-muted)', margin: 0 }}>{s.lead}</p>
        {text && (
          <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', color: 'var(--text-body)', margin: 0, paddingTop: 'var(--space-3)', borderTop: '1px solid var(--border-hairline)' }}>
            {text}
          </p>
        )}
        {/* Las fichas numéricas se van en el teléfono. No es información que se
            pierda: esta tarjeta lleva al configurador, y el configurador muestra
            esas mismas medidas completas y sobre el modelo. Repetirlas acá, seis
            veces apiladas, es lo que convierte la página en un muro. */}
        <div hidden={angosto} style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--touch-gap)', paddingTop: 'var(--space-4)' }}>
          {s.specs.map((sp) => (
            <span key={sp} style={{
              font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', color: 'var(--text-muted)',
              padding: '5px 9px', borderRadius: 'var(--radius-input)',
              boxShadow: 'inset 0 0 0 1px var(--border-hairline)', fontVariantNumeric: 'tabular-nums',
            }}>{sp}</span>
          ))}
        </div>

        {/* La flecha baja, no avanza: dice hacia dónde va la página, que es lo
            que hace que el desplazamiento después se sienta consecuencia del
            clic y no un salto. */}
        <span className="servicio__ir">
          Configurar y ver en 3D
          <Icon name="chevron-right" size={17} style={{ transform: 'rotate(90deg)' }} />
        </span>
      </div>
    </button>
  );
}

/* The same service argued for a municipality or for a wedding. One toggle, one
   line per card — splitting the brand in two would cost the crossover argument. */
function AudienceToggle({ value, onChange }) {
  return (
    <div
      role="group" aria-label="Perfil de cliente"
      style={{
        display: 'inline-flex', flexWrap: 'wrap', gap: 4, padding: 4,
        borderRadius: 'var(--radius-pill)', background: 'var(--surface-sunken)',
        boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
      }}
    >
      {[['all', 'Todo'], ['b2b', 'Empresas e instituciones'], ['b2c', 'Eventos particulares']].map(([id, label]) => {
        const on = id === value;
        return (
          <button
            key={id} onClick={() => onChange(id)} aria-pressed={on}
            style={{
              minHeight: 'var(--touch-min)', padding: '0 18px', border: 'none', borderRadius: 'var(--radius-pill)',
              cursor: 'pointer', font: 'var(--type-button)', letterSpacing: 'var(--ls-button)',
              background: on ? 'var(--surface-inverse)' : 'transparent',
              color: on ? 'var(--text-inverse)' : 'var(--text-body)',
              transition: 'var(--transition-hover)',
            }}
          >{label}</button>
        );
      })}
    </div>
  );
}

function FaqDark({ q, a }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div style={{ borderBottom: '1px solid rgba(255,255,255,.18)' }}>
      <button
        onClick={() => setOpen((o) => !o)} aria-expanded={open}
        style={{
          width: '100%', minHeight: 'var(--touch-min)', display: 'flex', gap: 'var(--space-4)',
          alignItems: 'center', justifyContent: 'space-between', padding: 'var(--space-4) 0',
          background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left',
          font: 'var(--type-h4)', fontSize: '1rem', color: 'var(--text-inverse)',
        }}
      >
        <span>{q}</span>
        <span style={{ transform: open ? 'rotate(45deg)' : 'none', transition: 'transform var(--dur-base) var(--ease-standard)' }}>
          <Icon name="plus" size={18} color="rgba(255,255,255,.6)" />
        </span>
      </button>
      <div style={{ overflow: 'hidden', maxHeight: open ? 220 : 0, transition: 'max-height var(--dur-slow) var(--ease-standard)' }}>
        <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-small)', color: 'rgba(255,255,255,.72)', margin: '0 0 var(--space-6)', maxWidth: '46ch' }}>{a}</p>
      </div>
    </div>
  );
}

export function Servicios() {
  const { go } = useRouter();
  const [audience, setAudience] = React.useState('all');
  const [preset, setPreset] = React.useState(null);
  const configRef = React.useRef(null);

  /* Elegir un servicio carga el configurador con ese proyecto y baja hasta él.

     El desplazamiento es suave salvo que el visitante haya pedido menos
     movimiento, en cuyo caso salta — que sigue siendo llegar, sin el viaje. El
     foco va al configurador además del scroll: sin eso, quien navega con teclado
     hace clic, la página se mueve, y su cursor sigue arriba en la tarjeta. */
  const elegir = (s) => {
    setPreset({ ...s.preset, _n: Date.now() });
    const nodo = configRef.current;
    if (!nodo) return;
    const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    nodo.scrollIntoView({ behavior: suave ? 'smooth' : 'auto', block: 'start' });
    /* Tras el desplazamiento, no durante: mover el foco antes lo interrumpe. */
    window.setTimeout(() => nodo.focus({ preventScroll: true }), suave ? 620 : 0);
  };

  return (
    <>
      <PageHero
        hero="servicios" eyebrow="Servicios"
        title="Seis servicios que casi siempre se contratan juntos"
        lead="Puede arrendar sólo la carpa. La mayoría termina pidiendo el piso, el mobiliario y alguien que coordine el montaje, así que lo ofrecemos como una sola orden."
        leadCorto="Puede arrendar sólo la carpa, o las seis cosas en una orden."
      />

      <Section>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
          <Reveal>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <p style={{ font: 'var(--type-body)', color: 'var(--text-muted)', margin: 0, maxWidth: '44ch' }}>
                El mismo servicio se explica distinto según quién pregunte. Elija su caso.
              </p>
              <AudienceToggle value={audience} onChange={setAudience} />
            </div>
          </Reveal>
          <DrawRule />
          <RevealGroup step={60} className="cards cards--3">
            {SERVICIOS.map((s) => <ServicioCard key={s.name} s={s} audience={audience} onElegir={elegir} />)}
          </RevealGroup>
        </div>
      </Section>

      {/* The configurator is the page's centrepiece, not an appendix: it answers
          "which one do I need" before anyone has to ask a salesperson. */}
      <Section tone="sunken" id="configurador">
        <div ref={configRef} tabIndex={-1} style={{ outline: 'none', scrollMarginTop: 'var(--header-height)' }}>
        <Reveal>
          <SectionHeading
            index={2} eyebrow="Configurador" title="Vea qué carpa le corresponde antes de hablar con nadie"
            lead="Elija el número de personas y el formato. La estructura se dibuja con la huella real, las cotas y el área de seguridad perimetral — y puede girarla."
            leadCorto="Elija personas y formato. La carpa se dibuja sola, y puede girarla."
          />
        </Reveal>
        <Reveal delay={90} style={{ marginTop: 'var(--space-12)' }}>
          <Configurador preset={preset} />
        </Reveal>
        </div>
      </Section>

      <Section>
        <Reveal>
          <SectionHeading
            index={3} eyebrow="Medidas" title="Lo que cabe en cada carpa"
            lead="Publicamos las cifras para que no tenga que pedir una cotización sólo para saber si le calzamos en el presupuesto."
            leadCorto="Las cifras, antes de cotizar."
          />
        </Reveal>
        <Reveal delay={90} style={{ marginTop: 'var(--space-12)' }}>
            <Catalogo />
          </Reveal>
      </Section>

      <Section tone="sunken">
        <div className="cols cols--2">
          <div>
            <Reveal><SectionHeading index={4} eyebrow="Cómo funciona" title="Cuatro pasos, y el tercero ya es el montaje" /></Reveal>
            <ListaNumerada
              items={PASOS}
              style={{ marginTop: 'var(--space-8)' }}
              resumen="Ver qué pasa en cada paso"
            />
          </div>
          <Reveal delay={120}>
            <div className="well well--photo">
              <Photo name="cft-3" alt="Montaje en el patio del Instituto CFT, San Antonio" ratio="photo" sizes="(min-width: 900px) 45vw, 100vw" style={{ filter: 'saturate(.88)' }} />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section tone="dark">
        <div className="cols cols--split" style={{ alignItems: 'center' }}>
          <Reveal>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
              <h2 style={{ font: 'var(--type-h2)', letterSpacing: 'var(--ls-display)', color: 'var(--text-inverse)', margin: 0, maxWidth: '24ch' }}>
                Dígame la fecha y el lugar y le mando el plano.
              </h2>
              <p style={{ font: 'var(--type-body)', color: 'rgba(255,255,255,.75)', margin: 0, maxWidth: '46ch' }}>
                Tres preguntas y una visita técnica sin costo. Le respondemos el mismo día.
              </p>
              <div><Button size="lg" withArrow onClick={() => go('contacto')}>Obtener mi cotización sin costo</Button></div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div>
              {[
                ['¿Puedo arrendar sólo la carpa?', 'Sí. El resto es opcional y se cotiza aparte.'],
                ['¿Trabajan con órdenes de compra y licitaciones?', 'Sí. Montamos para municipalidades, puertos e instituciones públicas, así que la documentación está resuelta.'],
                ['¿Hacen eventos particulares pequeños?', 'Sí, desde [[CONFIRMAR: mínimo]]. El pabellón de 6 × 12 es la medida más pedida para cumpleaños y licenciaturas.'],
              ].map(([q, a]) => <FaqDark key={q} q={q} a={a} />)}
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
