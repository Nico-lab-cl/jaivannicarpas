/* Home — the conversion page. Content order follows the micro-yes sequence:
   value → proof → problem → method → price → cases → close.
   Header and Footer come from the Page wrapper, not from here. */
const { Button, Icon, SectionHeading, BentoGrid, BentoCard, SpecTable, CaseCard,
        TrustStrip, FaqItem, PlanFigure } = window.CarpasJaivanniDesignSystem_04f8ab;

function Hero({ mobile, onCta, onNavigate }) {
  return (
    <div style={{ position: 'relative', overflow: 'hidden', background: 'var(--surface-inverse-deep)' }}>
      <img src={`${PHOTOS}/santamaria-2.jpg`} alt="" width="1600" height="900"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 55%', filter: 'saturate(.82)' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right,rgba(34,36,31,.9),rgba(34,36,31,.62))' }} />
      <div style={{
        ...CONTAINER, position: 'relative',
        paddingTop: mobile ? '40px' : 'var(--space-24)', paddingBottom: mobile ? '36px' : 'var(--space-16)',
        display: 'flex', flexDirection: 'column', gap: 'var(--space-8)',
      }}>
        <Reveal>
          <span style={{ font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: 'rgba(255,255,255,.6)' }}>
            Litoral Central · Región de Valparaíso
          </span>
        </Reveal>
        <Reveal delay={70}>
          <h1 style={{ font: 'var(--type-h1)', letterSpacing: 'var(--ls-display)', color: 'var(--text-inverse)', maxWidth: '26ch', margin: 0 }}>
            Su evento sigue en pie, llueva o sople.
          </h1>
        </Reveal>
        <Reveal delay={140}>
          <p style={{ font: 'var(--type-lead)', color: 'rgba(255,255,255,.86)', maxWidth: '52ch', margin: 0 }}>
            Carpas estructurales montadas y ancladas en el Litoral Central, con plano de montaje antes de que usted firme.
          </p>
        </Reveal>
        <Reveal delay={200}>
          <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-small)', color: 'rgba(255,255,255,.72)', maxWidth: '58ch', margin: 0 }}>
            Las mismas carpas que montamos para DP World, la Armada y la Municipalidad de San Antonio, montadas para su
            matrimonio, licenciatura o inauguración. Visita técnica sin costo entre Algarrobo y Santo Domingo.
          </p>
        </Reveal>
        <Reveal delay={260}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-4) var(--space-6)', alignItems: 'center' }}>
            <Button size="lg" withArrow onClick={onCta} fullWidth={mobile}>Obtener mi cotización sin costo</Button>
            <Button variant="ghost" size={mobile ? 'sm' : 'md'} onClick={() => onNavigate('casos')}
              style={{ color: '#fff' }}>Ver casos reales</Button>
          </div>
        </Reveal>
        <Reveal delay={320}>
          <div style={{ marginTop: 'var(--space-2)', paddingTop: 'var(--space-6)', borderTop: '1px solid rgba(255,255,255,.18)' }}>
            <TrustStrip tone="dark" names={CLIENTS} />
          </div>
        </Reveal>
      </div>
    </div>
  );
}

/* Not a grid of four identical cards. This is written as an annotated site record:
   the condition we actually find, what it costs when nobody checked, and the line
   item that resolves it. Each row cites a real comuna from the 2023 archive. */
const HALLAZGOS = [
  {
    cond: 'Arena suelta y viento de tarde',
    donde: 'El Tabo, Santo Domingo, Santa María del Mar',
    costo: 'La estaca no toma. A las seis de la tarde la carpa se mueve con los invitados dentro.',
    resuelve: 'Contrapesos calculados por superficie, no estacas.',
  },
  {
    cond: 'Losa de hormigón, prohibido perforar',
    donde: 'Terminal DP World, Cementos San Juan',
    costo: 'Llega el camión, nadie puede anclar y la faena se detiene esperando una solución.',
    resuelve: 'Lastre sobre losa, con el plano firmado antes de entrar al recinto.',
  },
  {
    cond: 'Pasto sobre terreno en pendiente',
    donde: 'Fundo Leyda, Huertos de Chile, Tunquén',
    costo: 'Las mesas quedan chuecas y el agua de lluvia entra por el lado bajo.',
    resuelve: 'Piso nivelado y caída de lona orientada según la pendiente real.',
  },
  {
    cond: 'La municipalidad pide antecedentes técnicos',
    donde: 'San Antonio, Cartagena, Algarrobo',
    costo: 'Se piden dos semanas antes, no el día del montaje. Sin papeles no hay evento.',
    resuelve: 'El plano y las especificaciones salen con la propuesta.',
  },
];

