/* Servicios — the page that splits the two audiences without splitting the brand.
   B2B (municipalidades, puertos, empresas) and B2C (matrimonios, licenciaturas,
   cumpleaños) get their own column of the same service list. */
const { Button, Icon, SectionHeading, SpecTable, BentoGrid, BentoCard, PlanFigure, FaqItem } = window.CarpasJaivanniDesignSystem_04f8ab;

const SERVICIOS = [
  {
    icon: 'tent', name: 'Carpas estructurales', photo: 'santamaria-2.jpg',
    lead: 'Estructura de aluminio y lona impermeable, anclada según el terreno. Es el servicio base y el que sostiene todo lo demás.',
    b2b: 'Montaje sin detener la operación, antecedentes técnicos para permisos, factura.',
    b2c: 'Se ve limpia por dentro, resiste el viento del litoral y se monta el día anterior.',
    specs: ['6 × 12 m', '10 × 15 m', '10 × 20 m', '10 × 30 m'],
  },
  {
    icon: 'layout-grid', name: 'Pistas de baile y piso', photo: 'pista-1.jpg',
    lead: 'Piso nivelado sobre pasto, arena o tierra. Pista de baile con terminación damero.',
    b2b: 'Superficie segura para actividades municipales y ferias sobre terreno irregular.',
    b2c: 'La pista queda a nivel, sin tacos hundiéndose en el pasto.',
    specs: ['Pista 6 × 6 m', 'Piso a medida'],
  },
  {
    icon: 'armchair', name: 'Mobiliario y equipamiento', photo: 'leyda-2.jpg',
    lead: 'Mesas, sillas, mantelería, iluminación y calefacción, coordinados con la carpa.',
    b2b: 'Una sola orden de compra en vez de cuatro proveedores distintos.',
    b2c: 'Llega todo junto y montado. Usted no arrienda sillas por separado.',
    specs: ['[[CONFIRMAR: inventario]]'],
  },
  {
    icon: 'users', name: 'Promotores y personal de evento', photo: 'cata-1.jpg',
    lead: 'Promotores, anfitriones y personal de apoyo con uniforme identificado.',
    b2b: 'Personal para activaciones, inauguraciones y stands de feria.',
    b2c: 'Anfitriones para recibir invitados y coordinar el programa.',
    specs: ['[[CONFIRMAR: perfiles y tarifas]]'],
  },
  {
    icon: 'ruler', name: 'Visita técnica y plano de montaje', photo: 'armada-2.jpg',
    lead: 'Vamos al terreno, medimos y entregamos la huella exacta con el área de seguridad.',
    b2b: 'El plano es el documento que la municipalidad o el puerto va a pedir.',
    b2c: 'Sabe exactamente cuánto ocupa la carpa antes de decidir.',
    specs: ['Sin costo entre Algarrobo y Santo Domingo'],
  },
  {
    icon: 'calendar-check', name: 'Producción integral del evento', photo: 'bordecostero-1.jpg',
    lead: 'Coordinación de proveedores, cronograma de montaje y presencia en terreno el día del evento.',
    b2b: 'Un interlocutor único responsable de plazos y cumplimiento.',
    b2c: 'Alguien de la empresa está en el lugar mientras el evento ocurre.',
    specs: ['[[CONFIRMAR: alcance del servicio]]'],
  },
];

function ServicioCard({ s, mobile, audience }) {
  const [hover, setHover] = React.useState(false);
  const text = audience === 'b2b' ? s.b2b : audience === 'b2c' ? s.b2c : null;
  return (
    <article
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex', flexDirection: 'column', gap: 'var(--space-3)',
        borderRadius: 'var(--radius-card)', overflow: 'hidden',
        background: 'var(--surface-card)',
        boxShadow: hover ? 'inset 0 0 0 1px var(--jv-grafito-500), var(--shadow-raised)' : 'inset 0 0 0 1px var(--border-hairline)',
        transform: hover ? 'translateY(-2px)' : 'none',
        transition: 'box-shadow var(--dur-base) var(--ease-standard), transform var(--dur-base) var(--ease-standard)',
        height: '100%',
      }}
    >
      {s.photo && (
        <div style={{ aspectRatio: 'var(--ratio-wide)', overflow: 'hidden', background: 'var(--jv-grafito-200)' }}>
          <img src={`${PHOTOS}/${s.photo}`} alt="" loading="lazy"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 45%', filter: hover ? 'none' : 'saturate(.88)', transform: hover ? 'scale(1.03)' : 'none', transition: 'filter var(--dur-base) var(--ease-standard), transform 520ms var(--ease-out)' }} />
        </div>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', padding: 'var(--pad-card)', paddingTop: s.photo ? 'var(--space-4)' : 'var(--pad-card)', flex: 1 }}>
      <Icon name={s.icon} size={26} color="var(--jv-grafito-700)" />
      <h3 style={{ font: 'var(--type-h4)', fontSize: '1.125rem', margin: 0 }}>{s.name}</h3>
      <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-small)', color: 'var(--text-muted)', margin: 0 }}>{s.lead}</p>
      {text && (
        <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', color: 'var(--text-body)', margin: 0, paddingTop: 'var(--space-3)', borderTop: '1px solid var(--border-hairline)' }}>{text}</p>
      )}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--touch-gap)', marginTop: 'auto', paddingTop: 'var(--space-4)' }}>
        {s.specs.map((sp) => (
          <span key={sp} style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', color: 'var(--text-muted)', padding: '5px 9px', borderRadius: 'var(--radius-input)', boxShadow: 'inset 0 0 0 1px var(--border-hairline)', fontVariantNumeric: 'tabular-nums' }}>{sp}</span>
        ))}
      </div>
      </div>
    </article>
  );
}

