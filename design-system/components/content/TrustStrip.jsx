import React from 'react';

/**
 * Institutional client names as TEXT, not logotypes. Reproducing a third party's
 * logo needs their written permission; the names carry the same authority.
 */
export function TrustStrip({ label = 'Hemos montado para', names = [], tone = 'light', style }) {
  const dark = tone === 'dark';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', ...style }}>
      <span style={{ font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: dark ? 'rgba(255,255,255,.6)' : 'var(--text-muted)' }}>{label}</span>
      <ul style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3) var(--space-6)', listStyle: 'none', margin: 0, padding: 0 }}>
        {names.map((n) => (
          <li key={n} style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-small)', fontWeight: 500, color: dark ? 'rgba(255,255,255,.82)' : 'rgba(55,58,54,.7)' }}>{n}</li>
        ))}
      </ul>
    </div>
  );
}
