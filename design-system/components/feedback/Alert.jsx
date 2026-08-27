import React from 'react';

const tone = {
  error: { fg: 'var(--jv-danger)', bg: 'var(--jv-danger-wash)', border: 'var(--jv-danger)' },
  warning: { fg: 'var(--jv-warning)', bg: 'var(--jv-warning-wash)', border: 'var(--jv-warning)' },
  success: { fg: 'var(--jv-success)', bg: 'var(--jv-success-wash)', border: 'var(--jv-success)' },
  info: { fg: 'var(--text-strong)', bg: 'var(--jv-grafito-100)', border: 'var(--jv-grafito-300)' },
};

const paths = {
  error: <><path d="M12 3.5 22 20.5H2L12 3.5Z" /><path d="M12 9.5v4.5" /><path d="M12 17h.01" /></>,
  warning: <><path d="M12 3.5 22 20.5H2L12 3.5Z" /><path d="M12 9.5v4.5" /><path d="M12 17h.01" /></>,
  success: <path d="M20.5 5.5 9 17 3.5 11.5" />,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v6" /><path d="M12 7.5h.01" /></>,
};

/** Form-level message: server failure, success confirmation, date unavailable. */
export function Alert({ variant = 'info', title, children, action, style }) {
  const t = tone[variant] || tone.info;
  return (
    <div role={variant === 'error' ? 'alert' : 'status'} style={{
      display: 'flex', gap: 'var(--space-3)', padding: 'var(--space-4)',
      background: t.bg, borderLeft: 'none', boxShadow: `inset 0 0 0 1px ${t.border}`,
      borderRadius: 'var(--radius-input)', ...style,
    }}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={t.fg} strokeWidth="1.5" strokeLinecap="square" aria-hidden="true" style={{ flex: 'none', marginTop: '2px' }}>
        {paths[variant]}
      </svg>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', minWidth: 0 }}>
        {title && <strong style={{ font: 'var(--type-h4)', fontSize: '1rem', color: t.fg }}>{title}</strong>}
        {children && <div style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-small)', color: 'var(--text-body)' }}>{children}</div>}
        {action}
      </div>
    </div>
  );
}