function Hallazgo({ h, i, mobile }) {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'grid',
        gridTemplateColumns: mobile ? '28px 1fr' : '28px 1fr 1fr',
        gap: mobile ? 'var(--space-2) var(--space-4)' : 'var(--space-6)',
        padding: 'var(--space-6) 0',
        borderTop: '1px solid var(--border-default)',
        transition: 'background-color var(--dur-hover) var(--ease-standard)',
      }}
    >
      <span style={{ font: 'var(--type-eyebrow)', color: hover ? 'var(--jv-coral-ink)' : 'var(--text-muted)', fontVariantNumeric: 'tabular-nums', transition: 'color var(--dur-hover) var(--ease-standard)' }}>
        {String(i + 1).padStart(2, '0')}
      </span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
        <h3 style={{ font: 'var(--type-h4)', fontSize: '1.0625rem', margin: 0, color: 'var(--text-strong)' }}>{h.cond}</h3>
        <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', color: 'var(--text-muted)' }}>{h.donde}</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', gridColumn: mobile ? '2' : 'auto' }}>
        <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-small)', color: 'var(--text-body)', margin: 0 }}>{h.costo}</p>
        {/* The answer is set as a plan annotation: hairline, uppercase label, no card. */}
        <div style={{ display: 'flex', gap: 'var(--space-3)', paddingTop: 'var(--space-3)', borderTop: '1px solid var(--border-hairline)' }}>
          <span style={{ font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: 'var(--text-muted)', flex: 'none', paddingTop: '2px' }}>Se resuelve</span>
          <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', color: 'var(--text-strong)', fontWeight: 500 }}>{h.resuelve}</span>
        </div>
      </div>
    </div>
  );
}

