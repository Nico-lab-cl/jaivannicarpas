import React from 'react';

/** Native select in the Field's visual language. Chevron drawn as a 1.5px plan line. */
export function Select({ label, name, value, options = [], placeholder = 'Seleccione…', help, error, required, disabled, onChange, style }) {
  const state = disabled ? 'disabled' : error ? 'error' : value ? 'filled' : 'rest';
  const ring = {
    rest: 'inset 0 0 0 1px var(--jv-grafito-300)',
    filled: 'inset 0 0 0 1px var(--jv-grafito-500)',
    error: 'inset 0 0 0 2px var(--jv-danger)',
    disabled: 'inset 0 0 0 1px var(--jv-grafito-200)',
  }[state];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', ...style }}>
      {label && (
        <label htmlFor={name} style={{ display: 'block', font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: 'var(--text-muted)', marginBottom: 'var(--space-2)' }}>
          {label}{!required && <span style={{ textTransform: 'none', letterSpacing: 0, color: 'var(--jv-grafito-300)' }}> · opcional</span>}
        </label>
      )}
      <div style={{ position: 'relative' }}>
        <select
          id={name} name={name} disabled={disabled} required={required} onChange={onChange}
          {...(onChange ? { value } : { defaultValue: value })}
          aria-invalid={state === 'error' || undefined}
          style={{
            width: '100%', minHeight: 'var(--touch-min)', padding: '12px 44px 12px 14px',
            font: 'var(--type-body)', color: value ? 'var(--text-strong)' : 'var(--text-muted)',
            background: state === 'error' ? 'var(--jv-coral-wash)' : state === 'disabled' ? 'var(--jv-grafito-100)' : 'var(--surface-card)',
            border: 'none', borderRadius: 'var(--radius-input)', boxShadow: ring, outline: 'none',
            appearance: 'none', WebkitAppearance: 'none', cursor: disabled ? 'not-allowed' : 'pointer',
            transition: 'box-shadow var(--dur-hover) var(--ease-standard)',
          }}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => {
            const v = typeof o === 'string' ? o : o.value;
            const l = typeof o === 'string' ? o : o.label;
            return <option key={v} value={v}>{l}</option>;
          })}
        </select>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" aria-hidden="true"
          style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }}>
          <path d="M5 9l7 7 7-7" />
        </svg>
      </div>
      <div style={{ minHeight: '20px', marginTop: 'var(--space-2)', font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', lineHeight: 1.4, color: error ? 'var(--jv-danger)' : 'var(--text-muted)' }}>
        {error || help || ''}
      </div>
    </div>
  );
}
