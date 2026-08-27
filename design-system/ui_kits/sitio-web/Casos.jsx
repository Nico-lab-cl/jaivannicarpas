/* Casos — the crossover argument, made with real installations.
   Every entry is a folder from the 2023 photo archive, so the client names,
   comunas and photos are all real. Only figures marked [[CONF.]] are pending. */
const { Button, Icon, SectionHeading, CaseCard, Testimonial, TrustStrip } = window.CarpasJaivanniDesignSystem_04f8ab;

const CLIENTS = ['DP World', 'EPSA San Antonio', 'Armada de Chile', 'Municipalidad de San Antonio', 'DIDECO Cartagena', 'Cementos San Juan', 'Viña Leyda', 'Instituto CFT', 'Huertos de Chile'];

const CASES = [
  { photo: 'dpworld-1.jpg', segment: 'Portuario', eventType: 'Actividad en terminal DP World', comuna: 'San Antonio', year: '2023' },
  { photo: 'dpworld-2.jpg', segment: 'Portuario', eventType: 'Carpa sobre losa de terminal', comuna: 'San Antonio', year: '2023' },
  { photo: 'cementos-1.jpg', segment: 'Portuario', eventType: 'Cementos San Juan', comuna: 'San Antonio', year: '2023' },
  { photo: 'cementos-2.jpg', segment: 'Portuario', eventType: 'Cementos San Juan, faena', comuna: 'San Antonio', year: '2023' },
  { photo: 'armada-1.jpg', segment: 'Institucional', eventType: 'Capitanía de la Armada de Chile', comuna: 'Algarrobo', year: '2023' },
  { photo: 'armada-2.jpg', segment: 'Institucional', eventType: 'Capitanía de la Armada, montaje', comuna: 'Algarrobo', year: '2023' },
  { photo: 'bordecostero-1.jpg', segment: 'Institucional', eventType: 'Inauguración Paseo Borde Costero Norte', comuna: 'San Antonio', year: '2023' },
  { photo: 'bordecostero-2.jpg', segment: 'Institucional', eventType: 'Paseo Borde Costero Norte', comuna: 'San Antonio', year: '2023' },
  { photo: 'municipalidad-1.jpg', segment: 'Institucional', eventType: 'Sede Municipalidad de San Antonio', comuna: 'San Antonio', year: '2023' },
  { photo: 'municipalidad-2.jpg', segment: 'Institucional', eventType: 'Sede Municipalidad, interior', comuna: 'San Antonio', year: '2023' },
  { photo: 'dideco-1.jpg', segment: 'Institucional', eventType: 'DIDECO Cartagena', comuna: 'Cartagena', year: '2023' },
  { photo: 'dideco-2.jpg', segment: 'Institucional', eventType: 'DIDECO Cartagena, terreno', comuna: 'Cartagena', year: '2023' },
  { photo: 'cft-1.jpg', segment: 'Educación', eventType: 'Instituto CFT', comuna: 'San Antonio', year: '2023' },
  { photo: 'cft-2.jpg', segment: 'Educación', eventType: 'Instituto CFT, interior', comuna: 'San Antonio', year: '2023' },
  { photo: 'cft-3.jpg', segment: 'Educación', eventType: 'Instituto CFT, patio', comuna: 'San Antonio', year: '2023' },
  { photo: 'tunquen-1.jpg', segment: 'Matrimonios', eventType: 'Matrimonio en Tunquén', comuna: 'Tunquén', year: '2023' },
  { photo: 'tunquen-2.jpg', segment: 'Matrimonios', eventType: 'Matrimonio en Tunquén, interior', comuna: 'Tunquén', year: '2023' },
  { photo: 'tunquen-3.jpg', segment: 'Matrimonios', eventType: 'Matrimonio en Tunquén, montaje', comuna: 'Tunquén', year: '2023' },
  { photo: 'santamaria-2.jpg', segment: 'Matrimonios', eventType: 'Santa María del Mar', comuna: 'Santo Domingo', year: '2023' },
  { photo: 'santamaria-1.jpg', segment: 'Matrimonios', eventType: 'Santa María del Mar, jardín', comuna: 'Santo Domingo', year: '2023' },
  { photo: 'huertos-1.jpg', segment: 'Matrimonios', eventType: 'Huertos de Chile', comuna: 'Leyda', year: '2023' },
  { photo: 'huertos-2.jpg', segment: 'Matrimonios', eventType: 'Huertos de Chile, contraluz', comuna: 'Leyda', year: '2023' },
  { photo: 'leyda-1.jpg', segment: 'Viñas', eventType: 'Viña Leyda en San Juan', comuna: 'Leyda', year: 'desde 2015' },
  { photo: 'leyda-2.jpg', segment: 'Viñas', eventType: 'Viña Leyda, interior con piso', comuna: 'Leyda', year: 'desde 2015' },
  { photo: 'fundoleyda-1.jpg', segment: 'Viñas', eventType: 'Fundo Leyda', comuna: 'Leyda', year: '2023' },
  { photo: 'fundoleyda-2.jpg', segment: 'Viñas', eventType: 'Fundo Leyda, pabellones', comuna: 'Leyda', year: '2023' },
  { photo: 'cata-1.jpg', segment: 'Social', eventType: 'Cata de vinos, Plaza de las Flores', comuna: 'San Antonio', year: '2023' },
  { photo: 'cata-2.jpg', segment: 'Social', eventType: 'Cata de vinos, montaje', comuna: 'San Antonio', year: '2023' },
  { photo: 'pista-1.jpg', segment: 'Social', eventType: 'Pista de baile damero', comuna: 'Algarrobo', tentSize: '6 × 6 m', year: '2023' },
  { photo: 'pista-2.jpg', segment: 'Social', eventType: 'Pista de baile, instalada', comuna: 'Algarrobo', tentSize: '6 × 6 m', year: '2023' },
];

