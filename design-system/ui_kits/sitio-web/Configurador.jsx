/* Visual size configurator. The planner stops imagining and starts seeing.
   Output pre-loads the quote form. */
const { Button, Select, Icon, SectionHeading, PlanFigure } = window.CarpasJaivanniDesignSystem_04f8ab;

const FORMATOS = [
  { id: 'banquete', label: 'Banquete', m2: 1.4, note: 'Mesas redondas de 10' },
  { id: 'coctel', label: 'Cóctel', m2: 0.8, note: 'De pie, mesas altas' },
  { id: 'ceremonia', label: 'Ceremonia', m2: 1.0, note: 'Sillas en filas' },
  { id: 'feria', label: 'Feria', m2: 2.0, note: 'Stands y circulación' },
];

const INVENTARIO = [
  { label: 'Pabellón 6 × 12', w: 12, d: 6 },
  { label: 'Estructural 10 × 15', w: 15, d: 10 },
  { label: 'Estructural 10 × 20', w: 20, d: 10 },
  { label: 'Estructural 10 × 30', w: 30, d: 10 },
];

function Configurador({ mobile = false, embedded = false }) {
  const [people, setPeople] = React.useState(150);
  const [formato, setFormato] = React.useState('banquete');
  const f = FORMATOS.find((x) => x.id === formato);
  const needed = Math.round(people * f.m2);
  const pick = INVENTARIO.find((t) => t.w * t.d >= needed) || INVENTARIO[INVENTARIO.length - 1];
  const tables = formato === 'banquete' ? Math.ceil(people / 10) : 0;
  const short = pick.w * pick.d < needed;

  const stat = (k, v) => (
    <div key={k} style={{ display: 'flex', flexDirection: 'column', gap: '4px', paddingTop: 'var(--space-3)', borderTop: '1px solid var(--border-hairline)' }}>
      <span style={{ font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: 'var(--text-muted)' }}>{k}</span>
      <span style={{ font: 'var(--type-h4)', fontSize: '1.25rem', color: 'var(--text-strong)', fontVariantNumeric: 'tabular-nums' }}>{v}</span>
    </div>
  );

  return (
    <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '340px 1fr', gap: 'var(--space-12)', alignItems: 'start' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          <label htmlFor="people" style={{ font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: 'var(--text-muted)' }}>
            Número de personas
          </label>
          <output style={{ font: 'var(--type-h2)', letterSpacing: 'var(--ls-display)', color: 'var(--text-strong)', fontVariantNumeric: 'tabular-nums' }}>{people}</output>
          <input id="people" name="people" type="range" min="20" max="600" step="10" value={people}
            onChange={(e) => setPeople(+e.target.value)}
            style={{ width: '100%', accentColor: 'var(--jv-grafito-700)', height: '32px' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', color: 'var(--text-muted)' }}>
            <span>20</span><span>600</span>
          </div>
        </div>

        <fieldset style={{ border: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          <legend style={{ font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: 'var(--text-muted)', padding: 0, marginBottom: 'var(--space-2)' }}>
            Formato
          </legend>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--touch-gap)' }}>
            {FORMATOS.map((o) => {
              const on = o.id === formato;
              return (
                <button key={o.id} onClick={() => setFormato(o.id)} aria-pressed={on}
                  style={{
                    minHeight: 'var(--touch-min)', padding: '10px 12px', textAlign: 'left', cursor: 'pointer',
                    borderRadius: 'var(--radius-input)', border: `1px solid ${on ? 'var(--border-strong)' : 'var(--border-default)'}`,
                    background: on ? 'var(--surface-inverse)' : 'transparent', color: on ? 'var(--text-inverse)' : 'var(--text-body)',
                    display: 'flex', flexDirection: 'column', gap: '2px', transition: 'var(--transition-hover)',
                  }}>
                  <span style={{ font: 'var(--type-button)' }}>{o.label}</span>
                  <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', opacity: .7 }}>{o.note}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
          {stat('Superficie necesaria', `${needed} m²`)}
          {stat('Carpa sugerida', pick.label.replace(/^\S+ /, ''))}
        </div>

        {short && (
          <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', color: 'var(--jv-warning)', margin: 0, display: 'flex', gap: '8px' }}>
            <Icon name="triangle-alert" size={17} color="var(--jv-warning)" />
            Para ese número conviene combinar dos carpas. Lo definimos en la visita técnica.
          </p>
        )}

        <Button withArrow fullWidth={mobile}>Cotizar esta carpa</Button>
        <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', color: 'var(--text-muted)', margin: 0 }}>
          El cotizador se abre con estos datos ya cargados. [[CONFIRMAR: superficie por persona real por formato]]
        </p>
      </div>

      <div style={{ background: 'var(--surface-sunken)', borderRadius: 'var(--radius-card)', padding: mobile ? 'var(--space-6)' : 'var(--space-8)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 'var(--space-6)', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
          <span style={{ font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: 'var(--text-muted)' }}>
            Planta · {pick.label}
          </span>
          <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}>
            {pick.w * pick.d} m² · {tables ? `${tables} mesas de 10` : f.note}
          </span>
        </div>
        <PlanFigure width={pick.w} depth={pick.d} safety={1.5} tables={tables} />
      </div>
    </div>
  );
}

function ConfiguradorScreen({ mobile = false }) {
  return (
    <div>
      <PageHero mobile={mobile} eyebrow="Configurador" title="Vea qué carpa le corresponde antes de hablar con nadie"
        lead="Elija el número de personas y el formato. La planta se dibuja con la huella real, las cotas y el área de seguridad perimetral." />
      <Section>
        <Reveal><Configurador mobile={mobile} /></Reveal>
      </Section>
    </div>
  );
}

Object.assign(window, { Configurador, ConfiguradorScreen, FORMATOS, INVENTARIO });
