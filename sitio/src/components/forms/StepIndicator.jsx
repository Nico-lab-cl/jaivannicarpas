import React from 'react';

/** Progress for the 3-step qualified form. Persistent, numeric, no animation flourish. */
export function StepIndicator({ steps = [], current = 0, style }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', ...style }}>
      <div style={{ display: 'flex', gap: 'var(--space-1)' }}>
        {steps.map((s, i) => (
          <div key={i} style={{ flex: 1, height: '3px', background: i <= current ? 'var(--jv-coral)' : 'var(--jv-grafito-200)', transition: 'background-color var(--dur-base) var(--ease-standard)' }} />
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 'var(--space-4)' }}>
        {steps.map((s, i) => (
          <span key={i} style={{
            font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)',
            color: i === current ? 'var(--text-strong)' : 'var(--text-muted)',
            fontWeight: i === current ? 600 : 500,
          }}>
            {String(i + 1).padStart(2, '0')} {s}
          </span>
        ))}
      </div>
    </div>
  );
}
