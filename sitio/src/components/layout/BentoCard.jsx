import React from 'react';

const spans = { 1: 6, 2: 3, 3: 3 };

/**
 * Bento tile. Large tiles draw 2.6× the fixation time regardless of position,
 * so tile scale is the attention control — use tier 1 for the one thing that matters.
 */
export function BentoCard({ tier = 2, eyebrow, title, children, media, tone = 'light', footer, style, ...rest }) {
  const dark = tone === 'dark';
  const coral = tone === 'coral';
  return (
    <article
      style={{
        gridColumn: `span ${spans[tier] || 3}`,
        gridRow: tier === 1 ? 'span 2' : undefined,
        display: 'flex', flexDirection: 'column', gap: 'var(--space-3)',
        padding: tier === 1 ? 'var(--pad-card-lg)' : 'var(--pad-card)',
        borderRadius: 'var(--radius-card)', overflow: 'hidden',
        background: dark ? 'var(--surface-inverse)' : coral ? 'var(--jv-coral)' : 'var(--surface-card)',
        color: dark || coral ? 'var(--text-inverse)' : 'var(--text-body)',
        boxShadow: dark || coral ? 'none' : 'inset 0 0 0 1px var(--border-hairline)',
        ...style,
      }}
      {...rest}
    >
      {media && (
        <div style={{ aspectRatio: tier === 1 ? 'var(--ratio-wide)' : 'var(--ratio-photo)', overflow: 'hidden', borderRadius: '12px', background: 'var(--jv-grafito-200)', margin: tier === 1 ? '0 0 var(--space-2)' : 0 }}>
          {media}
        </div>
      )}
      {eyebrow && (
        <span style={{ font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: dark || coral ? 'rgba(255,255,255,.7)' : 'var(--text-muted)' }}>{eyebrow}</span>
      )}
      {title && (
        <h3 style={{ font: tier === 1 ? 'var(--type-h3)' : 'var(--type-h4)', color: 'inherit', margin: 0 }}>{title}</h3>
      )}
      {children && <div style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-small)', color: 'inherit', opacity: dark || coral ? 0.88 : 1 }}>{children}</div>}
      {footer && <div style={{ marginTop: 'auto', paddingTop: 'var(--space-3)' }}>{footer}</div>}
    </article>
  );
}

/** The 12-column bento container. */
export function BentoGrid({ children, style, ...rest }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12,minmax(0,1fr))', gap: 'var(--grid-gap)', ...style }} {...rest}>
      {children}
    </div>
  );
}
