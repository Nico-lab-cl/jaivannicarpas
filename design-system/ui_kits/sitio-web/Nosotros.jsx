/* Nosotros — the credibility page. Its job is to make the port client and the
   bride believe the same company. Facts, coverage, crew, no founder mythology. */
const { Button, Icon, SectionHeading, BentoGrid, BentoCard, TrustStrip, PlanFigure } = window.CarpasJaivanniDesignSystem_04f8ab;

const CIFRAS = [
  { k: 'Instalando en Viña Leyda desde', v: '2015' },
  { k: 'Eventos montados', v: '[[CONF.]]' },
  { k: 'Comunas con cobertura sin recargo', v: '11' },
  { k: 'Visita técnica', v: 'Sin costo' },
];

const COMUNAS = ['Algarrobo', 'El Quisco', 'El Tabo', 'Cartagena', 'Santo Domingo', 'San Antonio', 'Tunquén', 'Leyda', 'Placilla', 'Santa María del Mar', 'Las Vertientes'];

const PRINCIPIOS = [
  { icon: 'ruler', t: 'Nadie cotiza sin ver el terreno', b: 'Cotizar por teléfono es improvisar. Vamos, medimos y recién entonces ponemos un número.' },
  { icon: 'file-text', t: 'El plano va antes de la firma', b: 'Usted sabe qué ocupa la carpa, dónde queda el área de seguridad y qué se ancla, antes de comprometerse.' },
  { icon: 'shield-check', t: 'El anclaje no se improvisa', b: 'Estacas o contrapesos según piso. Es el punto donde una carpa deja de ser decoración y pasa a ser estructura.' },
  { icon: 'users', t: 'Alguien de la empresa está en el evento', b: 'No entregamos la carpa y desaparecemos. Hay un responsable en terreno el día que importa.' },
];

function Cifra({ k, v }) {
  /* A pending figure must stay visibly pending, but not louder than the real ones:
     unknowns render at body size with an em dash holding the slot. */
  const pending = typeof v === 'string' && v.includes('CONF');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border-hairline)' }}>
      <span style={{ font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: 'var(--text-muted)' }}>{k}</span>
      {pending ? (
        <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <span style={{ font: 'var(--type-h2)', fontSize: 'clamp(1.75rem,calc(20px + 1.4vw),2.5rem)', letterSpacing: 'var(--ls-display)', color: 'var(--jv-grafito-300)' }}>—</span>
          <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', color: 'var(--text-muted)' }}>[[CONFIRMAR]]</span>
        </span>
      ) : (
        <span style={{ font: 'var(--type-h2)', fontSize: 'clamp(1.75rem,calc(20px + 1.4vw),2.5rem)', letterSpacing: 'var(--ls-display)', color: 'var(--text-strong)', fontVariantNumeric: 'tabular-nums' }}>{v}</span>
      )}
    </div>
  );
}

