import React from 'react';

const cell = { padding: '14px var(--space-4)', textAlign: 'left', font: 'var(--type-body)', fontSize: 'var(--text-size-small)', borderBottom: '1px solid var(--border-hairline)' };

/** Radical price transparency: the catalogue table. Every column is a real number. */
export function SpecTable({ columns = [], rows = [], note, style }) {
  return (
    <div style={{ ...style }}>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '640px' }}>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c} style={{ ...cell, font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: 'var(--text-muted)', borderBottom: '1px solid var(--border-strong)', whiteSpace: 'nowrap' }}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                {r.map((v, j) => (
                  <td key={j} style={{ ...cell, color: j === 0 ? 'var(--text-strong)' : 'var(--text-body)', fontWeight: j === 0 ? 600 : 400, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Without a measure this note sets one 167-character line across the
          1280px container. See --measure in app.css for why it is not 62ch. */}
      {note && <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', color: 'var(--text-muted)', marginTop: 'var(--space-4)', maxWidth: 'var(--measure)' }}>{note}</p>}
    </div>
  );
}
