import React from 'react';

/** Objection, written as the question the client actually asks. */
export function FaqItem({ question, children, defaultOpen = false, style }) {
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <div style={{ borderBottom: '1px solid var(--border-hairline)', ...style }}>
      <button
        onClick={() => setOpen((o) => !o)} aria-expanded={open}
        style={{
          width: '100%', minHeight: 'var(--touch-min)', display: 'flex', gap: 'var(--space-4)',
          alignItems: 'center', justifyContent: 'space-between', padding: 'var(--space-4) 0',
          background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left',
          font: 'var(--type-h4)', fontSize: '1.0625rem', color: 'var(--text-strong)',
        }}
      >
        <span>{question}</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" aria-hidden="true"
          style={{ flex: 'none', transform: open ? 'rotate(45deg)' : 'none', transition: 'transform var(--dur-base) var(--ease-standard)', color: 'var(--text-muted)' }}>
          <path d="M12 5v14" /><path d="M5 12h14" />
        </svg>
      </button>
      {open && (
        <div style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-small)', color: 'var(--text-body)', padding: '0 0 var(--space-6)', maxWidth: '62ch' }}>{children}</div>
      )}
    </div>
  );
}
