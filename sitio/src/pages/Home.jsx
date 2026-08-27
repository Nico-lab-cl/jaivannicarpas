import React from 'react';
import { Button } from '../components/actions/Button.jsx';
import { SectionHeading } from '../components/layout/SectionHeading.jsx';
import { Catalogo } from '../components/Catalogo.jsx';
import { CaseCard } from '../components/content/CaseCard.jsx';
import { ClientesCarrusel } from '../components/content/ClientesCarrusel.jsx';
import { Vitrina } from '../components/content/Vitrina.jsx';
import { FaqItem } from '../components/content/FaqItem.jsx';
import { Section, PhotoBand, ListaNumerada } from '../chrome/Chrome.jsx';
import { Reveal, RevealGroup, DrawRule, useMedia } from '../lib/motion.jsx';
import { Icon } from '../lib/Icon.jsx';
import { Photo, HeroImage } from '../lib/Photo.jsx';
import { Model } from '../three/Model.jsx';
import { useRouter } from '../router.jsx';
import { CLIENTS, CASES, HALLAZGOS, PASOS, FAQS } from '../data/site.js';

/* Content order follows the micro-yes sequence:
   value → proof → problem → method → price → cases → objections → close. */

function Hero() {
  const { go } = useRouter();
  const angosto = !useMedia('(min-width: 900px)');
  return (
    <div className="hero hero--home">
      <div className="hero__media hero__media--parallax">
        <HeroImage id="home" />
      </div>
      <div className="hero__scrim" />
      <div className="container hero__body">
        <div className="hero__inner">
          {/* Three lines and two buttons. The earlier version stacked an eyebrow,
              a headline and two paragraphs over the photograph, which left the
              image reading as texture behind a wall of type — and the image is
              the argument. Everything that was explanation moved down the page. */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
            <Reveal>
              <span className="eyebrow eyebrow--inverse">35 años · Santiago y Región de Valparaíso</span>
            </Reveal>
            <Reveal delay={70}>
              {/* Tamaño y medida viven en `.hero h1` (app.css). Puestos acá en
                  línea ganaban por especificidad y dejaban el titular en 64 px,
                  tapando la fotografía. */}
              <h1 style={{ color: 'var(--text-inverse)', margin: 0, textShadow: '0 1px 24px rgba(20,21,18,.35)' }}>
                Su evento sigue en pie, llueva o sople.
              </h1>
            </Reveal>
            <Reveal delay={140}>
              {/* Los treinta y cinco años ya están en el sobretítulo, dos líneas
                  más arriba. En un teléfono repetirlos cuesta media pantalla de
                  fotografía a cambio de nada, así que ahí sólo queda la promesa
                  que no está dicha en ninguna otra parte del hero. */}
              <p className="lead-inverse" style={{ maxWidth: '40ch', margin: 0 }}>
                {angosto
                  ? 'El plano de montaje en sus manos antes de firmar.'
                  : 'Treinta y cinco años montando carpas estructurales, con el plano de montaje en sus manos antes de firmar.'}
              </p>
            </Reveal>
            <Reveal delay={210}>
              <div className="row" style={{ gap: 'var(--space-4) var(--space-6)' }}>
                <Button size="lg" withArrow onClick={() => go('contacto')}>Obtener mi cotización sin costo</Button>
                <Button variant="ghost" onClick={() => go('casos')} style={{ color: '#fff' }}>Ver casos reales</Button>
              </div>
            </Reveal>
          </div>

          {/* The structure itself, rotating slowly — the assembly drawing, solid.
              Desktop only: on a phone this is the fold, and the CTA owns it. */}
          <Reveal delay={280} className="hero__model">
            <Model
              width={20} depth={10} height={380} tone="dark" bare
              hint="Arrastre para girar. Es la estructura real de 10 × 20 m, con su área de seguridad."
            />
          </Reveal>
        </div>
      </div>
    </div>
  );
}

/* The client names used to sit inside the hero, competing with the photograph.
   On their own strip they read as what they are — the proof line — and the hero
   gets its image back. */
function Proof() {
  return (
    <div className="proof">
      <div className="container">
        <Reveal>
          <span className="eyebrow">Hemos montado para</span>
        </Reveal>
      </div>
      <Reveal delay={80} style={{ marginTop: 'var(--space-6)' }}>
        <ClientesCarrusel />
      </Reveal>
    </div>
  );
}

/* Not four identical cards. An annotated site record: the condition we actually
   find, what it costs when nobody checked, and the line item that resolves it. */
function Hallazgo({ h, i, detalle }) {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'grid',
        gridTemplateColumns: '28px 1fr',
        gap: 'var(--space-2) var(--space-4)',
        padding: 'var(--space-6) 0',
        borderTop: '1px solid var(--border-default)',
      }}
    >
      <span style={{
        font: 'var(--type-eyebrow)',
        color: hover ? 'var(--jv-coral-ink)' : 'var(--text-muted)',
        fontVariantNumeric: 'tabular-nums',
        transition: 'color var(--dur-hover) var(--ease-standard)',
      }}>
        {String(i + 1).padStart(2, '0')}
      </span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
          <h3 style={{ font: 'var(--type-h4)', fontSize: '1.0625rem', margin: 0, color: 'var(--text-strong)' }}>{h.cond}</h3>
          {/* La lista de comunas es la prueba de que la condición es real, pero
              en un teléfono es una línea más entre cuatro bloques. Va con el
              resto del detalle, más abajo. */}
          {detalle && <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', color: 'var(--text-muted)' }}>{h.donde}</span>}
        </div>

        {/* Lo que queda visible en móvil es el par que decide: la condición y su
            solución. El párrafo de qué pasa si nadie la vio —el argumento— entra
            a un toque, para quien esté evaluando en serio. */}
        <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
          <span className="eyebrow" style={{ flex: 'none', paddingTop: 2 }}>Se resuelve</span>
          <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', color: 'var(--text-strong)', fontWeight: 500 }}>{h.resuelve}</span>
        </div>

        {detalle && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-small)', color: 'var(--text-body)', margin: 0 }}>{h.costo}</p>
            <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', color: 'var(--text-muted)' }}>{h.donde}</span>
          </div>
        )}
      </div>
    </div>
  );
}

