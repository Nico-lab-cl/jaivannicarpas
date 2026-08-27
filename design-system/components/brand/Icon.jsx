import React from 'react';

/* Lucide is loaded from CDN by the host page:
   <script src="https://cdn.jsdelivr.net/npm/lucide@0.469.0/dist/umd/lucide.min.js"></script>
   Brand override: 1.5px stroke, square caps and joins, never filled. */
function toPascal(name) {
  return String(name).replace(/(^|[-_ ])(\w)/g, (_, __, c) => c.toUpperCase());
}
function render(node, key) {
  if (!Array.isArray(node)) return null;
  const [tag, attrs, children] = node;
  const props = { key, ...attrs };
  delete props['stroke-width']; delete props['stroke-linecap']; delete props['stroke-linejoin'];
  return React.createElement(tag, props, Array.isArray(children) ? children.map(render) : null);
}

/** Icon wrapper. Line-only, 1.5px, square terminals — the "plan drawing" language. */
export function Icon({ name, size = 24, color = 'currentColor', strokeWidth = 1.5, style, ...rest }) {
  const set = typeof window !== 'undefined' && window.lucide && window.lucide.icons;
  const def = set && (set[toPascal(name)] || set[name]);
  const children = def ? (Array.isArray(def) ? def[2] : def.children || []) : [];
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth={strokeWidth} strokeLinecap="square" strokeLinejoin="miter"
      aria-hidden="true" focusable="false"
      style={{ display: 'block', flex: 'none', ...style }}
      {...rest}
    >
      {children.map(render)}
    </svg>
  );
}
