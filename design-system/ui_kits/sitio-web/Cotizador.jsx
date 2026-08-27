/* The qualified route: a three-step form with business questions, a persistent
   summary of what has been answered, and every recovery state designed. */
const { Button, Field, Select, StepIndicator, Alert, Icon, SectionHeading } = window.CarpasJaivanniDesignSystem_04f8ab;

const STEPS = ['Evento', 'Terreno', 'Contacto'];
const COMUNAS = ['Algarrobo', 'El Quisco', 'El Tabo', 'Cartagena', 'Santo Domingo', 'San Antonio', 'Tunquén', 'Leyda'];
const TIPOS = ['Matrimonio', 'Licenciatura', 'Inauguración', 'Evento corporativo', 'Feria', 'Actividad municipal'];
const PISOS = ['Pasto', 'Arena', 'Pavimento', 'Tierra'];

function Summary({ data }) {
  const rows = [
    ['Tipo de evento', data.tipo], ['Fecha', data.fecha], ['Comuna', data.comuna],
    ['Personas', data.personas], ['Piso', data.piso], ['Factura', data.factura],
  ].filter(([, v]) => v);
  if (!rows.length) return null;
  return (
    <aside style={{ background: 'var(--surface-sunken)', borderRadius: 'var(--radius-card)', padding: 'var(--pad-card)', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
      <span style={{ font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: 'var(--text-muted)' }}>Lo que ya nos contó</span>
      <dl style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
        {rows.map(([k, v]) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between', gap: 'var(--space-4)', paddingBottom: 'var(--space-2)', borderBottom: '1px solid var(--border-hairline)' }}>
            <dt style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', color: 'var(--text-muted)' }}>{k}</dt>
            <dd style={{ margin: 0, font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', fontWeight: 600, color: 'var(--text-strong)', textAlign: 'right' }}>{v}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

function Cotizador({ mobile = false, forceState = null }) {
  const [step, setStep] = React.useState(0);
  const [data, setData] = React.useState({});
  const [status, setStatus] = React.useState(forceState || 'editing'); // editing | sending | serverError | dateTaken | success
  const [errors, setErrors] = React.useState({});
  const set = (k) => (e) => setData((d) => ({ ...d, [k]: e.target.value }));

  /* Validation fires on blur, never while typing. */
  const validateOnBlur = (k, rule) => () => setErrors((x) => ({ ...x, [k]: rule(data[k] || '') }));
  const phoneRule = (v) => (v && v.replace(/\D/g, '').length !== 9 ? 'El teléfono necesita 9 dígitos, sin el +56' : '');
  const mailRule = (v) => (v && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) ? 'Falta el @ o el dominio. Ejemplo: nombre@empresa.cl' : '');

  const submit = () => {
    setStatus('sending');
    setTimeout(() => setStatus(Math.random() < 0.5 ? 'success' : 'serverError'), 1200);
  };

  if (status === 'success') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', maxWidth: '52ch' }}>
        <Alert variant="success" title="Recibimos su solicitud">
          Le respondemos hoy antes de las 19:00 con una propuesta y un plano de montaje. Si necesita adelantarlo,
          escríbanos por WhatsApp y lo vemos ahora.
        </Alert>
        <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
          <Button variant="secondary">Escribir por WhatsApp</Button>
          <Button variant="ghost" onClick={() => { setStatus('editing'); setStep(0); }}>Enviar otra solicitud</Button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1.6fr 1fr', gap: 'var(--space-12)', alignItems: 'start' }}>
      <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
        <StepIndicator steps={STEPS} current={step} />

        {status === 'serverError' && (
          <Alert variant="error" title="No pudimos enviar su solicitud"
            action={<div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
              <Button size="sm" onClick={submit}>Reintentar</Button>
              <Button size="sm" variant="secondary">Escribir por WhatsApp</Button>
            </div>}>
            Fue un problema nuestro, no suyo. Todo lo que escribió sigue abajo, intacto.
          </Alert>
        )}
        {status === 'dateTaken' && (
          <Alert variant="warning" title="Esa fecha ya está tomada en esa comuna">
            Tenemos disponible el 13 y el 15 de febrero en Algarrobo. ¿Le sirve alguna? También podemos revisar
            una carpa de otra medida para la misma fecha.
          </Alert>
        )}

        {step === 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1fr', gap: 'var(--space-6)' }}>
            <Select label="Tipo de evento" name="tipo" required value={data.tipo} onChange={set('tipo')} options={TIPOS} />
            <Field label="Fecha del evento" name="fecha" type="date" required value={data.fecha} onChange={set('fecha')}
              help="Si aún no está fija, ponga la más probable." />
            <Select label="Comuna" name="comuna" required value={data.comuna} onChange={set('comuna')} options={COMUNAS}
              help="Cobertura sin recargo entre Algarrobo y Santo Domingo." />
            <Field label="Número de personas" name="personas" type="number" required value={data.personas} onChange={set('personas')}
              help="Un número aproximado sirve." />
          </div>
        )}

        {step === 1 && (
          <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1fr', gap: 'var(--space-6)' }}>
            <Select label="Tipo de piso" name="piso" required value={data.piso} onChange={set('piso')} options={PISOS}
              help="Define el sistema de anclaje." />
            <Select label="¿Requiere factura?" name="factura" required value={data.factura} onChange={set('factura')} options={['Sí', 'No', 'Todavía no sé']} />
            <Field label="Dirección o referencia del lugar" name="lugar" value={data.lugar} onChange={set('lugar')}
              help="Nombre del fundo, condominio o calle. Basta para ubicarlo." style={{ gridColumn: mobile ? 'auto' : 'span 2' }} />
          </div>
        )}

        {step === 2 && (
          <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1fr', gap: 'var(--space-6)' }}>
            <Field label="Nombre y apellido" name="nombre" required value={data.nombre} onChange={set('nombre')} />
            <Field label="Organización" name="org" value={data.org} onChange={set('org')} help="Si es un evento particular, déjelo en blanco." />
            <Field label="Teléfono" name="telefono" type="tel" required value={data.telefono} onChange={set('telefono')}
              onBlur={validateOnBlur('telefono', phoneRule)} error={errors.telefono}
              help="Para coordinar la visita técnica."
              privacyNote="Lo usamos sólo para responder esta cotización. No lo compartimos con terceros ni lo usamos para publicidad." />
            <Field label="Correo" name="correo" type="email" required value={data.correo} onChange={set('correo')}
              onBlur={validateOnBlur('correo', mailRule)} error={errors.correo}
              help="Ahí le enviamos la propuesta y el plano." />
          </div>
        )}

        <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap', alignItems: 'center' }}>
          {step > 0 && <Button variant="secondary" onClick={() => setStep(step - 1)}>Volver</Button>}
          {step < 2
            ? <Button withArrow onClick={() => setStep(step + 1)} fullWidth={mobile}>Continuar</Button>
            : <Button withArrow loading={status === 'sending'} onClick={submit} fullWidth={mobile}>Obtener mi cotización sin costo</Button>}
          {step === 2 && status !== 'sending' && (
            <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', color: 'var(--text-muted)' }}>
              Le respondemos hoy antes de las 19:00.
            </span>
          )}
        </div>
      </form>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <Summary data={data} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', padding: 'var(--pad-card)', borderRadius: 'var(--radius-card)', boxShadow: 'inset 0 0 0 1px var(--border-hairline)' }}>
          <Icon name="message-circle" size={20} color="var(--jv-grafito-700)" />
          <h4 style={{ font: 'var(--type-h4)', fontSize: '1rem', margin: 0 }}>¿Prefiere no llenar el formulario?</h4>
          <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', color: 'var(--text-muted)', margin: 0 }}>
            Escríbanos por WhatsApp con la fecha y la comuna. Con eso ya podemos empezar.
          </p>
          <div><Button variant="ghost" size="sm">Abrir WhatsApp</Button></div>
        </div>
      </div>
    </div>
  );
}

function CotizadorScreen({ mobile = false }) {
  return (
    <div>
      <PageHero mobile={mobile} eyebrow="Cotizador" title="Tres preguntas y una visita técnica sin costo"
        lead="Preguntamos lo que hace falta para llegar al terreno con la carpa correcta arriba del camión." />
      <Section>
        <Reveal><Cotizador mobile={mobile} /></Reveal>
      </Section>
    </div>
  );
}

Object.assign(window, { Cotizador, CotizadorScreen, Summary, STEPS, COMUNAS, TIPOS, PISOS });
