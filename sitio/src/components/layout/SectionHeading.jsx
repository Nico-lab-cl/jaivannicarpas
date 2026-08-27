import React from 'react';
import { useMedia } from '../../lib/motion.jsx';

/** Section opener: numbered eyebrow, serif heading, optional lead.
 *
 * `leadCorto` es la misma bajada escrita para un teléfono. No es un truncado ni
 * un `display: none`: es una frase distinta, más corta, que dice lo mismo. Una
 * bajada existe para orientar antes de leer la sección, así que borrarla en
 * móvil deja al título solo; recortarla a mitad de oración se ve roto. Escribir
 * la versión breve es el único camino que conserva la función.
 *
 * Donde la bajada ya es corta no se pasa nada y se usa la misma en todas partes. */
export function SectionHeading({ index, eyebrow, title, lead, leadCorto, align = 'left', tone = 'light', style }) {
  const dark = tone === 'dark';
  const angosto = !useMedia('(min-width: 900px)');
  const bajada = angosto && leadCorto ? leadCorto : lead;
  return (
    <header style={{
      display: 'flex', flexDirection: 'column', gap: 'var(--space-4)',
      maxWidth: align === 'center' ? 'var(--container-text)' : 'var(--measure)',
      margin: align === 'center' ? '0 auto' : 0,
      textAlign: align, ...style,
    }}>
      {(index || eyebrow) && (
        <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'baseline', justifyContent: align === 'center' ? 'center' : 'flex-start' }}>
          {index && <span style={{ font: 'var(--type-eyebrow)', color: 'var(--jv-coral-ink)', fontVariantNumeric: 'tabular-nums' }}>{String(index).padStart(2, '0')}</span>}
          {eyebrow && <span style={{ font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: dark ? 'rgba(255,255,255,.65)' : 'var(--text-muted)' }}>{eyebrow}</span>}
        </div>
      )}
      {/* 1px rule: the plan-drawing motif that separates every section */}
      <div style={{ height: '1px', background: dark ? 'rgba(255,255,255,.22)' : 'var(--border-hairline)' }} />
      {title && <h2 style={{ font: 'var(--type-h2)', letterSpacing: 'var(--ls-display)', color: dark ? 'var(--text-inverse)' : 'var(--text-strong)', margin: 0 }}>{title}</h2>}
      {bajada && <p style={{ font: 'var(--type-lead)', color: dark ? 'rgba(255,255,255,.78)' : 'var(--text-muted)', margin: 0 }}>{bajada}</p>}
    </header>
  );
}
