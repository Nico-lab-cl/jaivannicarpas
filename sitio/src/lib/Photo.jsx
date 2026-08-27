import React from 'react';
import { useParallax } from './motion.jsx';

/* One <img> for the whole site.

   optimize-images.mjs emits every photo at 800 and 1600 px wide as WebP, so the
   only thing a caller decides is how wide the image will actually be laid out
   (`sizes`). The browser does the rest. Height and width attributes are always
   emitted from the declared aspect ratio: CLS is the technical factor most
   correlated with form conversion here (r = 0.305), and a photo that reflows the
   page as it arrives is the most common way to lose it. */

const RATIOS = {
  photo: [4, 3],
  portrait: [3, 4],
  wide: [16, 9],
  hero: [21, 9],
  square: [1, 1],
};

export function Photo({
  name,
  alt = '',
  ratio = 'photo',
  sizes = '100vw',
  priority = false,
  className,
  style,
  ...rest
}) {
  const [rw, rh] = RATIOS[ratio] || RATIOS.photo;
  const base = `/assets/photos/${name}`;
  /* 1600 is the largest rendition; anything wider is served the same file rather
     than upscaled, which is why withoutEnlargement is set in the build script. */
  return (
    <img
      src={`${base}-1600.webp`}
      srcSet={`${base}-800.webp 800w, ${base}-1600.webp 1600w`}
      sizes={sizes}
      alt={alt}
      width={rw * 200}
      height={rh * 200}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchpriority={priority ? 'high' : undefined}
      className={className}
      style={{ display: 'block', ...style }}
      {...rest}
    />
  );
}

import heroData from '../data/heroes.json';

const HEROES = Object.fromEntries(heroData.heroes.map((h) => [h.id, h]));

/**
 * The page's opening photograph. One per page, from the client's own selection
 * of erected tents — see scripts/build-heroes.mjs for why these are not drawn
 * from the same pool as the rest of the site's imagery.
 *
 * Always eager and high priority: it is the Largest Contentful Paint on every
 * page, and lazy-loading the thing the visitor is looking at is how a fast site
 * measures slow.
 */
export function HeroImage({ id }) {
  const ref = React.useRef(null);
  useParallax(ref);
  const h = HEROES[id];
  if (!h) {
    if (import.meta.env.DEV) console.warn(`HeroImage: no hay hero para "${id}"`);
    return null;
  }
  const [big, small] = heroData.widths;
  return (
    <img
      ref={ref}
      src={`/assets/hero/${id}-${big}.webp`}
      srcSet={`/assets/hero/${id}-${small}.webp ${small}w, /assets/hero/${id}-${big}.webp ${big}w`}
      sizes="100vw"
      alt=""
      width="2000"
      height="1500"
      loading="eager"
      decoding="sync"
      fetchpriority="high"
      style={{ objectPosition: `center ${h.focus}%` }}
    />
  );
}

/** The alt text for a hero, for pages that need it as a caption or aria label. */
export const heroAlt = (id) => HEROES[id]?.alt || '';

/** The brand lockup. Never retyped, never below 70px, never colour-on-photo. */
export function Logo({ variant = 'color', height = 70, showClearSpace = false, style, ...rest }) {
  const FILES = {
    color: 'Jm_color.png', white: 'Jm_blanco.png', black: 'Jm_negro.png',
    'icon-color': 'Ji_color.png', 'icon-white': 'Ji_blanco.png', 'icon-black': 'Ji_negro.png',
  };
  const isIcon = variant.startsWith('icon');
  const h = isIcon ? height : Math.max(height, 70);
  return (
    <span
      style={{
        display: 'inline-block',
        padding: showClearSpace ? h * 0.333 : 0,
        outline: showClearSpace ? '1px dashed var(--jv-coral)' : 'none',
        ...style,
      }}
      {...rest}
    >
      <img
        src={`/assets/logo/${FILES[variant] || FILES.color}`}
        alt="Carpas Jaivanni"
        height={h}
        style={{ height: h, width: 'auto', display: 'block' }}
      />
    </span>
  );
}
