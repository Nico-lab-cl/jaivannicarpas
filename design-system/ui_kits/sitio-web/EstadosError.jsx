/* The six recovery states, designed rather than described. */
const { Button, Field, Alert, Icon, SectionHeading, Logo } = window.CarpasJaivanniDesignSystem_04f8ab;

function Frame({ n, title, rule, children }) {
  return (
    <article style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
      <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'baseline', paddingBottom: 'var(--space-3)', borderBottom: '1px solid var(--border-strong)' }}>
        <span style={{ font: 'var(--type-eyebrow)', color: 'var(--jv-coral-ink)', fontVariantNumeric: 'tabular-nums' }}>{String(n).padStart(2, '0')}</span>
        <h3 style={{ font: 'var(--type-h4)', fontSize: '1.0625rem', margin: 0 }}>{title}</h3>
      </div>
      <div style={{ background: 'var(--surface-card)', borderRadius: 'var(--radius-card)', padding: 'var(--pad-card)', boxShadow: 'inset 0 0 0 1px var(--border-hairline)' }}>
        {children}
      </div>
      <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', color: 'var(--text-muted)', margin: 0, maxWidth: '46ch' }}>{rule}</p>
    </article>
  );
}

function EstadosError({ mobile = false }) {
  const [phone, setPhone] = React.useState('9123');
  const [touched, setTouched] = React.useState(true);
  const bad = touched && phone.replace(/\D/g, '').length !== 9;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1fr', gap: 'var(--space-16) var(--space-12)' }}>
      <Frame n={1} title="Error de validación de campo"
        rule="Se dispara al perder el foco, nunca mientras escribe. Tres indicadores redundantes: color, ícono y mensaje que dice cómo arreglarlo. Jamás «Teléfono inválido».">
        <Field label="Teléfono" name="tel-demo" type="tel" required value={phone}
          onChange={(e) => setPhone(e.target.value)} onBlur={() => setTouched(true)}
          error={bad ? 'El teléfono necesita 9 dígitos, sin el +56' : ''}
          success={!bad ? 'Listo' : ''}
          help="Para coordinar la visita técnica."
          privacyNote="Lo usamos sólo para responder esta cotización. No lo compartimos con terceros ni lo usamos para publicidad." />
      </Frame>

      <Frame n={2} title="Error del servidor al enviar"
        rule="Perder un formulario relleno es la fuga más cara y la más fácil de evitar. Se dice explícitamente que nada se perdió y se ofrece una salida alternativa inmediata.">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <Alert variant="error" title="No pudimos enviar su solicitud"
            action={<div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
              <Button size="sm">Reintentar</Button>
              <Button size="sm" variant="secondary">Escribir por WhatsApp</Button>
            </div>}>
            Fue un problema nuestro, no suyo. Todo lo que escribió sigue abajo, intacto.
          </Alert>
          <Field label="Nombre" name="n-demo" value="Rosa Contreras" state="filled" required />
        </div>
      </Frame>

      <Frame n={3} title="Sin conexión / envío en curso"
        rule="Botón bloqueado contra doble clic mientras envía. Si falla, el reintento es un toque. El texto dice qué está pasando.">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', alignItems: 'flex-start' }}>
          <Button loading size="lg">Enviando</Button>
          <Alert variant="info" title="Parece que se cortó la conexión">
            Guardamos lo que escribió en este dispositivo. Cuando vuelva la señal, reintente con un toque.
          </Alert>
        </div>
      </Frame>

      <Frame n={4} title="Fecha no disponible"
        rule="No es un error del usuario: es una oportunidad. Se ofrecen fechas cercanas y la conversación sigue viva.">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <Alert variant="warning" title="El 14 de febrero ya está tomado en Algarrobo">
            Tenemos disponible el 13 y el 15. También podemos revisar otra medida de carpa para el mismo día.
          </Alert>
          <div style={{ display: 'flex', gap: 'var(--touch-gap)', flexWrap: 'wrap' }}>
            <Button size="sm" variant="secondary">Vie 13 feb</Button>
            <Button size="sm" variant="secondary">Dom 15 feb</Button>
            <Button size="sm" variant="ghost">Elegir otra fecha</Button>
          </div>
        </div>
      </Frame>

      <Frame n={5} title="Éxito"
        rule="Confirma qué pasa ahora y cuándo. Una expectativa concreta, no un «¡Gracias!» vacío.">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <Alert variant="success" title="Recibimos su solicitud">
            Le respondemos hoy antes de las 19:00 con una propuesta y un plano de montaje.
          </Alert>
          <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
            <Button variant="secondary" size="sm">Ver casos en Algarrobo</Button>
            <Button variant="ghost" size="sm">Escribir por WhatsApp</Button>
          </div>
        </div>
      </Frame>

      <Frame n={6} title="404 / página vacía"
        rule="Salida a las tres acciones más probables. El logotipo respeta su tamaño mínimo incluso aquí.">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', alignItems: 'flex-start' }}>
          <Logo variant="color" height={70} assetBase="../../assets/logo" />
          <div>
            <h3 style={{ font: 'var(--type-h3)', margin: 0 }}>Esta página no existe</h3>
            <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-small)', color: 'var(--text-muted)', marginTop: 'var(--space-2)' }}>
              Puede que la hayamos movido. Estos son los tres caminos que casi todos buscan.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
            <Button size="sm" withArrow>Cotizar mi carpa</Button>
            <Button size="sm" variant="secondary">Ver el catálogo</Button>
            <Button size="sm" variant="ghost">Volver al inicio</Button>
          </div>
        </div>
      </Frame>
    </div>
  );
}

function EstadosErrorScreen({ mobile = false }) {
  return (
    <div>
      <PageHero mobile={mobile} eyebrow="Recuperación de errores" title="Seis estados, diseñados"
        lead="Cada uno con su antídoto visible: desajuste de intención, barrera de confianza, incapacidad del usuario, carga cognitiva y falla técnica." />
      <Section>
        <EstadosError mobile={mobile} />
      </Section>
    </div>
  );
}

Object.assign(window, { EstadosError, EstadosErrorScreen });
