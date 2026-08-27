/* Contacto — the two routes, side by side, plus the FAQ that removes the last
   objections. The qualified form lives in Cotizador.jsx; this page frames it. */
const { Button, Icon, SectionHeading, FaqItem, Alert } = window.CarpasJaivanniDesignSystem_04f8ab;

const CANALES = [
  { icon: 'message-circle', h: 'WhatsApp', b: 'La vía rápida. Mándenos fecha y comuna y le respondemos ahí mismo.', v: '[[CONFIRMAR: WhatsApp]]', cta: 'Abrir WhatsApp' },
  { icon: 'phone', h: 'Teléfono', b: 'Si prefiere hablar. Atendemos en horario de faena.', v: '[[CONFIRMAR: teléfono]]', cta: 'Llamar' },
  { icon: 'mail', h: 'Correo', b: 'Para órdenes de compra, licitaciones y documentación formal.', v: '[[CONFIRMAR: correo]]', cta: 'Escribir' },
];

const FAQS = [
  ['¿Resiste el viento del litoral?', 'Anclamos con estacas o contrapesos según el terreno, y el criterio queda escrito en el plano de montaje que recibe antes de firmar. [[CONFIRMAR: certificación de resistencia al viento]]'],
  ['¿Qué pasa si llueve?', 'Las carpas estructurales son impermeables y se montan con caída para evacuar el agua. [[CONFIRMAR: certificación de impermeabilidad]]'],
  ['¿Necesito permiso municipal?', 'Depende de la comuna y del tipo de evento. En la visita técnica le decimos qué necesita y le entregamos los antecedentes técnicos que le van a pedir.'],
  ['¿Con cuánta anticipación reservo?', '[[CONFIRMAR: plazo recomendado]]. En temporada alta de matrimonios y licenciaturas conviene reservar antes.'],
  ['¿Sirve sobre pasto, arena o pavimento?', 'Sobre los cuatro: pasto, arena, tierra y pavimento. El sistema de anclaje cambia en cada caso y eso se define en la visita.'],
  ['¿Incluye piso, iluminación y calefacción?', '[[CONFIRMAR: qué incluye el arriendo base y qué es adicional]]'],
  ['¿Trabajan con órdenes de compra y licitaciones?', 'Sí. Montamos para municipalidades, puertos e instituciones públicas, así que la documentación está resuelta.'],
  ['¿Emiten factura?', 'Sí, a nombre de [[CONFIRMAR: razón social]], RUT [[CONFIRMAR: RUT]].'],
  ['¿Qué pasa si el evento se posterga?', '[[CONFIRMAR: política de reprogramación]]'],
  ['¿También arriendan sin montaje?', '[[CONFIRMAR: si existe la opción de retiro en bodega]]'],
];

function Canal({ c, mobile }) {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', height: '100%',
        padding: 'var(--pad-card)', borderRadius: 'var(--radius-card)', background: 'var(--surface-card)',
        boxShadow: hover ? 'inset 0 0 0 1px var(--jv-grafito-500), var(--shadow-raised)' : 'inset 0 0 0 1px var(--border-hairline)',
        transform: hover ? 'translateY(-2px)' : 'none',
        transition: 'box-shadow var(--dur-base) var(--ease-standard), transform var(--dur-base) var(--ease-standard)',
      }}
    >
      <Icon name={c.icon} size={24} color="var(--jv-grafito-700)" />
      <h3 style={{ font: 'var(--type-h4)', fontSize: '1.0625rem', margin: 0 }}>{c.h}</h3>
      <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-small)', color: 'var(--text-muted)', margin: 0 }}>{c.b}</p>
      <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', fontWeight: 600, color: 'var(--text-strong)' }}>{c.v}</span>
      <div style={{ marginTop: 'auto', paddingTop: 'var(--space-4)' }}>
        <Button variant="secondary" size="sm">{c.cta}</Button>
      </div>
    </div>
  );
}

function Contacto({ mobile = false }) {
  return (
    <div>
      <PageHero mobile={mobile} photo="cementos-2.jpg" eyebrow="Contacto"
        title="Dos maneras de llegar a nosotros. Ninguna le va a costar nada."
        lead="Si tiene la fecha y la comuna, con eso ya podemos empezar. Si todavía está averiguando, también." />

      <Section>
        <RevealGroup step={70} style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : 'repeat(3,1fr)', gap: 'var(--space-6)' }}>
          {CANALES.map((c) => <Canal key={c.h} c={c} mobile={mobile} />)}
        </RevealGroup>
      </Section>

      <Section tone="sunken">
        <Reveal>
          <SectionHeading index={1} eyebrow="Cotizador" title="O déjenos tres datos y le mandamos el plano"
            lead="Preguntamos lo que hace falta para llegar al terreno con la carpa correcta arriba del camión. Le respondemos el mismo día." />
        </Reveal>
        <Reveal delay={90} style={{ marginTop: 'var(--space-12)' }}>
          <div style={{ background: 'var(--surface-card)', borderRadius: 'var(--radius-card)', padding: mobile ? 'var(--space-6)' : 'var(--pad-card-lg)' }}>
            <Cotizador mobile={mobile} />
          </div>
        </Reveal>
      </Section>

      <Section>
        <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1.4fr', gap: 'var(--space-16)', alignItems: 'start' }}>
          <Reveal>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
              <SectionHeading index={2} eyebrow="Preguntas" title="Las que sí se hacen antes de contratar" />
              <Alert variant="info" title="¿No está su pregunta?">
                Escríbanos por WhatsApp. Respondemos aunque todavía no vaya a contratar.
              </Alert>
            </div>
          </Reveal>
          <div>{FAQS.map(([q, a], i) => (
            <Reveal key={q} delay={i * 40}><FaqItem question={q} defaultOpen={i === 0}>{a}</FaqItem></Reveal>
          ))}</div>
        </div>
      </Section>

      <PhotoBand mobile={mobile} height={240}
        photos={['bordecostero-2.jpg', 'santamaria-1.jpg', 'municipalidad-1.jpg', 'cata-2.jpg', 'huertos-2.jpg']} />

      <Section tone="dark">
        <Reveal>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-8)', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ maxWidth: '46ch' }}>
              <span style={{ font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: 'rgba(255,255,255,.6)' }}>Cobertura sin recargo</span>
              <h2 style={{ font: 'var(--type-h2)', letterSpacing: 'var(--ls-display)', color: 'var(--text-inverse)', margin: 'var(--space-3) 0 0' }}>
                De Algarrobo a Santo Domingo, la visita técnica va sin costo.
              </h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', color: 'rgba(255,255,255,.7)' }}>[[CONFIRMAR: dirección de bodega y horario de atención]]</span>
              <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', color: 'rgba(255,255,255,.7)' }}>[[CONFIRMAR: razón social]] · [[CONFIRMAR: RUT]]</span>
            </div>
          </div>
        </Reveal>
      </Section>
    </div>
  );
}

Object.assign(window, { Contacto, Canal, CANALES, FAQS });
