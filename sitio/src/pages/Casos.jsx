import React from 'react';
import { Button } from '../components/actions/Button.jsx';
import { SectionHeading } from '../components/layout/SectionHeading.jsx';
import { CaseCard } from '../components/content/CaseCard.jsx';
import { Respaldo } from '../components/content/Respaldo.jsx';
import { ClientesCarrusel } from '../components/content/ClientesCarrusel.jsx';
import { Section, PageHero, PhotoBand } from '../chrome/Chrome.jsx';
import { Reveal, RevealGroup, DrawRule } from '../lib/motion.jsx';
import { Photo } from '../lib/Photo.jsx';
import { useLightbox } from '../lib/lightbox.jsx';
import { useRouter } from '../router.jsx';
import { CASES, SEGMENTS } from '../data/site.js';

/* The crossover argument, made with real installations. Every entry is a folder
   from the 2023 archive, so the client names, comunas and photos are all real. */

export function Casos() {
  const { go } = useRouter();
  const { open } = useLightbox();
  const [filter, setFilter] = React.useState('Todos');

  const shown = React.useMemo(
    () => CASES.filter((c) => filter === 'Todos' || c.segment === filter),
    [filter]
  );
  const countOf = (s) => (s === 'Todos' ? CASES.length : CASES.filter((c) => c.segment === s).length);

  /* The lightbox gets the filtered set, so arrowing through a segment stays
     inside the segment the visitor picked. */
  const items = React.useMemo(
    () => shown.map((c) => ({
      src: `/assets/photos/${c.photo}-1600.webp`,
      alt: `${c.eventType}, ${c.comuna}`,
      caption: c.eventType,
      meta: [c.comuna, c.tentSize, c.year].filter(Boolean).join(' · '),
    })),
    [shown]
  );

  return (
    <>
      <PageHero
        hero="casos" eyebrow="Casos reales"
        title="La misma empresa que monta para un puerto monta el matrimonio"
        lead={`Sin fotos de catálogo. Las ${CASES.length} imágenes de esta página se tomaron en terreno, en la comuna que dice cada una.`}
        leadCorto="Todas tomadas en terreno, en la comuna que dice cada una."
      />

      <PhotoBand
        height={300}
        photos={['dpworld-2', 'armada-1', 'huertos-1', 'cementos-2', 'leyda-2', 'pista-1']}
        caption="Terminal portuario, capitanía, viña, faena, matrimonio y pista de baile. Región de Valparaíso, 2023."
      />

      {/* Misma franja de prueba que en el home, con el mismo componente: la
          repetición es lo que hace que los clientes se lean como sistema y no
          como un adorno de la portada. */}
      <div className="proof">
        <div className="container">
          <Reveal><span className="eyebrow">Hemos montado para</span></Reveal>
        </div>
        <Reveal delay={80} style={{ marginTop: 'var(--space-6)' }}>
          <ClientesCarrusel />
        </Reveal>
      </div>

      <Section>
        <div style={{ marginBottom: 'var(--space-8)' }}><DrawRule /></div>

        <Reveal>
          <div role="group" aria-label="Filtrar por segmento" style={{ display: 'flex', gap: 'var(--touch-gap)', flexWrap: 'wrap', marginBottom: 'var(--space-8)' }}>
            {SEGMENTS.map((s) => (
              <button key={s} className="chip" aria-pressed={s === filter} onClick={() => setFilter(s)}>
                {s}
                <span style={{ fontSize: 'var(--text-size-nano)', opacity: .6, fontVariantNumeric: 'tabular-nums' }}>{countOf(s)}</span>
              </button>
            ))}
          </div>
        </Reveal>

        {/* Keyed by filter so the reveal stagger replays when the list changes
            instead of the new cards appearing already-visible. */}
        <RevealGroup key={filter} step={50} className="cards cards--4">
          {shown.map((c, i) => (
            <CaseCard
              key={c.photo}
              image={`/assets/photos/${c.photo}-800.webp`}
              alt={`${c.eventType}, ${c.comuna}`}
              ratio="var(--ratio-portrait)"
              onClick={() => open(items, i)}
              segment={c.segment} eventType={c.eventType} comuna={c.comuna}
              tentSize={c.tentSize} year={c.year}
            />
          ))}
        </RevealGroup>
      </Section>

      <Section tone="dark">
        <Reveal>
          <SectionHeading
            index={2} eyebrow="Respaldo" tone="dark"
            title="Lo que sí se puede comprobar"
            lead="No publicamos testimonios inventados. Publicamos los datos que usted puede verificar llamando."
          />
        </Reveal>
        <Reveal delay={90} style={{ marginTop: 'var(--space-12)' }}>
          <Respaldo tone="dark" />
        </Reveal>
      </Section>

      {/* Era una banda de 316 px de blanco con un titular y un botón. El cierre
          de una página que acaba de mostrar treinta montajes reales no puede ser
          la única parte sin una sola fotografía. */}
      <Section tone="sunken">
        <Reveal>
          <div className="cierre">
            <div className="cierre__foto">
              <Photo
                name="huertos-1" alt="Carpa montada en Huertos de Chile, Leyda"
                ratio="photo" sizes="(min-width: 860px) 42vw, 100vw"
                style={{ filter: 'saturate(.88)' }}
              />
            </div>
            <div className="cierre__texto">
              <h2 style={{ font: 'var(--type-h2)', letterSpacing: 'var(--ls-display)', margin: 0, maxWidth: '18ch' }}>
                ¿Su evento se parece a alguno de estos?
              </h2>
              <p style={{ font: 'var(--type-body)', color: 'var(--text-muted)', margin: 0, maxWidth: 'var(--measure-tight)' }}>
                Dígame cuál y le mando el plano y el valor de ese montaje.
              </p>
              <div>
                <Button size="lg" withArrow onClick={() => go('contacto')}>Obtener mi cotización sin costo</Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

    </>
  );
}
