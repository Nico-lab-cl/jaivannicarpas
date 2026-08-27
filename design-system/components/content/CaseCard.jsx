import React from 'react';

/** One real job: photo, comuna, event type, headcount, tent size. Data, not adjectives. */
export function CaseCard({ image, alt = '', segment, comuna, eventType, people, tentSize, year, ratio = 'var(--ratio-photo)', onClick, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const facts = [comuna, people && `${people} personas`, tentSize, year].filter(Boolean);
  return (
    <article
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onClick={onClick}
      style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', cursor: onClick ? 'zoom-in' : undefined, ...style }}
      {...rest}
    >
      <div style={{ position: 'relative', aspectRatio: ratio, overflow: 'hidden', borderRadius: 'var(--radius-input)', background: 'var(--jv-grafito-200)' }}>
        {image && <img src={image} alt={alt} width="800" height="600" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: hover ? 'none' : 'saturate(.9)', transform: hover ? 'scale(1.03)' : 'none', transition: 'filter var(--dur-base) var(--ease-standard), transform 520ms var(--ease-out)' }} />}
        {segment && (
          <span style={{ position: 'absolute', top: '12px', left: '12px', font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: 'var(--text-inverse)', background: 'var(--overlay-photo-strong)', padding: '6px 10px', borderRadius: 'var(--radius-input)' }}>{segment}</span>
        )}
      </div>
      {eventType && <h4 style={{ font: 'var(--type-h4)', fontSize: '1.0625rem', margin: 0, color: 'var(--text-strong)' }}>{eventType}</h4>}
      <dl style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 10px', margin: 0, font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', color: 'var(--text-muted)' }}>
        {facts.map((f, i) => (
          <React.Fragment key={i}>
            {i > 0 && <span aria-hidden="true" style={{ color: 'var(--jv-grafito-300)' }}>·</span>}
            <dd style={{ margin: 0, fontVariantNumeric: 'tabular-nums' }}>{f}</dd>
          </React.Fragment>
        ))}
      </dl>
    </article>
  );
}