function Problem() {
  /* En escritorio los cuatro hallazgos van completos y no hay control alguno.
     En un teléfono se muestran la condición y su solución —el par que decide— y
     el argumento entero entra con un toque. */
  const angosto = !useMedia('(min-width: 900px)');
  const [verDetalle, setVerDetalle] = React.useState(false);
  const detalle = !angosto || verDetalle;
  return (
    <Section tone="sunken">
      <div className="cols cols--sidebar">
        <Reveal>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
            <SectionHeading index={1} eyebrow="Lo que encontramos en terreno" title="Nada de esto se arregla el día del montaje" />
            <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-small)', color: 'var(--text-muted)', margin: 0, maxWidth: '38ch' }}>
              {angosto
                ? 'Cada una cambia el anclaje, el piso o el papeleo.'
                : 'Cuatro condiciones que aparecen una y otra vez en terreno. Las anotamos en la visita técnica porque cada una cambia el anclaje, el piso o el papeleo.'}
            </p>
            <div className="well well--photo">
              <Photo name="armada-2" alt="Carpa anclada sobre pavimento, Capitanía de la Armada, Algarrobo"
                ratio="photo" sizes="(min-width: 900px) 34vw, 100vw" style={{ objectPosition: 'center 60%', filter: 'saturate(.85)' }} />
            </div>
            <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', color: 'var(--text-muted)' }}>
              Anclaje sobre pavimento. Capitanía de la Armada, Algarrobo, 2023.
            </span>
          </div>
        </Reveal>
        <div>
          {HALLAZGOS.map((h, i) => (
            <Reveal key={h.cond} delay={i * 70}><Hallazgo h={h} i={i} detalle={detalle} /></Reveal>
          ))}
          {/* Un control para los cuatro, no uno por hallazgo. Está medido: cuatro
              botones ocupaban 192 px, casi exactamente lo que ahorraba el texto
              que escondían — el remedio costaba lo mismo que la enfermedad. Y
              cuatro acordeones seguidos se leen como trabajo, que es justo la
              impresión que hay que evitar acá. */}
          {angosto && !verDetalle && (
            <button type="button" className="detalle__control" onClick={() => setVerDetalle(true)}>
              <span>Ver qué pasa si nadie lo vio</span>
              <span className="detalle__signo"><Icon name="plus" size={17} color="currentColor" /></span>
            </button>
          )}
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

function HowItWorks() {
  return (
    <Section>
      <div className="cols cols--2">
        <div>
          <Reveal><SectionHeading index={2} eyebrow="Cómo funciona" title="Cuatro pasos, y el tercero ya es el montaje" /></Reveal>
          <ListaNumerada
            items={PASOS}
            style={{ marginTop: 'var(--space-8)' }}
            resumen="Ver qué pasa en cada paso"
          />
        </div>
        <Reveal delay={120}>
          <Model
            width={20} depth={10} height={420}
            label="Plano de montaje"
            hint="Arrastre para girar. Las cotas y el perímetro punteado son los del plano que recibe con la propuesta."
          />
        </Reveal>
      </div>
    </Section>
  );
}

function Catalogue() {
  const { go } = useRouter();
  return (
    <Section tone="sunken">
      <Reveal>
        <SectionHeading
          index={3} eyebrow="Catálogo" title="Medidas, capacidad y rango de inversión"
          lead="Publicamos las cifras para que no tenga que pedir una cotización sólo para saber si le calzamos en el presupuesto."
          leadCorto="Las cifras, antes de cotizar."
        />
      </Reveal>
      <Reveal delay={90} style={{ marginTop: 'var(--space-12)' }}>
        <Catalogo compact />
      </Reveal>
      <Reveal delay={140} style={{ marginTop: 'var(--space-12)' }}>
        <div className="row" style={{ justifyContent: 'center' }}>
          <Button size="lg" withArrow onClick={() => go('contacto')}>Obtener mi cotización sin costo</Button>
          <Button variant="secondary" onClick={() => go('servicios')}>Ver todos los servicios</Button>
        </div>
      </Reveal>
    </Section>
  );
}

function CasesTeaser() {
  const { go } = useRouter();
  const eight = CASES.slice(0, 8);
  return (
    <Section>
      <Reveal>
        <div className="row" style={{ alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <SectionHeading index={4} eyebrow="Casos reales" title="La misma empresa que monta para un puerto monta el matrimonio" />
          <Button variant="ghost" onClick={() => go('casos')}>Ver los {CASES.length} casos</Button>
        </div>
      </Reveal>
      <RevealGroup step={60} className="cards cards--4" style={{ marginTop: 'var(--space-12)' }}>
        {eight.map((c) => (
          <CaseCard
            key={c.photo}
            image={`/assets/photos/${c.photo}-800.webp`}
            alt={`${c.eventType}, ${c.comuna}`}
            ratio="var(--ratio-portrait)"
            segment={c.segment} eventType={c.eventType} comuna={c.comuna}
            tentSize={c.tentSize} year={c.year}
          />
        ))}
      </RevealGroup>
    </Section>
  );
}

function FaqTeaser() {
  const { go } = useRouter();
  return (
    <Section tone="sunken">
      <div className="cols cols--faq">
        <Reveal>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
            <SectionHeading index={6} eyebrow="Preguntas" title="Preguntas frecuentes" />
            <div><Button variant="secondary" onClick={() => go('contacto')}>Ver todas las preguntas</Button></div>
          </div>
        </Reveal>
        <div>
          {FAQS.slice(0, 4).map(([q, a], i) => (
            <Reveal key={q} delay={i * 50}><FaqItem question={q} defaultOpen={i === 0}>{a}</FaqItem></Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Closing() {
  const { go } = useRouter();
  return (
    <Section tone="dark">
      <div className="cols cols--split" style={{ alignItems: 'center' }}>
        <Reveal>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
            <h2 style={{ font: 'var(--type-h2)', letterSpacing: 'var(--ls-display)', color: 'var(--text-inverse)', margin: 0, maxWidth: '24ch' }}>
              Cuéntenos la fecha y el lugar. El resto lo resolvemos nosotros.
            </h2>
            <p style={{ font: 'var(--type-body)', color: 'rgba(255,255,255,.75)', margin: 0, maxWidth: '46ch' }}>
              Tres preguntas y una visita técnica sin costo. Le respondemos el mismo día con una propuesta y un plano.
            </p>
            <div><Button size="lg" withArrow onClick={() => go('contacto')}>Obtener mi cotización sin costo</Button></div>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div style={{ display: 'grid', gap: 'var(--space-4)', gridTemplateColumns: '1fr 1fr' }}>
            {[['Respuesta', 'Mismo día'], ['Visita técnica', 'Sin costo'], ['Años de experiencia', '35+']].map(([k, v], i) => (
              <div key={k} style={{
                gridColumn: i === 2 ? '1 / -1' : 'auto',
                display: 'flex', flexDirection: 'column', gap: 6,
                padding: 'var(--pad-card)', borderRadius: 'var(--radius-card)',
                boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.18)',
              }}>
                <span className="eyebrow" style={{ color: 'rgba(255,255,255,.6)' }}>{k}</span>
                <span style={{ font: 'var(--type-h4)', fontSize: '1.25rem', color: '#fff', fontVariantNumeric: 'tabular-nums' }}>{v}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

export function Home() {
  return (
    <>
      <Hero />
      <Proof />
      <PhotoBand height={260} photos={['dpworld-2', 'armada-1', 'municipalidad-1', 'huertos-1', 'leyda-2', 'cft-1', 'pista-1']} />
      <Problem />
      <HowItWorks />
      <Catalogue />
      <CasesTeaser />
      <PhotoBand
        height={300}
        photos={['tunquen-2', 'cementos-1', 'bordecostero-1', 'fundoleyda-2', 'cata-1', 'santamaria-1']}
      />
      <Section tone="sunken"><Vitrina /></Section>
      <FaqTeaser />
      <Closing />
    </>
  );
}
