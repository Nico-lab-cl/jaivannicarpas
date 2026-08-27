import React from 'react';
import { Button } from '../components/actions/Button.jsx';
import { SectionHeading } from '../components/layout/SectionHeading.jsx';
import { FaqItem } from '../components/content/FaqItem.jsx';
import { Alert } from '../components/feedback/Alert.jsx';
import { Section, PageHero, PhotoBand } from '../chrome/Chrome.jsx';
import { Reveal, RevealGroup } from '../lib/motion.jsx';
import { Icon } from '../lib/Icon.jsx';
import { Cotizador } from '../components/forms/Cotizador.jsx';
import { readPrefill } from '../components/Configurador.jsx';
import { CONTACTO, FAQS, EXPERIENCIA, waLink } from '../data/site.js';

const CANALES = [
  {
    icon: 'message-circle', h: 'WhatsApp',
    b: 'La vía rápida. Mándenos fecha y comuna y le respondemos ahí mismo.',
    v: CONTACTO.telefono, cta: 'Abrir WhatsApp', href: waLink(),
  },
  {
    icon: 'phone', h: 'Teléfono',
    b: 'Si prefiere hablar. Atendemos en horario de faena.',
    v: CONTACTO.telefono, cta: 'Llamar',
    href: `tel:+${CONTACTO.whatsappDigits}`,
  },
  {
    icon: 'mail', h: 'Correo',
    b: 'Para órdenes de compra, licitaciones y documentación formal.',
    v: CONTACTO.correo, cta: 'Escribir',
    href: `mailto:${CONTACTO.correo}?subject=${encodeURIComponent('Cotización desde la página web')}`,
  },
];

function Canal({ c }) {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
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
        <Button variant="secondary" size="sm" href={c.href || undefined} disabled={!c.href}>
          {c.cta}
        </Button>
      </div>
    </div>
  );
}

export function Contacto() {
  /* Read once on mount: if the visitor came from the configurator, the form
     opens already carrying what they chose there. */
  const [prefill] = React.useState(() => readPrefill());

  return (
    <>
      <PageHero
        hero="contacto" eyebrow="Contacto"
        title="Dos maneras de llegar a nosotros. Ninguna le va a costar nada."
        lead="Si tiene la fecha y la comuna, con eso ya podemos empezar. Si todavía está averiguando, también."
        leadCorto="Con la fecha y la comuna basta para empezar."
      />

      <Section>
        <RevealGroup step={70} className="cards cards--3">
          {CANALES.map((c) => <Canal key={c.h} c={c} />)}
        </RevealGroup>
      </Section>

      <Section tone="sunken" id="cotizador">
        <Reveal>
          <SectionHeading
            index={1} eyebrow="Cotizador" title="O déjenos tres datos y le mandamos el plano"
            lead="Preguntamos lo que hace falta para llegar al terreno con la carpa correcta arriba del camión. Le respondemos el mismo día."
            leadCorto="Le respondemos el mismo día."
          />
        </Reveal>
        <Reveal delay={90} style={{ marginTop: 'var(--space-12)' }}>
          <div style={{ background: 'var(--surface-card)', borderRadius: 'var(--radius-card)', padding: 'var(--pad-card-lg)', boxShadow: 'inset 0 0 0 1px var(--border-hairline)' }}>
            <Cotizador prefill={prefill} />
          </div>
        </Reveal>
      </Section>

      <Section>
        <div className="cols cols--faq">
          <Reveal>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
              <SectionHeading index={2} eyebrow="Preguntas" title="Preguntas frecuentes" />
              <Alert variant="info" title="¿No está su pregunta?">
                Escríbanos por WhatsApp. Respondemos aunque todavía no vaya a contratar.
              </Alert>
            </div>
          </Reveal>
          <div>
            {FAQS.map(([q, a], i) => (
              <Reveal key={q} delay={i * 40}><FaqItem question={q} defaultOpen={i === 0}>{a}</FaqItem></Reveal>
            ))}
          </div>
        </div>
      </Section>

      <PhotoBand height={240} photos={['bordecostero-2', 'santamaria-1', 'municipalidad-1', 'cata-2', 'huertos-2']} />

      <Section tone="dark">
        <Reveal>
          <div className="row" style={{ justifyContent: 'space-between', gap: 'var(--space-8)' }}>
            <div style={{ maxWidth: '46ch' }}>
              <span className="eyebrow eyebrow--inverse">Cobertura</span>
              <h2 style={{ font: 'var(--type-h2)', letterSpacing: 'var(--ls-display)', color: 'var(--text-inverse)', margin: 'var(--space-3) 0 0' }}>
                Santiago y la Región de Valparaíso, con visita técnica sin costo.
              </h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', color: 'rgba(255,255,255,.7)' }}>
                {EXPERIENCIA.anios} años montando carpas
              </span>
              <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', color: 'rgba(255,255,255,.7)' }}>
                {CONTACTO.razonSocial} · {CONTACTO.rut} · {CONTACTO.domicilio}
              </span>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