const SEGMENTS = ['Todos', 'Portuario', 'Institucional', 'Educación', 'Matrimonios', 'Viñas', 'Social'];

function FilterChip({ label, on, onClick, count }) {
  return (
    <button onClick={onClick} aria-pressed={on}
      style={{
        minHeight: '40px', padding: '0 16px', borderRadius: 'var(--radius-input)', cursor: 'pointer',
        display: 'inline-flex', alignItems: 'center', gap: '8px',
        font: 'var(--type-button)', letterSpacing: 'var(--ls-button)',
        border: `1px solid ${on ? 'var(--border-strong)' : 'var(--border-default)'}`,
        background: on ? 'var(--surface-inverse)' : 'transparent',
        color: on ? 'var(--text-inverse)' : 'var(--text-body)',
        transition: 'var(--transition-hover)',
      }}>
      {label}
      {count != null && <span style={{ fontSize: 'var(--text-size-nano)', opacity: .6, fontVariantNumeric: 'tabular-nums' }}>{count}</span>}
    </button>
  );
}

/** Portrait-first gallery. The archive is phone photography, so the wells are 3:4
    and the grid is denser than a standard card grid. */
function CasesGrid({ mobile, cases, cols = 4, onOpen }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr 1fr' : `repeat(${cols},1fr)`, gap: mobile ? 'var(--space-3)' : 'var(--space-4)' }}>
      {cases.map((c, i) => (
        <Reveal key={c.photo} delay={(i % cols) * 60}>
          <CaseCard image={`${PHOTOS}/${c.photo}`} alt={`${c.eventType}, ${c.comuna}`}
            ratio="var(--ratio-portrait)"
            onClick={onOpen ? () => onOpen(i) : undefined}
            segment={c.segment} eventType={c.eventType} comuna={c.comuna}
            people={c.people} tentSize={c.tentSize} year={c.year} />
        </Reveal>
      ))}
    </div>
  );
}

function Casos({ mobile = false, onCta = () => {} }) {
  const [filter, setFilter] = React.useState('Todos');
  const [zoom, setZoom] = React.useState(null);
  const shown = CASES.filter((c) => filter === 'Todos' || c.segment === filter);
  const countOf = (s) => (s === 'Todos' ? CASES.length : CASES.filter((c) => c.segment === s).length);

  return (
    <div>
      <PageHero mobile={mobile} photo="santamaria-2.jpg" eyebrow="Casos reales"
        title="La misma empresa que monta para un puerto monta el matrimonio"
        lead="Sin fotos de catálogo. Las treinta imágenes de esta página se tomaron en terreno, en la comuna que dice cada una." />

      <PhotoBand mobile={mobile} height={300}
        photos={['dpworld-2.jpg', 'armada-1.jpg', 'huertos-1.jpg', 'cementos-2.jpg', 'leyda-2.jpg', 'pista-1.jpg']}
        caption="Terminal portuario, capitanía, viña, faena, matrimonio y pista de baile. Litoral Central, 2023." />

      <Section>
        <Reveal><TrustStrip names={CLIENTS} /></Reveal>
        <div style={{ margin: 'var(--space-8) 0' }}><DrawRule /></div>
        <Reveal>
          <div style={{ display: 'flex', gap: 'var(--touch-gap)', flexWrap: 'wrap', marginBottom: 'var(--space-8)' }}>
            {SEGMENTS.map((s) => <FilterChip key={s} label={s} count={countOf(s)} on={s === filter} onClick={() => setFilter(s)} />)}
          </div>
        </Reveal>
        <CasesGrid mobile={mobile} cases={shown} onOpen={setZoom} />
      </Section>

      <Section tone="dark">
        <Reveal><SectionHeading index={2} eyebrow="Testimonios" tone="dark" title="Lo que dicen quienes ya firmaron" /></Reveal>
        <RevealGroup step={90} style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : 'repeat(3,1fr)', gap: 'var(--space-12)', marginTop: 'var(--space-12)' }}>
          {[0, 1, 2].map((i) => (
            <Testimonial key={i} tone="dark"
              quote="[[CONFIRMAR: testimonio real, con nombre, cargo y una cifra]]"
              name="[[CONFIRMAR: nombre]]" role="[[CONFIRMAR: cargo]]" organisation="[[CONFIRMAR: organización]]"
              metric="[[CONFIRMAR: dato numérico]]" />
          ))}
        </RevealGroup>
      </Section>

      <Section tone="sunken">
        <Reveal>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-8)', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ maxWidth: '44ch' }}>
              <h2 style={{ font: 'var(--type-h2)', letterSpacing: 'var(--ls-display)', margin: 0 }}>¿Su evento se parece a alguno de estos?</h2>
              <p style={{ font: 'var(--type-body)', color: 'var(--text-muted)', marginTop: 'var(--space-3)' }}>
                Dígame cuál y le mando el plano y el valor de ese montaje.
              </p>
            </div>
            <Button size="lg" withArrow onClick={onCta} fullWidth={mobile}>Obtener mi cotización sin costo</Button>
          </div>
        </Reveal>
      </Section>

      <Lightbox items={shown} index={zoom} onClose={() => setZoom(null)} onIndex={setZoom} />
    </div>
  );
}

Object.assign(window, { Casos, CasesGrid, FilterChip, CASES, CLIENTS, SEGMENTS });
