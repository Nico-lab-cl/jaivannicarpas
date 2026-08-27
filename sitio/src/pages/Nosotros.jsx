import React from 'react';
import { Button } from '../components/actions/Button.jsx';
import { SectionHeading } from '../components/layout/SectionHeading.jsx';
import { TrustStrip } from '../components/content/TrustStrip.jsx';
import { Section, PageHero, PhotoBand, ListaNumerada } from '../chrome/Chrome.jsx';
import { Reveal, RevealGroup } from '../lib/motion.jsx';
import { Photo } from '../lib/Photo.jsx';
import { Icon } from '../lib/Icon.jsx';
import { useRouter } from '../router.jsx';
import { CIFRAS, ZONAS, PRINCIPIOS, CLIENTS } from '../data/site.js';

/* The credibility page. Its job is to make the port client and the bride believe
   the same company. Facts, coverage, crew — no founder mythology. */

function Cifra({ k, v }) {
  /* A pending figure stays visibly pending, but never louder than a real one:
     an em dash holds the slot and the marker sits underneath at body size. */
  const pending = typeof v === 'string' && v.includes('CONF');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border-hairline)' }}>
      <span className="eyebrow">{k}</span>
      {pending ? (
        <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span className="pending" style={{ font: 'var(--type-h2)', fontSize: 'clamp(1.75rem,calc(20px + 1.4vw),2.5rem)', letterSpacing: 'var(--ls-display)' }}>—</span>
          <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', color: 'var(--text-muted)' }}>[[CONFIRMAR]]</span>
        </span>
      ) : (
        <span style={{ font: 'var(--type-h2)', fontSize: 'clamp(1.75rem,calc(20px + 1.4vw),2.5rem)', letterSpacing: 'var(--ls-display)', color: 'var(--text-strong)', fontVariantNumeric: 'tabular-nums' }}>
          {v}
        </span>
      )}
    </div>
  );
}

/* La sección de los dos públicos eran dos tarjetas de texto: 694 px de blanco
   con un ícono arriba. El argumento de la página es que la MISMA empresa monta
   para un puerto y para un matrimonio, y eso es precisamente algo que se
   demuestra mostrando las dos cosas, no enumerándolas. Cada columna lleva ahora
   su fotografía, con pie que dice dónde se tomó. */
const PUBLICOS = [
  {
    h: 'Empresas e instituciones', icon: 'hard-hat',
    foto: 'cementos-1',
    pie: 'Cementos San Juan, San Antonio.',
    items: ['Puertos y operadores logísticos', 'Municipalidades y servicios públicos', 'Colegios, CFT e institutos', 'Viñas, faenas e industria'],
    foot: 'Orden de compra, factura, antecedentes técnicos para permisos y montaje sin detener la operación.',
  },
  {
    h: 'Eventos particulares', icon: 'users',
    foto: 'tunquen-2',
    pie: 'Matrimonio en Tunquén.',
    items: ['Matrimonios', 'Licenciaturas y graduaciones', 'Cumpleaños y aniversarios', 'Activaciones con promotores'],
    foot: 'Le decimos qué carpa le sirve, cuánto ocupa en el terreno y qué pasa si llueve. Sin letra chica.',
  },
];

