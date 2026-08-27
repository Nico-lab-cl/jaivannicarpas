import React from 'react';

/**
 * Always-visible low-friction route to WhatsApp. Fixed bottom-right, 56px,
 * label expands once the user has scrolled past the hero.
 */
export function WhatsAppFab({ phone = '', message = 'Hola, quiero cotizar una carpa', label = 'Cotizar por WhatsApp', expanded = false, fixed = true }) {
  const [hover, setHover] = React.useState(false);
  const open = expanded || hover;
  return (
    <a
      href={`https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`}
      aria-label={label}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        position: fixed ? 'fixed' : 'relative', right: fixed ? 'var(--fab-inset)' : undefined, bottom: fixed ? 'var(--fab-inset)' : undefined,
        zIndex: 60, display: 'inline-flex', alignItems: 'center', gap: '10px',
        height: 'var(--fab-size)', minWidth: 'var(--fab-size)',
        padding: open ? '0 20px 0 16px' : '0', justifyContent: 'center',
        borderRadius: 'var(--radius-pill)', background: 'var(--surface-inverse)', color: 'var(--text-inverse)',
        boxShadow: 'var(--shadow-float)', textDecoration: 'none',
        font: 'var(--type-button)', letterSpacing: 'var(--ls-button)',
        transition: `padding var(--dur-base) var(--ease-standard), background-color var(--dur-hover) var(--ease-standard)`,
      }}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="var(--stroke-icon)" strokeLinecap="square" aria-hidden="true">
        <path d="M20.5 11.7A8.5 8.5 0 0 1 7.9 19.2L3.5 20.5l1.3-4.4A8.5 8.5 0 1 1 20.5 11.7Z" />
        <path d="M8.8 9.2c0 3 2 5 5 5" />
      </svg>
      {open && <span style={{ whiteSpace: 'nowrap' }}>{label}</span>}
    </a>
  );
}
