import React from 'react';

const labelStyle = {
  display: 'block', font: 'var(--type-eyebrow)', textTransform: 'uppercase',
  letterSpacing: 'var(--ls-eyebrow)', color: 'var(--text-muted)', marginBottom: 'var(--space-2)',
};

function boxStyle(state, disabled) {
  const map = {
    rest: { boxShadow: 'var(--shadow-inset-field)', background: 'var(--surface-card)' },
    focus: { boxShadow: 'var(--shadow-inset-field-focus)', background: 'var(--surface-card)' },
    filled: { boxShadow: 'inset 0 0 0 1px var(--jv-grafito-500)', background: 'var(--surface-card)' },
    error: { boxShadow: 'var(--shadow-inset-field-error)', background: 'var(--jv-coral-wash)' },
    success: { boxShadow: 'inset 0 0 0 1px var(--jv-success)', background: 'var(--surface-card)' },
    disabled: { boxShadow: 'inset 0 0 0 1px var(--jv-grafito-200)', background: 'var(--jv-grafito-100)' },
  };
  return {
    width: '100%', minHeight: 'var(--touch-min)', padding: '12px 14px',
    font: 'var(--type-body)', color: disabled ? 'var(--text-muted)' : 'var(--text-strong)',
    border: 'none', borderRadius: 'var(--radius-input)', outline: 'none',
    transition: 'box-shadow var(--dur-hover) var(--ease-standard),background-color var(--dur-hover) var(--ease-standard)',
    ...(map[state] || map.rest),
  };
}

function Message({ state, error, success, help }) {
  const active = state === 'error' ? error : state === 'success' ? success : help;
  const color = state === 'error' ? 'var(--jv-danger)' : state === 'success' ? 'var(--jv-success)' : 'var(--text-muted)';
  /* The slot is reserved from the start so appearing messages never push layout (CLS). */
  return (
    <div style={{ minHeight: '20px', marginTop: 'var(--space-2)', display: 'flex', gap: '6px', alignItems: 'flex-start', font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', lineHeight: 1.4, color }}>
      {state === 'error' && <Glyph kind="error" />}
      {state === 'success' && <Glyph kind="success" />}
      <span>{active || ''}</span>
    </div>
  );
}

function Glyph({ kind }) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" aria-hidden="true" style={{ flex: 'none', marginTop: '2px' }}>
      {kind === 'error'
        ? <><path d="M12 3.5 22 20.5H2L12 3.5Z" /><path d="M12 9.5v4.5" /><path d="M12 17h.01" /></>
        : <><path d="M20.5 5.5 9 17 3.5 11.5" /></>}
    </svg>
  );
}

/**
 * Label always above the field, help text below, error slot reserved.
 * Validate on blur — never while the user is typing.
 */
export function Field({
  label, name, type = 'text', value, placeholder, help, error, success,
  state = 'rest', required = false, disabled = false, privacyNote, onChange, onBlur, children, style,
}) {
  const resolved = disabled ? 'disabled' : error ? 'error' : success ? 'success' : state;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', ...style }}>
      {label && (
        <label htmlFor={name} style={labelStyle}>
          {label}{!required && <span style={{ textTransform: 'none', letterSpacing: 0, color: 'var(--jv-grafito-300)' }}> · opcional</span>}
        </label>
      )}
      {children || (
        <input
          id={name} name={name} type={type} value={value} placeholder={placeholder}
          disabled={disabled} required={required} autoComplete="on"
          readOnly={value !== undefined && !onChange}
          aria-invalid={resolved === 'error' || undefined}
          onChange={onChange} onBlur={onBlur}
          style={boxStyle(resolved, disabled)}
        />
      )}
      <Message state={resolved} error={error} success={success} help={help} />
      {privacyNote && (
        <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', color: 'var(--text-muted)', margin: 0, borderLeft: '1px solid var(--border-hairline)', paddingLeft: 'var(--space-3)' }}>{privacyNote}</p>
      )}
    </div>
  );
}
