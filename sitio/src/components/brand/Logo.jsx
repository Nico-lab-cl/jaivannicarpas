import React from 'react';

const FILES = {
  color: 'Jm_color.png', white: 'Jm_blanco.png', black: 'Jm_negro.png',
  'icon-color': 'Ji_color.png', 'icon-white': 'Ji_blanco.png', 'icon-black': 'Ji_negro.png',
};

/**
 * The lockup is a closed composition. Never retype it, never rescale its parts,
 * never drop the two rules, never rotate it. Minimum 70px tall (manual §9);
 * below that, switch to the `icon-*` reduction instead of shrinking the lockup.
 */
export function Logo({ variant = 'color', height = 70, assetBase = '/assets/logo', showClearSpace = false, style, ...rest }) {
  const isIcon = variant.startsWith('icon');
  const h = isIcon ? height : Math.max(height, 70);
  const pad = h * 0.333;
  return (
    <span
      style={{
        display: 'inline-block', padding: showClearSpace ? pad : 0,
        outline: showClearSpace ? '1px dashed var(--jv-coral)' : 'none',
        ...style,
      }}
      {...rest}
    >
      <img
        src={`${assetBase}/${FILES[variant] || FILES.color}`}
        alt="Carpas Jaivanni"
        height={h}
        style={{ height: h, width: 'auto', display: 'block' }}
      />
    </span>
  );
}
