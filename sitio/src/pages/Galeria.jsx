import React from 'react';
import { Button } from '../components/actions/Button.jsx';
import { SectionHeading } from '../components/layout/SectionHeading.jsx';
import { Section, PageHero } from '../chrome/Chrome.jsx';
import { Reveal } from '../lib/motion.jsx';
import { useLightbox } from '../lib/lightbox.jsx';
import { useRouter } from '../router.jsx';
import gallery from '../data/gallery.json';

/* The archive, spent rather than sampled.

   466 photographs out of the company's 2,243, organised by the client folder they
   came from, so every frame carries a real name and comuna. This is the strongest
   asset the business has and the cheapest argument to make: a competitor can copy
   the copy, not eight years of montajes.

   Everything is lazy and thumbnail-first — a visitor downloads the ones they
   actually look at, and the 1200px rendition only loads on click. */

const THUMB = gallery.thumb;
const FULL = gallery.full;
const src = (id, size) => `/assets/gallery/${id}-${size}.webp`;

/* Clients first, ordered by how much work is on file; the unattributed selection
   last, because it cannot carry a name. */
const GROUPS = (() => {
  const byClient = new Map();
  for (const p of gallery.photos) {
    const key = p.client || 'Selección';
    if (!byClient.has(key)) byClient.set(key, []);
    byClient.get(key).push(p);
  }
  const list = [...byClient.entries()].map(([client, photos]) => ({
    client,
    photos,
    comuna: photos[0].comuna,
    segment: photos[0].segment,
    year: photos[0].year,
  }));
  list.sort((a, b) => {
    if (a.client === 'Selección') return 1;
    if (b.client === 'Selección') return -1;
    return b.photos.length - a.photos.length;
  });
  return list;
})();

const SEGMENTS = ['Todos', ...new Set(GROUPS.map((g) => g.segment))];

function Tile({ photo, items, index }) {
  const { open } = useLightbox();
  const [hover, setHover] = React.useState(false);
  return (
    <button
      type="button"
      onClick={() => open(items, index)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      aria-label={`Ampliar: ${photo.client || 'fotografía'}${photo.comuna ? `, ${photo.comuna}` : ''}`}
      className="tile"
      style={{ aspectRatio: photo.portrait ? '3 / 4' : '4 / 3' }}
    >
      <img
        src={src(photo.id, THUMB)}
        alt=""
        loading="lazy"
        decoding="async"
        width={photo.portrait ? 300 : 400}
        height={photo.portrait ? 400 : 300}
        style={{
          width: '100%', height: '100%', objectFit: 'cover',
          filter: hover ? 'none' : 'saturate(.86)',
          transform: hover ? 'scale(1.04)' : 'none',
          transition: 'filter var(--dur-base) var(--ease-standard), transform 520ms var(--ease-out)',
        }}
      />
    </button>
  );
}

function Group({ group }) {
  const [expanded, setExpanded] = React.useState(false);
  const PREVIEW = 8;
  const shown = expanded ? group.photos : group.photos.slice(0, PREVIEW);
  const rest = group.photos.length - shown.length;

  /* The lightbox always receives the client's whole set, not just what is on
     screen, so arrowing through a job does not stop at the fold. */
  const items = React.useMemo(
    () => group.photos.map((p) => ({
      src: src(p.id, FULL),
      alt: `${p.client || 'Carpas Jaivanni'}${p.comuna ? `, ${p.comuna}` : ''}`,
      caption: p.client || 'Carpas Jaivanni',
      meta: [p.comuna, p.year, `${group.photos.length} fotos`].filter(Boolean).join(' · '),
    })),
    [group]
  );

  return (
    <section className="grupo">
      <header className="grupo__head">
        <div>
          <h3 className="grupo__name">{group.client}</h3>
          <span className="grupo__meta">
            {[group.comuna, group.year, `${group.photos.length} fotografías`].filter(Boolean).join(' · ')}
          </span>
        </div>
        <span className="chip" aria-hidden="true" style={{ cursor: 'default' }}>{group.segment}</span>
      </header>

      <div className="mosaico">
        {shown.map((p, i) => <Tile key={p.id} photo={p} items={items} index={i} />)}
      </div>

      {rest > 0 && (
        <Button variant="ghost" onClick={() => setExpanded(true)}>
          Ver las {rest} restantes
        </Button>
      )}
    </section>
  );
}

export function Galeria() {
  const { go } = useRouter();
  const [filter, setFilter] = React.useState('Todos');
  const groups = filter === 'Todos' ? GROUPS : GROUPS.filter((g) => g.segment === filter);
  const countOf = (s) =>
    (s === 'Todos' ? gallery.photos : gallery.photos.filter((p) => p.segment === s)).length;

  return (
    <>
      <PageHero
        hero="galeria" eyebrow="Archivo"
        title={`${gallery.count} fotografías de montajes reales`}
        lead="Ninguna es de catálogo. Cada una se tomó en terreno, en el evento que dice, para el cliente que dice. Haga clic en cualquiera para verla completa."
        leadCorto="Ninguna es de catálogo. Toque cualquiera para verla completa."
      />

      <Section>
        <Reveal>
          <div role="group" aria-label="Filtrar por segmento" style={{ display: 'flex', gap: 'var(--touch-gap)', flexWrap: 'wrap', marginBottom: 'var(--space-12)' }}>
            {SEGMENTS.map((s) => (
              <button key={s} className="chip" aria-pressed={s === filter} onClick={() => setFilter(s)}>
                {s}
                <span style={{ fontSize: 'var(--text-size-nano)', opacity: .6, fontVariantNumeric: 'tabular-nums' }}>{countOf(s)}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grupos">
          {groups.map((g) => <Group key={g.client} group={g} />)}
        </div>
      </Section>

      <Section tone="dark">
        <Reveal>
          <div className="row" style={{ justifyContent: 'space-between', gap: 'var(--space-8)' }}>
            <div style={{ maxWidth: '44ch' }}>
              <h2 style={{ font: 'var(--type-h2)', letterSpacing: 'var(--ls-display)', color: 'var(--text-inverse)', margin: 0 }}>
                ¿Vio algo parecido a lo suyo?
              </h2>
              <p style={{ font: 'var(--type-body)', color: 'rgba(255,255,255,.75)', marginTop: 'var(--space-3)' }}>
                Dígame cuál y le mando el plano y el valor de ese montaje.
              </p>
            </div>
            <Button size="lg" withArrow onClick={() => go('contacto')}>Obtener mi cotización sin costo</Button>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
