import React from 'react';

/* Scroll-reveal, built fail-safe: visible is the DEFAULT and the animation is the
   enhancement. Anything already on screen at mount reveals synchronously and a
   600ms watchdog releases the rest, so an environment where IntersectionObserver
   is throttled or never fires (print, screenshot pipelines, prerender) still
   shows content instead of a blank page. Entrance only — never reversed on exit,
   so scrolling back up is calm. */

const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const inView = (el) => {
  if (!el) return false;
  const r = el.getBoundingClientRect();
  return r.bottom > 0 && r.top < (window.innerHeight || 0) && r.width + r.height > 0;
};

export function useSeen(ref) {
  const [seen, setSeen] = React.useState(false);
  React.useEffect(() => {
    if (reduced() || typeof IntersectionObserver !== 'function') { setSeen(true); return; }
    const el = ref.current;
    if (!el || inView(el)) { setSeen(true); return; }
    let io;
    const t = setTimeout(() => { setSeen(true); if (io) io.disconnect(); }, 600);
    io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); clearTimeout(t); } },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );
    io.observe(el);
    return () => { clearTimeout(t); io.disconnect(); };
  }, [ref]);
  return seen;
}

export function useMedia(query) {
  const [on, setOn] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia(query);
    const sync = () => setOn(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [query]);
  return on;
}

/** Fade + 16px rise as the element enters the viewport. Once. */
export function Reveal({ children, delay = 0, y = 16, as: Tag = 'div', style, ...rest }) {
  const ref = React.useRef(null);
  const seen = useSeen(ref);
  return (
    <Tag
      ref={ref}
      style={{
        opacity: seen ? 1 : 0,
        transform: seen ? 'none' : `translateY(${y}px)`,
        transition: `opacity 420ms var(--ease-out) ${delay}ms, transform 420ms var(--ease-out) ${delay}ms`,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** The same, staggered across siblings, so a row reads left to right. */
export function RevealGroup({ children, step = 70, start = 0, className, style, ...rest }) {
  return (
    <div className={className} style={style} {...rest}>
      {React.Children.map(children, (c, i) => (
        <Reveal key={i} delay={start + i * step}>{c}</Reveal>
      ))}
    </div>
  );
}

/** A 1px coral line that draws itself. The plan-drawing motif, animated.
    Used once per page at most. */
export function DrawRule({ tone = 'light' }) {
  const ref = React.useRef(null);
  const on = useSeen(ref);
  return (
    <div
      ref={ref}
      style={{
        height: 1,
        background: tone === 'dark' ? 'rgba(255,255,255,.18)' : 'var(--border-hairline)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          height: 1,
          background: 'var(--jv-coral)',
          width: on ? '100%' : '0%',
          transition: 'width 720ms var(--ease-out)',
        }}
      />
    </div>
  );
}

/**
 * Slow vertical drift on the hero photograph as the page scrolls.
 *
 * Deliberately small — the image moves at 82% of the page, a difference of a few
 * dozen pixels over a whole hero. The audience here is 35 to 65 and buying a
 * structural service: the motion should register as depth, not as an effect, and
 * anything stronger reads as a portfolio site and starts to induce the queasiness
 * that killed parallax the first time.
 *
 * Driven by rAF off a passive scroll listener rather than by a scroll handler
 * writing styles directly, so layout is read once per frame and never mid-scroll.
 */
export function useParallax(ref, factor = 0.18) {
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    let running = false;

    const apply = () => {
      running = false;
      const host = el.parentElement;
      if (!host) return;
      const r = host.getBoundingClientRect();
      /* Only while the hero is actually on screen. */
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const shift = -r.top * factor;
      el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ref, factor]);
}

/** True once the element has ever been near the viewport — used to defer the
    WebGL bundle until the visitor is actually about to see the model.

    Unlike useSeen this must NOT fall back to "yes" on a timer: that would pull
    843 KB for a visitor who never scrolls that far. So the fallback is geometric
    rather than temporal. IntersectionObserver is the fast path, but it can be
    throttled to never firing at all in a background tab, an undisplayed pane, or
    a print/screenshot pipeline — so the element's own rectangle is also measured
    on mount and on scroll. The answer stays correct; only the mechanism changes. */
export function useNearViewport(ref, margin = 300) {
  const [near, setNear] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || near) return;

    let done = false;
    const arrive = () => {
      if (done) return;
      done = true;
      setNear(true);
      cleanup();
    };

    const measure = () => {
      const r = el.getBoundingClientRect();
      const h = window.innerHeight || 0;
      if (r.bottom > -margin && r.top < h + margin) arrive();
    };

    let io;
    if (typeof IntersectionObserver === 'function') {
      io = new IntersectionObserver(([e]) => { if (e.isIntersecting) arrive(); }, {
        rootMargin: `${margin}px`,
      });
      io.observe(el);
    }

    /* Cuatro caminos hacia la misma respuesta, porque cada uno se puede apagar
       por separado:

         IntersectionObserver  — el rápido; se throttlea en pestañas de fondo.
         requestAnimationFrame — se suspende junto con el compositor.
         eventos de scroll     — no llegan si el scroll lo hace scrollIntoView
                                 o un ancla, en algunos navegadores.
         sondeo cada 400 ms    — el único que sigue corriendo cuando los otros
                                 tres no. Se detiene solo al encontrar la
                                 respuesta o a los 20 s.

       Esto no es paranoia: con sólo los tres primeros, el modelo 3D se quedaba
       en su marcador de carga y nunca aparecía. La medición es geométrica en
       todos los casos, así que ningún camino puede dar un falso positivo — sólo
       cambia quién pregunta. */
    const raf = requestAnimationFrame(measure);
    const timer = setTimeout(measure, 120);
    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure, { passive: true });

    const sondeo = setInterval(measure, 400);
    const corte = setTimeout(() => clearInterval(sondeo), 20000);

    function cleanup() {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      clearInterval(sondeo);
      clearTimeout(corte);
      io?.disconnect();
      window.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    }
    return cleanup;
  }, [ref, margin, near]);

  return near;
}
