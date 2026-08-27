import React from 'react';

const base = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
  font: 'var(--type-button)', letterSpacing: 'var(--ls-button)',
  borderRadius: 'var(--radius-input)', border: '1px solid transparent',
  cursor: 'pointer', textDecoration: 'none', whiteSpace: 'nowrap',
  transition: 'var(--transition-hover)', WebkitTapHighlightColor: 'transparent',
};

const sizes = {
  lg: { minHeight: '56px', padding: '0 28px', fontSize: '1rem' },
  md: { minHeight: 'var(--touch-min)', padding: '0 22px' },
  sm: { minHeight: '40px', padding: '0 16px', fontSize: 'var(--text-size-micro)' },
};

const variants = {
  primary: {
    rest: { background: 'var(--action-primary)', color: 'var(--action-primary-text)', borderColor: 'var(--action-primary)' },
    hover: { background: 'var(--action-primary-hover)', borderColor: 'var(--action-primary-hover)' },
    active: { background: 'var(--action-primary-active)', borderColor: 'var(--action-primary-active)' },
  },
  secondary: {
    rest: { background: 'transparent', color: 'var(--text-strong)', borderColor: 'var(--border-strong)' },
    hover: { background: 'var(--jv-grafito-100)' },
    active: { background: 'var(--jv-grafito-200)' },
  },
  ghost: {
    rest: { background: 'transparent', color: 'var(--text-strong)', borderColor: 'transparent', textDecoration: 'underline', textDecorationThickness: '1px', textUnderlineOffset: '4px', padding: '0 4px' },
    hover: { color: 'var(--jv-grafito-500)', textDecorationThickness: '2px' },
    active: { color: 'var(--text-strong)' },
  },
};

/** Primary action of the brand. Coral is reserved for `primary` only. */
export function Button({
  variant = 'primary', size = 'md', children, withArrow = false,
  loading = false, disabled = false, fullWidth = false, href, style, ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const v = variants[variant] || variants.primary;
  const off = disabled || loading;
  const s = {
    ...base, ...sizes[size], ...v.rest,
    ...(hover && !off ? v.hover : null),
    ...(press && !off ? v.active : null),
    ...(fullWidth ? { width: '100%' } : null),
    ...(disabled ? { background: variant === 'primary' ? 'var(--jv-grafito-300)' : 'transparent', color: 'var(--jv-grafito-500)', borderColor: variant === 'secondary' ? 'var(--jv-grafito-300)' : 'transparent', cursor: 'not-allowed' } : null),
    ...(loading ? { cursor: 'progress', opacity: 0.92 } : null),
    ...style,
  };
  const Tag = href && !off ? 'a' : 'button';
  return (
    <Tag
      href={href} disabled={Tag === 'button' ? off : undefined} aria-busy={loading || undefined}
      style={s}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => { setHover(false); setPress(false); }}
      onMouseDown={() => setPress(true)} onMouseUp={() => setPress(false)}
      {...rest}
    >
      {loading && <Spinner />}
      <span>{loading ? 'Enviando…' : children}</span>
      {withArrow && !loading && <span aria-hidden="true" style={{ fontSize: '1.1em', lineHeight: 1, marginTop: '-1px' }}>→</span>}
    </Tag>
  );
}

function Spinner() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style={{ animation: 'jv-spin 800ms linear infinite' }}>
      <style>{'@keyframes jv-spin{to{transform:rotate(360deg)}}'}</style>
      <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth="1.5" />
      <path d="M8 1.75A6.25 6.25 0 0 1 14.25 8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}