function AudienceToggle({ value, onChange }) {
  return (
    <div style={{ display: 'inline-flex', gap: '4px', padding: '4px', borderRadius: 'var(--radius-pill)', background: 'var(--surface-sunken)', boxShadow: 'inset 0 0 0 1px var(--border-hairline)' }}>
      {[['all', 'Todo'], ['b2b', 'Empresas e instituciones'], ['b2c', 'Eventos particulares']].map(([id, label]) => {
        const on = id === value;
        return (
          <button key={id} onClick={() => onChange(id)} aria-pressed={on}
            style={{
              minHeight: '40px', padding: '0 16px', border: 'none', borderRadius: 'var(--radius-pill)', cursor: 'pointer',
              font: 'var(--type-button)', letterSpacing: 'var(--ls-button)',
              background: on ? 'var(--surface-inverse)' : 'transparent',
              color: on ? 'var(--text-inverse)' : 'var(--text-body)',
              transition: 'var(--transition-hover)',
            }}>{label}</button>
        );
      })}
    </div>
  );
}

function Servicios({ mobile = false, onCta = () => {} }) {
  const [audience, setAudience] = React.useState('all');
  return (
    <div>
      <PageHero mobile={mobile} photo="huertos-1.jpg" eyebrow="Servicios"
        title="Seis servicios que casi siempre se contratan juntos"
        lead="Puede arrendar sólo la carpa. La mayoría termina pidiendo el piso, el mobiliario y alguien que coordine el montaje, así que lo ofrecemos como una sola orden." />

      <Section>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
          <Reveal>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-4)', alignItems: 'center', justifyContent: 'space-between' }}>
              <p style={{ font: 'var(--type-body)', color: 'var(--text-muted)', margin: 0, maxWidth: '44ch' }}>
                El mismo servicio se explica distinto según quién pregunte. Elija su caso.
              </p>
              <AudienceToggle value={audience} onChange={setAudience} />
            </div>
          </Reveal>
          <DrawRule />
          <RevealGroup step={60} style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : 'repeat(3,1fr)', gap: 'var(--space-6)' }}>
            {SERVICIOS.map((s) => <ServicioCard key={s.name} s={s} mobile={mobile} audience={audience} />)}
          </RevealGroup>
        </div>
      </Section>

      <Section tone="sunken">
        <Reveal>
          <SectionHeading index={2} eyebrow="Medidas" title="Lo que cabe en cada carpa"
            lead="Publicamos las cifras para que no tenga que pedir una cotización sólo para saber si le calzamos en el presupuesto." />
        </Reveal>
        <Reveal delay={90} style={{ marginTop: 'var(--space-12)' }}>
          <div style={{ background: 'var(--surface-card)', borderRadius: 'var(--radius-card)', padding: mobile ? 'var(--space-4)' : 'var(--pad-card-lg)' }}>
            <SpecTable
              columns={['Carpa', 'Medida', 'Superficie', 'Sentados', 'Cóctel', 'Inversión']}
              rows={[
                ['Pabellón', '6 × 12 m', '72 m²', '[[CONF.]]', '[[CONF.]]', '[[CONF.]]'],
                ['Estructural', '10 × 15 m', '150 m²', '[[CONF.]]', '[[CONF.]]', '[[CONF.]]'],
                ['Estructural', '10 × 20 m', '200 m²', '[[CONF.]]', '[[CONF.]]', '[[CONF.]]'],
                ['Estructural', '10 × 30 m', '300 m²', '[[CONF.]]', '[[CONF.]]', '[[CONF.]]'],
                ['Pista de baile', '6 × 6 m', '36 m²', '—', '—', '[[CONF.]]'],
              ]}
              note="[[CONFIRMAR: inventario real, capacidades por medida y rangos de inversión]] · Los valores definitivos se emiten tras la visita técnica."
            />
          </div>
        </Reveal>
      </Section>

      <Section>
        <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1fr', gap: 'var(--space-16)', alignItems: 'start' }}>
          <div>
            <Reveal><SectionHeading index={3} eyebrow="Cómo funciona" title="Cuatro pasos, y el tercero ya es el montaje" /></Reveal>
            <RevealGroup step={80} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', marginTop: 'var(--space-8)' }}>
              <StepRow n={1} icon="map-pin" title="Visita técnica sin costo" body="Vamos al terreno, medimos y fotografiamos. Sin cargo entre Algarrobo y Santo Domingo." />
              <StepRow n={2} icon="ruler" title="Propuesta con plano y dimensiones" body="Recibe la huella exacta, el área de seguridad y el valor. Antes de firmar." />
              <StepRow n={3} icon="hard-hat" title="Montaje y anclaje certificado" body="Estacas o contrapesos según el terreno. Sin detener la operación del sitio." />
              <StepRow n={4} icon="truck" title="Retiro" body="En la ventana acordada, con el terreno como lo encontramos." />
            </RevealGroup>
          </div>
          <Reveal delay={120}>
            <div style={{ background: 'var(--surface-inverse)', borderRadius: 'var(--radius-card)', padding: 'var(--pad-card-lg)' }}>
              <span style={{ font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: 'rgba(255,255,255,.6)' }}>
                Ejemplo de plano de montaje
              </span>
              <div style={{ marginTop: 'var(--space-6)' }}><PlanFigure width={20} depth={10} safety={1.5} tables={10} tone="dark" /></div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section tone="dark">
        <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1.2fr 1fr', gap: 'var(--space-16)', alignItems: 'center' }}>
          <Reveal>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
              <h2 style={{ font: 'var(--type-h2)', letterSpacing: 'var(--ls-display)', color: 'var(--text-inverse)', margin: 0, maxWidth: '24ch' }}>
                Dígame la fecha y el lugar y le mando el plano.
              </h2>
              <p style={{ font: 'var(--type-body)', color: 'rgba(255,255,255,.75)', margin: 0, maxWidth: '46ch' }}>
                Tres preguntas y una visita técnica sin costo. Le respondemos el mismo día.
              </p>
              <div><Button size="lg" withArrow onClick={onCta} fullWidth={mobile}>Obtener mi cotización sin costo</Button></div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div>{[
              ['¿Puedo arrendar sólo la carpa?', 'Sí. El resto es opcional y se cotiza aparte.'],
              ['¿Trabajan con órdenes de compra y licitaciones?', 'Sí. Montamos para municipalidades, puertos e instituciones públicas, así que la documentación está resuelta.'],
              ['¿Hacen eventos particulares pequeños?', 'Sí, desde [[CONFIRMAR: mínimo]]. El pabellón de 6 × 12 es la medida más pedida para cumpleaños y licenciaturas.'],
            ].map(([q, a]) => <FaqItemDark key={q} q={q} a={a} />)}</div>
          </Reveal>
        </div>
      </Section>
    </div>
  );
}

