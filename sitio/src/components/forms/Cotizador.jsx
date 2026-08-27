import React from 'react';
import { Button } from '../actions/Button.jsx';
import { Field } from './Field.jsx';
import { Select } from './Select.jsx';
import { StepIndicator } from './StepIndicator.jsx';
import { Alert } from '../feedback/Alert.jsx';
import { Icon } from '../../lib/Icon.jsx';
import { WhatsAppLink } from '../actions/WhatsAppLink.jsx';
import { COMUNAS, PISOS as LISTA_PISOS } from '../../data/site.js';

const STEPS = ['Evento', 'Terreno', 'Contacto'];
const TIPOS = ['Matrimonio', 'Licenciatura', 'Inauguración', 'Evento corporativo', 'Feria', 'Actividad municipal'];
/* Una sola lista de pisos en todo el sitio: el configurador y el formulario
   tienen que ofrecer exactamente las mismas cuatro opciones, o el dato que viaja
   de uno a otro deja de calzar. */
const PISOS = LISTA_PISOS.map((x) => x.label);

/* Validation fires on blur, never while typing, and every message says how to fix
   the value rather than that it is wrong. */
const phoneRule = (v) => (v && v.replace(/\D/g, '').length !== 9 ? 'El teléfono necesita 9 dígitos, sin el +56' : '');
const mailRule = (v) => (v && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) ? 'Falta el @ o el dominio. Ejemplo: nombre@empresa.cl' : '');

function Summary({ data }) {
  const rows = [
    ['Tipo de evento', data.tipo], ['Fecha', data.fecha], ['Comuna', data.comuna],
    ['Personas', data.personas], ['Piso', data.piso], ['Factura', data.factura],
  ].filter(([, v]) => v);
  if (!rows.length) return null;
  return (
    <aside style={{ background: 'var(--surface-sunken)', borderRadius: 'var(--radius-card)', padding: 'var(--pad-card)', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
      <span className="eyebrow">Lo que ya nos contó</span>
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

/**
 * The qualified route. Three steps of business questions, a persistent summary of
 * what has been answered, and every recovery state designed rather than described.
 *
 * `prefill` lets the configurator hand over what the visitor already chose, so the
 * form opens partly answered instead of asking the same thing twice.
 */
export function Cotizador({ prefill }) {
  const [step, setStep] = React.useState(0);
  const [data, setData] = React.useState(() => ({ ...prefill }));
  const [status, setStatus] = React.useState('editing'); // editing | sending | serverError | success
  const [errors, setErrors] = React.useState({});

  /* A later hand-off from the configurator should still land, but must never
     overwrite something the visitor has already typed. */
  React.useEffect(() => {
    if (!prefill) return;
    setData((d) => {
      const next = { ...d };
      for (const [k, v] of Object.entries(prefill)) if (!next[k]) next[k] = v;
      return next;
    });
  }, [prefill]);

  const set = (k) => (e) => setData((d) => ({ ...d, [k]: e.target.value }));
  const blur = (k, rule) => () => setErrors((x) => ({ ...x, [k]: rule(data[k] || '') }));

  const submit = () => {
    setStatus('sending');
    /* No backend is wired yet: this is the interaction, not the transport.
       [[CONFIRMAR: endpoint de destino del formulario]] */
    setTimeout(() => setStatus('success'), 1000);
  };

  if (status === 'success') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', maxWidth: '52ch' }}>
        <Alert variant="success" title="Recibimos su solicitud">
          Le respondemos hoy antes de las 19:00 con una propuesta y un plano de montaje.
          Si necesita adelantarlo, escríbanos por WhatsApp y lo vemos ahora.
        </Alert>
        <div className="row">
          <WhatsAppLink variant="secondary" />
          <Button variant="ghost" onClick={() => { setStatus('editing'); setStep(0); }}>Enviar otra solicitud</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="cols cols--form">
      <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
        <StepIndicator steps={STEPS} current={step} />

        {status === 'serverError' && (
          <Alert
            variant="error" title="No pudimos enviar su solicitud"
            action={
              <div className="row">
                <Button size="sm" onClick={submit}>Reintentar</Button>
                <WhatsAppLink size="sm" variant="secondary" />
              </div>
            }
          >
            Fue un problema nuestro, no suyo. Todo lo que escribió sigue abajo, intacto.
          </Alert>
        )}

        {step === 0 && (
          <div className="cards cards--pair">
            <Select label="Tipo de evento" name="tipo" required value={data.tipo} onChange={set('tipo')} options={TIPOS} />
            <Field label="Fecha del evento" name="fecha" type="date" required value={data.fecha} onChange={set('fecha')} help="Si aún no está fija, ponga la más probable." />
            <Select label="Comuna" name="comuna" required value={data.comuna} onChange={set('comuna')} options={COMUNAS} help="Santiago y Región de Valparaíso. Si no está en la lista, elija «Otra comuna»." />
            <Field label="Número de personas" name="personas" type="number" required value={data.personas} onChange={set('personas')} help="Un número aproximado sirve." />
          </div>
        )}

        {step === 1 && (
          <div className="cards cards--pair">
            <Select label="Tipo de piso" name="piso" required value={data.piso} onChange={set('piso')} options={PISOS} help="Define el sistema de anclaje." />
            <Select label="¿Requiere factura?" name="factura" required value={data.factura} onChange={set('factura')} options={['Sí', 'No', 'Todavía no sé']} />
            <Field label="Dirección o referencia del lugar" name="lugar" value={data.lugar} onChange={set('lugar')} help="Nombre del fundo, condominio o calle. Basta para ubicarlo." />
          </div>
        )}

        {step === 2 && (
          <div className="cards cards--pair">
            <Field label="Nombre y apellido" name="nombre" required value={data.nombre} onChange={set('nombre')} />
            <Field label="Organización" name="org" value={data.org} onChange={set('org')} help="Si es un evento particular, déjelo en blanco." />
            <Field
              label="Teléfono" name="telefono" type="tel" required value={data.telefono}
              onChange={set('telefono')} onBlur={blur('telefono', phoneRule)} error={errors.telefono}
              help="Para coordinar la visita técnica."
              privacyNote="Lo usamos sólo para responder esta cotización. No lo compartimos con terceros ni lo usamos para publicidad."
            />
            <Field
              label="Correo" name="correo" type="email" required value={data.correo}
              onChange={set('correo')} onBlur={blur('correo', mailRule)} error={errors.correo}
              help="Ahí le enviamos la propuesta y el plano."
            />
          </div>
        )}

        <div className="row">
          {step > 0 && <Button variant="secondary" onClick={() => setStep(step - 1)}>Volver</Button>}
          {step < 2
            ? <Button withArrow onClick={() => setStep(step + 1)}>Continuar</Button>
            : <Button withArrow loading={status === 'sending'} onClick={submit}>Obtener mi cotización sin costo</Button>}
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
          <h3 style={{ font: 'var(--type-h4)', fontSize: '1rem', margin: 0 }}>¿Prefiere no llenar el formulario?</h3>
          <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', color: 'var(--text-muted)', margin: 0 }}>
            Escríbanos por WhatsApp con la fecha y la comuna. Con eso ya podemos empezar.
          </p>
          <div><WhatsAppLink variant="ghost" size="sm">Abrir WhatsApp</WhatsAppLink></div>
        </div>
      </div>
    </div>
  );
}