export function Nosotros() {
  const { go } = useRouter();
  return (
    <>
      <PageHero
        hero="nosotros" eyebrow="35 años montando"
        title="Treinta y cinco años montando carpas que no se caen."
        lead="Con Viña Leyda llevamos quince. Y no cambiamos el criterio en el camino: la carpa de una licenciatura se ancla con el mismo cálculo que la de una faena portuaria."
        leadCorto="Con Viña Leyda llevamos quince."
      />

      <Section>
        <RevealGroup step={70} className="stats">
          {CIFRAS.map((c) => <Cifra key={c.k} k={c.k} v={c.v} />)}
        </RevealGroup>
      </Section>

      <PhotoBand
        height={280}
        photos={['leyda-1', 'dpworld-3', 'cft-2', 'tunquen-3', 'dideco-1', 'fundoleyda-1']}
        caption="Viña Leyda, terminal DP World, Instituto CFT, Tunquén, DIDECO Cartagena y Fundo Leyda."
      />

      <Section tone="sunken">
        <div className="cols cols--2">
          <div>
            <Reveal><SectionHeading index={1} eyebrow="Cómo trabajamos" title="Cuatro reglas que no negociamos" /></Reveal>
            {/* Era una copia a mano de `StepRow`, con los mismos estilos escritos
                de nuevo y otros nombres de campo. Ahora comparte el componente,
                que es lo que hace que la regla de móvil valga para los tres
                grupos numerados del sitio en vez de para uno. */}
            <ListaNumerada
              items={PRINCIPIOS.map((p, i) => ({ n: i + 1, icon: p.icon, title: p.t, body: p.b }))}
              style={{ marginTop: 'var(--space-8)' }}
              resumen="Ver por qué cada una"
            />
          </div>
          <Reveal delay={120}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
              <div className="well well--photo" style={{ borderRadius: 'var(--radius-card)' }}>
                <Photo name="municipalidad-2" alt="Montaje en terreno, Municipalidad de San Antonio" ratio="photo" sizes="(min-width: 900px) 45vw, 100vw" style={{ filter: 'saturate(.88)' }} />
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
          <SectionHeading
            index={2} eyebrow="Cobertura" title="Santiago y la Región de Valparaíso completa"
            lead="La mayor parte del trabajo está en la Región Metropolitana. En Valparaíso cubrimos la región entera, incluido todo el Litoral Central, que es donde están las referencias institucionales."
            leadCorto="La mayor parte del trabajo está en la Región Metropolitana."
          />
        </Reveal>
        <RevealGroup step={90} className="zonas" style={{ marginTop: 'var(--space-12)' }}>
          {ZONAS.map((z) => (
            <article key={z.id} className="zona" data-empty={z.comunas.length ? '0' : '1'}>
              <header className="zona__head">
                <span className="eyebrow">{z.lead}</span>
                <h3 className="zona__region">{z.region}</h3>
                <p className="zona__detail">{z.detail}</p>
              </header>
              {z.comunas.length > 0 && (
                <ul className="zona__comunas">
                  {z.comunas.map((c) => (
                    <li key={c}>
                      <Icon name="map-pin" size={14} color="var(--text-muted)" />{c}
                    </li>
                  ))}
                </ul>
              )}
              {z.nota && <p className="zona__nota">{z.nota}</p>}
            </article>
          ))}
        </RevealGroup>
      </Section>

      <Section tone="sunken">
        <Reveal><SectionHeading index={3} eyebrow="Quién nos contrata" title="Dos públicos, un mismo estándar de montaje" /></Reveal>
        <Reveal delay={90} style={{ marginTop: 'var(--space-12)' }}>
          <div className="cards cards--pair">
            {PUBLICOS.map((col) => (
              <article key={col.h} className="publico">
                <div className="publico__foto">
                  <Photo
                    name={col.foto} alt={col.pie} ratio="wide"
                    sizes="(min-width: 860px) 46vw, 100vw"
                    style={{ filter: 'saturate(.88)' }}
                  />
                </div>
                <div className="publico__cuerpo">
                  <Icon name={col.icon} size={26} color="var(--jv-grafito-700)" />
                  <h3 className="publico__titulo">{col.h}</h3>
                  <ul className="publico__lista">
                    {col.items.map((i) => (
                      <li key={i}>
                        <Icon name="check" size={17} color="var(--jv-grafito-500)" />{i}
                      </li>
                    ))}
                  </ul>
                  <p className="publico__pie">{col.foot}</p>
                  <span className="publico__credito">{col.pie}</span>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </Section>

      <Section tone="dark">
        <div className="cols cols--split" style={{ alignItems: 'center' }}>
          <Reveal>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
              <h2 style={{ font: 'var(--type-h2)', letterSpacing: 'var(--ls-display)', color: 'var(--text-inverse)', margin: 0, maxWidth: '26ch' }}>
                Si llegó hasta acá, lo que falta es ver su terreno.
              </h2>
              <div><Button size="lg" withArrow onClick={() => go('contacto')}>Agendar visita técnica sin costo</Button></div>
            </div>
          </Reveal>
          <Reveal delay={120}><TrustStrip tone="dark" label="Hemos montado para" names={CLIENTS} /></Reveal>
        </div>
      </Section>
    </>
  );
}