function Problem({ mobile }) {
  return (
    <Section tone="sunken">
      <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1.7fr', gap: mobile ? 'var(--space-8)' : 'var(--space-16)', alignItems: 'start' }}>
        <Reveal>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', position: mobile ? 'static' : 'sticky', top: 'calc(var(--header-height) + var(--space-8))' }}>
            <SectionHeading index={1} eyebrow="Lo que encontramos en terreno"
              title="Nada de esto se arregla el día del montaje" />
            <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-small)', color: 'var(--text-muted)', margin: 0, maxWidth: '38ch' }}>
              Cuatro condiciones que aparecen una y otra vez en el Litoral Central. Las anotamos en la
              visita técnica porque cada una cambia el anclaje, el piso o el papeleo.
            </p>
            <div style={{ aspectRatio: 'var(--ratio-photo)', overflow: 'hidden', borderRadius: 'var(--radius-input)', background: 'var(--jv-grafito-200)' }}>
              <img src={`${PHOTOS}/armada-2.jpg`} alt="Carpa anclada sobre pavimento, Capitanía de la Armada, Algarrobo" loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 60%', filter: 'saturate(.85)' }} />
            </div>
            <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', color: 'var(--text-muted)' }}>
              Anclaje sobre pavimento. Capitanía de la Armada, Algarrobo, 2023.
            </span>
          </div>
        </Reveal>
        <div>
          {HALLAZGOS.map((h, i) => (
            <Reveal key={h.cond} delay={i * 70}><Hallazgo h={h} i={i} mobile={mobile} /></Reveal>
          ))}
          <Reveal delay={300}>
            <div style={{ paddingTop: 'var(--space-6)', borderTop: '1px solid var(--border-default)' }}>
              <p style={{ font: 'var(--type-h3)', fontSize: 'clamp(1.125rem,calc(16px + .5vw),1.375rem)', lineHeight: 1.4, color: 'var(--text-strong)', margin: 0, maxWidth: '40ch' }}>
                Cotizar por teléfono es adivinar cuál de estas cuatro le tocó.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

function HowItWorks({ mobile }) {
  return (
    <Section>
      <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1fr', gap: 'var(--space-16)', alignItems: 'start' }}>
        <div>
          <Reveal><SectionHeading index={2} eyebrow="Cómo funciona" title="Cuatro pasos, y el tercero ya es el montaje" /></Reveal>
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
            <div style={{ marginTop: 'var(--space-6)' }}>
              <PlanFigure width={20} depth={10} safety={1.5} tables={10} tone="dark" />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function Catalogue({ mobile, onCta, onNavigate }) {
  return (
    <Section tone="sunken">
      <Reveal>
        <SectionHeading index={3} eyebrow="Catálogo" title="Medidas, capacidad y rango de inversión"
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
      <Reveal delay={140} style={{ marginTop: 'var(--space-12)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-4)', justifyContent: mobile ? 'stretch' : 'center', alignItems: 'center' }}>
          <Button size="lg" withArrow onClick={onCta} fullWidth={mobile}>Obtener mi cotización sin costo</Button>
          <Button variant="secondary" onClick={() => onNavigate('servicios')} fullWidth={mobile}>Ver todos los servicios</Button>
        </div>
      </Reveal>
    </Section>
  );
}

function CasesTeaser({ mobile, onNavigate }) {
  const six = CASES.slice(0, 8);
  return (
    <Section>
      <Reveal>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-4)', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <SectionHeading index={4} eyebrow="Casos reales" title="La misma empresa que monta para un puerto monta el matrimonio" />
          <Button variant="ghost" onClick={() => onNavigate('casos')}>Ver los 30 casos</Button>
        </div>
      </Reveal>
      <div style={{ marginTop: 'var(--space-12)' }}>
        <CasesGrid mobile={mobile} cases={six} cols={4} />
      </div>
    </Section>
  );
}

function FaqTeaser({ mobile, onNavigate }) {
  const qs = [
    ['¿Resiste el viento del litoral?', 'Anclamos con estacas o contrapesos según el terreno, y el criterio queda escrito en el plano de montaje que recibe antes de firmar. [[CONFIRMAR: certificación de resistencia al viento]]'],
    ['¿Qué pasa si llueve?', 'Las carpas estructurales son impermeables y se montan con caída para evacuar el agua. [[CONFIRMAR: certificación de impermeabilidad]]'],
    ['¿Necesito permiso municipal?', 'Depende de la comuna y del tipo de evento. En la visita técnica le decimos qué necesita y le entregamos los antecedentes técnicos que le van a pedir.'],
    ['¿Sirve sobre pasto, arena o pavimento?', 'Sobre los cuatro. El sistema de anclaje cambia en cada caso y eso se define en la visita.'],
  ];
  return (
    <Section tone="sunken">
      <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1.4fr', gap: 'var(--space-16)', alignItems: 'start' }}>
        <Reveal>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
            <SectionHeading index={5} eyebrow="Preguntas" title="Las que sí se hacen antes de contratar" />
            <div><Button variant="secondary" onClick={() => onNavigate('contacto')}>Ver todas las preguntas</Button></div>
          </div>
        </Reveal>
        <div>{qs.map(([q, a], i) => (
          <Reveal key={q} delay={i * 50}><FaqItem question={q} defaultOpen={i === 0}>{a}</FaqItem></Reveal>
        ))}</div>
      </div>
    </Section>
  );
}

function Closing({ mobile, onCta }) {
  return (
    <Section tone="dark">
      <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1.2fr 1fr', gap: 'var(--space-16)', alignItems: 'center' }}>
        <Reveal>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
            <h2 style={{ font: 'var(--type-h2)', letterSpacing: 'var(--ls-display)', color: 'var(--text-inverse)', margin: 0, maxWidth: '24ch' }}>
              Cuéntenos la fecha y el lugar. El resto lo resolvemos nosotros.
            </h2>
            <p style={{ font: 'var(--type-body)', color: 'rgba(255,255,255,.75)', margin: 0, maxWidth: '46ch' }}>
              Tres preguntas y una visita técnica sin costo. Le respondemos el mismo día con una propuesta y un plano.
            </p>
            <div><Button size="lg" withArrow onClick={onCta} fullWidth={mobile}>Obtener mi cotización sin costo</Button></div>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <BentoGrid style={{ gridTemplateColumns: 'repeat(6,minmax(0,1fr))' }}>
            <BentoCard tier={2} tone="dark" eyebrow="Respuesta" title="Mismo día" style={{ gridColumn: 'span 3', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.18)' }} />
            <BentoCard tier={2} tone="dark" eyebrow="Visita técnica" title="Sin costo" style={{ gridColumn: 'span 3', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.18)' }} />
            <BentoCard tier={2} tone="dark" eyebrow="Desde" title="2015 en Viña Leyda" style={{ gridColumn: 'span 6', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.18)' }} />
          </BentoGrid>
        </Reveal>
      </div>
    </Section>
  );
}

function Home({ mobile = false, onCta = () => {}, onNavigate = () => {} }) {
  return (
    <div>
      <Hero mobile={mobile} onCta={onCta} onNavigate={onNavigate} />
      <PhotoBand mobile={mobile} height={260}
        photos={['dpworld-2.jpg', 'armada-1.jpg', 'municipalidad-1.jpg', 'huertos-1.jpg', 'leyda-2.jpg', 'cft-1.jpg', 'pista-1.jpg']} />
      <Problem mobile={mobile} />
      <HowItWorks mobile={mobile} />
      <Catalogue mobile={mobile} onCta={onCta} onNavigate={onNavigate} />
      <CasesTeaser mobile={mobile} onNavigate={onNavigate} />
      <PhotoBand mobile={mobile} height={300}
        photos={['tunquen-2.jpg', 'cementos-1.jpg', 'bordecostero-1.jpg', 'fundoleyda-2.jpg', 'cata-1.jpg', 'santamaria-1.jpg']}
        caption="Fotografía documental de faena, sin retoque ni banco de imágenes." />
      <FaqTeaser mobile={mobile} onNavigate={onNavigate} />
      <Closing mobile={mobile} onCta={onCta} />
    </div>
  );
}

Object.assign(window, { Home, Hero, Problem, Hallazgo, HALLAZGOS, HowItWorks, Catalogue, CasesTeaser, FaqTeaser, Closing });