/* FaqItem on a dark ground needs inverted text, so it gets a local variant. */
function FaqItemDark({ q, a }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div style={{ borderBottom: '1px solid rgba(255,255,255,.18)' }}>
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open}
        style={{ width: '100%', minHeight: 'var(--touch-min)', display: 'flex', gap: 'var(--space-4)', alignItems: 'center', justifyContent: 'space-between', padding: 'var(--space-4) 0', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', font: 'var(--type-h4)', fontSize: '1rem', color: 'var(--text-inverse)' }}>
        <span>{q}</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.6)" strokeWidth="1.5" strokeLinecap="square" aria-hidden="true"
          style={{ flex: 'none', transform: open ? 'rotate(45deg)' : 'none', transition: 'transform var(--dur-base) var(--ease-standard)' }}>
          <path d="M12 5v14" /><path d="M5 12h14" />
        </svg>
      </button>
      <div style={{ overflow: 'hidden', maxHeight: open ? '200px' : '0', transition: 'max-height var(--dur-slow) var(--ease-standard)' }}>
        <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-small)', color: 'rgba(255,255,255,.72)', margin: '0 0 var(--space-6)', maxWidth: '46ch' }}>{a}</p>
      </div>
    </div>
  );
}

Object.assign(window, { Servicios, SERVICIOS, ServicioCard, AudienceToggle, FaqItemDark });
