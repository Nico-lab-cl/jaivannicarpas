import React from 'react';
import { Icon } from './Icon.jsx';

/* One lightbox for the whole site.

   Previously only the case grid could zoom, which taught visitors that images
   are not clickable and then contradicted itself on one page. Now any image can
   hand a set to this provider and every one of them behaves identically:
   click or Enter to open, arrows and swipe to move, Esc to leave, focus returned
   to the thumbnail that opened it.

   Items are `{ src, alt, caption, meta }` — `src` is the large rendition, which
   the caller picks, because only the caller knows which tier it has. */

const Ctx = React.createContext(null);

export function useLightbox() {
  const ctx = React.useContext(Ctx);
  if (!ctx) throw new Error('useLightbox must be used inside <LightboxProvider>');
  return ctx;
}

export function LightboxProvider({ children }) {
  const [state, setState] = React.useState(null); // { items, index }
  const restore = React.useRef(null);

  const open = React.useCallback((items, index = 0) => {
    restore.current = document.activeElement;
    setState({ items, index });
  }, []);
  const close = React.useCallback(() => setState(null), []);
  const step = React.useCallback((d) => {
    setState((s) => (s ? { ...s, index: (s.index + d + s.items.length) % s.items.length } : s));
  }, []);

  const value = React.useMemo(() => ({ open, close }), [open, close]);

  return (
    <Ctx.Provider value={value}>
      {children}
      {state && (
        <Overlay
          items={state.items}
          index={state.index}
          onClose={close}
          onStep={step}
          restore={restore}
        />
      )}
    </Ctx.Provider>
  );
}

function Overlay({ items, index, onClose, onStep, restore }) {
  const ref = React.useRef(null);
  const item = items[index];

  React.useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    ref.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') onStep(1);
      else if (e.key === 'ArrowLeft') onStep(-1);
      else if (e.key === 'Tab') {
        /* Keep Tab inside the dialog: the page behind is inert while it is open,
           and letting focus escape into it is how a modal strands a keyboard user. */
        const focusables = ref.current?.querySelectorAll('button');
        if (!focusables?.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      if (restore.current instanceof HTMLElement) restore.current.focus();
    };
  }, [onClose, onStep, restore]);

  /* Swipe, because on a phone the arrows are a poor target and the gesture is
     what everyone tries first. */
  const touch = React.useRef(null);
  const onTouchStart = (e) => { touch.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touch.current == null) return;
    const dx = e.changedTouches[0].clientX - touch.current;
    if (Math.abs(dx) > 48) onStep(dx < 0 ? 1 : -1);
    touch.current = null;
  };

  const stop = (e) => e.stopPropagation();
  const btn = {
    width: 'var(--touch-min)', height: 'var(--touch-min)', display: 'grid', placeItems: 'center',
    background: 'none', border: '1px solid rgba(255,255,255,.3)',
    borderRadius: 'var(--radius-input)', cursor: 'pointer',
  };

  return (
    <div
      role="dialog" aria-modal="true" aria-label={item.alt || 'Imagen ampliada'}
      tabIndex={-1} ref={ref} onClick={onClose}
      onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}
      style={{
        position: 'fixed', inset: 0, zIndex: 90, background: 'rgba(34,36,31,.97)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        gap: 'var(--space-5, 20px)', padding: 'var(--space-8) var(--space-6)',
        animation: 'jv-fade 180ms var(--ease-out)',
      }}
    >
      <style>{'@keyframes jv-fade{from{opacity:0}to{opacity:1}}'}</style>

      <img
        key={item.src}
        src={item.src}
        alt={item.alt || ''}
        onClick={stop}
        style={{
          maxWidth: '94vw', maxHeight: '70vh', objectFit: 'contain',
          borderRadius: 'var(--radius-input)',
          animation: 'jv-fade 220ms var(--ease-out)',
        }}
      />

      {(item.caption || item.meta) && (
        <div onClick={stop} style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center', textAlign: 'center' }}>
          {item.caption && <span style={{ font: 'var(--type-h4)', fontSize: '1.0625rem', color: '#fff' }}>{item.caption}</span>}
          {item.meta && (
            <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', color: 'rgba(255,255,255,.65)', fontVariantNumeric: 'tabular-nums' }}>
              {item.meta}
            </span>
          )}
        </div>
      )}

      <div onClick={stop} style={{ display: 'flex', gap: 'var(--touch-gap)', alignItems: 'center' }}>
        <button onClick={() => onStep(-1)} aria-label="Anterior" style={btn}>
          <Icon name="chevron-left" size={20} color="#fff" />
        </button>
        <button onClick={() => onStep(1)} aria-label="Siguiente" style={btn}>
          <Icon name="chevron-right" size={20} color="#fff" />
        </button>
        <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', color: 'rgba(255,255,255,.5)', margin: '0 var(--space-3)', fontVariantNumeric: 'tabular-nums' }}>
          {index + 1} / {items.length}
        </span>
        <button onClick={onClose} aria-label="Cerrar" style={btn}>
          <Icon name="x" size={20} color="#fff" />
        </button>
      </div>
    </div>
  );
}

/**
 * Makes anything it wraps open the lightbox — a real button, so it is reachable
 * by keyboard and announced as one, rather than a div with a click handler.
 */
export function Zoomable({ items, index = 0, label, className, style, children }) {
  const { open } = useLightbox();
  return (
    <button
      type="button"
      onClick={() => open(items, index)}
      aria-label={label || 'Ampliar imagen'}
      className={className}
      style={{
        display: 'block', width: '100%', padding: 0, border: 'none',
        background: 'none', cursor: 'zoom-in', textAlign: 'inherit', font: 'inherit',
        ...style,
      }}
    >
      {children}
    </button>
  );
}