function Nosotros({ mobile = false, onCta = () => {} }) {
  return (
    <div>
      <PageHero mobile={mobile} photo="leyda-3.jpg" eyebrow="Nosotros"
        title="Empezamos rigiendo para puertos. Terminamos rigiendo matrimonios."
        lead="Y no cambiamos el criterio en el camino: la carpa de una licenciatura se ancla con el mismo cálculo que la de una faena portuaria." />

      <Section>
        <RevealGroup step={70} style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr 1fr' : 'repeat(4,1fr)', gap: 'var(--space-6)' }}>
          {CIFRAS.map((c) => <Cifra key={c.k} k={c.k} v={c.v} />)}
        </RevealGroup>
      </Section>

      <PhotoBand mobile={mobile} height={280}
        photos={['leyda-1.jpg', 'dpworld-3.jpg', 'cft-2.jpg', 'tunquen-3.jpg', 'dideco-1.jpg', 'fundoleyda-1.jpg']}
        caption="Viña Leyda, terminal DP World, Instituto CFT, Tunquén, DIDECO Cartagena y Fundo Leyda." />

      <Section tone="sunken">
        <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1fr', gap: 'var(--space-16)', alignItems: 'start' }}>
          <div>
            <Reveal><SectionHeading index={1} eyebrow="Cómo trabajamos" title="Cuatro reglas que no negociamos" /></Reveal>
            <RevealGroup step={80} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', marginTop: 'var(--space-8)' }}>
              {PRINCIPIOS.map((p, i) => (
                <div key={p.t} style={{ display: 'flex', gap: 'var(--space-4)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border-default)' }}>
                  <span style={{ font: 'var(--type-eyebrow)', color: 'var(--jv-coral-ink)', fontVariantNumeric: 'tabular-nums', flex: 'none', width: '24px' }}>{String(i + 1).padStart(2, '0')}</span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                      <Icon name={p.icon} size={19} color="var(--jv-grafito-700)" />
                      <h4 style={{ font: 'var(--type-h4)', fontSize: '1.0625rem', margin: 0 }}>{p.t}</h4>
                    </div>
                    <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-small)', color: 'var(--text-muted)', margin: 0, maxWidth: '42ch' }}>{p.b}</p>
                  </div>
                </div>
              ))}
            </RevealGroup>
          </div>
          <Reveal delay={120}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
              <div style={{ aspectRatio: 'var(--ratio-photo)', overflow: 'hidden', borderRadius: 'var(--radius-card)', background: 'var(--jv-grafito-200)' }}>
                <img src={`${PHOTOS}/municipalidad-2.jpg`} alt="Montaje en terreno, Municipalidad de San Antonio" width="800" height="600"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(.88)' }} />
              </div>
              <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', color: 'var(--text-muted)', margin: 0, paddingLeft: 'var(--space-3)', borderLeft: '1px solid var(--border-hairline)' }}>
                Equipo propio, con uniforme identificado. [[CONFIRMAR: tamaño del equipo y años de operación]]
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <Reveal>
          <SectionHeading index={2} eyebrow="Cobertura" title="Once comunas sin recargo por traslado"
            lead="Fuera de este radio también montamos; ahí sí se cotiza el traslado aparte y se lo decimos antes, no en la factura." />
        </Reveal>
        <Reveal delay={90} style={{ marginTop: 'var(--space-12)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--touch-gap)' }}>
            {COMUNAS.map((c) => (
              <span key={c} style={{
                display: 'inline-flex', alignItems: 'center', gap: '7px',
                font: 'var(--type-body)', fontSize: 'var(--text-size-small)', color: 'var(--text-body)',
                padding: '9px 14px', borderRadius: 'var(--radius-input)', boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
              }}>
                <Icon name="map-pin" size={15} color="var(--text-muted)" />{c}
              </span>
            ))}
          </div>
        </Reveal>
      </Section>

      <Section tone="sunken">
        <Reveal><SectionHeading index={3} eyebrow="Quién nos contrata" title="Dos públicos, un mismo estándar de montaje" /></Reveal>
        <Reveal delay={90} style={{ marginTop: 'var(--space-12)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1fr', gap: 'var(--space-6)' }}>
            {[
              { h: 'Empresas e instituciones', icon: 'hard-hat', items: ['Puertos y operadores logísticos', 'Municipalidades y servicios públicos', 'Colegios, CFT e institutos', 'Viñas, faenas e industria'], foot: 'Orden de compra, factura, antecedentes técnicos para permisos y montaje sin detener la operación.' },
              { h: 'Eventos particulares', icon: 'users', items: ['Matrimonios', 'Licenciaturas y graduaciones', 'Cumpleaños y aniversarios', 'Activaciones con promotores'], foot: 'Le decimos qué carpa le sirve, cuánto ocupa en el terreno y qué pasa si llueve. Sin letra chica.' },
            ].map((col) => (
              <div key={col.h} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', padding: 'var(--pad-card-lg)', borderRadius: 'var(--radius-card)', background: 'var(--surface-card)', boxShadow: 'inset 0 0 0 1px var(--border-hairline)' }}>
                <Icon name={col.icon} size={26} color="var(--jv-grafito-700)" />
                <h3 style={{ font: 'var(--type-h3)', fontSize: '1.375rem', margin: 0 }}>{col.h}</h3>
                <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                  {col.items.map((i) => (
                    <li key={i} style={{ display: 'flex', gap: '10px', font: 'var(--type-body)', fontSize: 'var(--text-size-small)', color: 'var(--text-body)' }}>
                      <Icon name="check" size={17} color="var(--jv-grafito-500)" />{i}
                    </li>
                  ))}
                </ul>
                <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', color: 'var(--text-muted)', margin: 0, paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border-hairline)' }}>{col.foot}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Section>

      <Section tone="dark">
        <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1.2fr 1fr', gap: 'var(--space-16)', alignItems: 'center' }}>
          <Reveal>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
              <h2 style={{ font: 'var(--type-h2)', letterSpacing: 'var(--ls-display)', color: 'var(--text-inverse)', margin: 0, maxWidth: '26ch' }}>
                Si llegó hasta acá, lo que falta es ver su terreno.
              </h2>
              <div><Button size="lg" withArrow onClick={onCta} fullWidth={mobile}>Agendar visita técnica sin costo</Button></div>
            </div>
          </Reveal>
          <Reveal delay={120}><TrustStrip tone="dark" label="Hemos montado para" names={CLIENTS} /></Reveal>
        </div>
      </Section>
    </div>
  );
}

Object.assign(window, { Nosotros, CIFRAS, COMUNAS, PRINCIPIOS, Cifra });
