import React from 'react';

/** Attributed testimonial. Name, role, organisation and a number, or it does not run. */
export function Testimonial({ quote, name, role, organisation, metric, tone = 'light', style }) {
  const dark = tone === 'dark';
  return (
    <figure style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', paddingTop: 'var(--space-6)', borderTop: `1px solid ${dark ? 'rgba(255,255,255,.22)' : 'var(--border-hairline)'}`, ...style }}>
      <blockquote style={{ margin: 0, font: 'var(--type-h3)', fontSize: 'clamp(1.125rem,calc(16px + .5vw),1.375rem)', lineHeight: 1.4, color: dark ? 'var(--text-inverse)' : 'var(--text-strong)' }}>
        {quote}
      </blockquote>
      <figcaption style={{ display: 'flex', flexDirection: 'column', gap: '2px', font: 'var(--type-body)', fontSize: 'var(--text-size-micro)' }}>
        <span style={{ fontWeight: 600, color: dark ? 'var(--text-inverse)' : 'var(--text-strong)' }}>{name}</span>
        <span style={{ color: dark ? 'rgba(255,255,255,.65)' : 'var(--text-muted)' }}>{[role, organisation].filter(Boolean).join(' · ')}</span>
        {metric && <span style={{ marginTop: 'var(--space-2)', font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: dark ? 'rgba(255,255,255,.65)' : 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}>{metric}</span>}
      </figcaption>
    </figure>
  );
}
