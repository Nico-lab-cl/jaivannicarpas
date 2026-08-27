/* Shared chrome: header, footer, section shell, scroll-reveal animation.
   Header and footer both hang off the same 1280px container and the same
   24px inline padding, so every page lines up on the identical left edge. */
const DS = window.CarpasJaivanniDesignSystem_04f8ab;
const { Button, Logo, Icon, SectionHeading } = DS;

const LOGO_BASE = '../../assets/logo';
const PHOTOS = '../../assets/photos';

const PAGES = [
  { id: 'home', label: 'Inicio' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'casos', label: 'Casos' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'contacto', label: 'Contacto' },
];

const CONTAINER = { maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--pad-inline)' };

/* ---------- motion ---------- */

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** True when the element's box already overlaps the viewport. */
const inView = (el) => {
  if (!el) return false;
  const r = el.getBoundingClientRect();
  return r.bottom > 0 && r.top < (window.innerHeight || 0) && r.width + r.height > 0;
};

/* Reveal-on-scroll, built fail-safe: visible is the DEFAULT and the animation is the
   enhancement. Anything already on screen at mount reveals synchronously, and a 600ms
   watchdog releases the rest — so an environment where IntersectionObserver is throttled
   or never fires (preview iframes, screenshot and print pipelines) still shows content
   instead of a blank page. */
function useSeen(ref) {
  const [seen, setSeen] = React.useState(false);
  React.useEffect(() => {
    if (reduced() || typeof IntersectionObserver !== 'function') { setSeen(true); return; }
    const el = ref.current;
    if (!el || inView(el)) { setSeen(true); return; }
    let io;
    const done = () => { setSeen(true); if (io) io.disconnect(); clearTimeout(t); };
    const t = setTimeout(done, 600);
    io = new IntersectionObserver(([e]) => { if (e.isIntersecting) done(); },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    io.observe(el);
    return () => { clearTimeout(t); io.disconnect(); };
  }, []);
  return seen;
}

/** Shared viewport query, so Header and Footer break at the same width. */
function useMedia(query) {
  const [on, setOn] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia(query);
    const sync = () => setOn(mq.matches);
    sync(); mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [query]);
  return on;
}

/** Fade + 16px rise as the element enters the viewport. Once, never on exit. */
function Reveal({ children, delay = 0, y = 16, as = 'div', style, ...rest }) {
  const ref = React.useRef(null);
  const seen = useSeen(ref);
  return React.createElement(as, {
    ref, ...rest,
    style: {
      opacity: seen ? 1 : 0,
      transform: seen ? 'none' : `translateY(${y}px)`,
      transition: `opacity 420ms var(--ease-out) ${delay}ms, transform 420ms var(--ease-out) ${delay}ms`,
      ...style,
    },
  }, children);
}

/** Staggers Reveal over its children. */
function RevealGroup({ children, step = 70, start = 0, style, ...rest }) {
  return (
    <div style={style} {...rest}>
      {React.Children.map(children, (c, i) => <Reveal key={i} delay={start + i * step}>{c}</Reveal>)}
    </div>
  );
}

/** Hairline that draws itself left-to-right when scrolled into view. */
function DrawRule({ tone = 'light' }) {
  const ref = React.useRef(null);
  const on = useSeen(ref);
  return (
    <div ref={ref} style={{ height: '1px', background: tone === 'dark' ? 'rgba(255,255,255,.18)' : 'var(--border-hairline)', overflow: 'hidden' }}>
      <div style={{ height: '1px', background: 'var(--jv-coral)', width: on ? '100%' : '0%', transition: 'width 720ms var(--ease-out)' }} />
    </div>
  );
}

/* ---------- header ---------- */

function NavLink({ label, active, onClick, tone = 'light' }) {
  const [hover, setHover] = React.useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        position: 'relative', background: 'none', border: 'none', padding: '0 0 4px', cursor: 'pointer',
        font: 'var(--type-body)', fontSize: 'var(--text-size-small)', fontWeight: active ? 600 : 500,
        color: tone === 'dark' ? (active ? '#fff' : 'rgba(255,255,255,.72)') : (active ? 'var(--text-strong)' : 'var(--text-body)'),
        whiteSpace: 'nowrap', transition: 'color var(--dur-hover) var(--ease-standard)',
      }}
    >
      {label}
      {/* the plan-line underline: 1px, square, grows from the left */}
      <span aria-hidden="true" style={{
        position: 'absolute', left: 0, bottom: 0, height: '1px',
        width: active || hover ? '100%' : '0%',
        background: active ? 'var(--jv-grafito-700)' : 'var(--jv-grafito-300)',
        transition: 'width var(--dur-base) var(--ease-out)',
      }} />
    </button>
  );
}

function Header({ mobile = false, page = 'home', onNavigate = () => {}, onCta }) {
  const narrow = useMedia('(max-width: 1023px)');
  const [open, setOpen] = React.useState(false);
  const [lifted, setLifted] = React.useState(false);
  React.useEffect(() => {
    const on = () => setLifted(window.scrollY > 8);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const compact = mobile || narrow;
  const go = (id) => { setOpen(false); onNavigate(id); };

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 50, background: 'rgba(255,255,255,.93)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--border-hairline)',
      boxShadow: lifted ? '0 1px 12px rgba(34,36,31,.07)' : 'none',
      transition: 'box-shadow var(--dur-base) var(--ease-standard)',
    }}>
      <div style={{
        ...CONTAINER,
        minHeight: mobile ? 'var(--header-height-mobile)' : 'var(--header-height)',
        display: 'flex', alignItems: 'center', gap: 'var(--space-6)',
      }}>
        {/* 70px lockup on desktop; the Ji reduction on mobile, never a shrunken lockup */}
        <button onClick={() => go('home')} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', flex: 'none', display: 'flex' }} aria-label="Carpas Jaivanni — inicio">
          <Logo variant={mobile ? 'icon-color' : 'color'} height={mobile ? 40 : 70} assetBase={LOGO_BASE} />
        </button>

        {!mobile && (
          <nav style={{ display: 'flex', gap: compact ? '18px' : 'var(--space-6)', marginLeft: compact ? 'var(--space-4)' : 'var(--space-8)', minWidth: 0 }}>
            {PAGES.map((p) => <NavLink key={p.id} label={p.label} active={page === p.id} onClick={() => go(p.id)} />)}
          </nav>
        )}

        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 'var(--space-4)', flex: 'none' }}>
          {!compact && (
            <a href="tel:+56900000000" style={{ display: 'flex', alignItems: 'center', gap: '8px', font: 'var(--type-body)', fontSize: 'var(--text-size-small)', fontWeight: 500, textDecoration: 'none', color: 'var(--text-body)', whiteSpace: 'nowrap' }}>
              <Icon name="phone" size={17} /> [[CONFIRMAR: teléfono]]
            </a>
          )}
          <Button size={mobile ? 'sm' : 'md'} onClick={onCta}>Cotizar mi carpa</Button>
          {mobile && (
            <button onClick={() => setOpen((o) => !o)} aria-label="Menú" aria-expanded={open}
              style={{ width: '44px', height: '44px', display: 'grid', placeItems: 'center', background: 'none', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-input)', cursor: 'pointer' }}>
              <Icon name={open ? 'x' : 'menu'} size={20} />
            </button>
          )}
        </div>
      </div>

      {mobile && (
        <div style={{
          overflow: 'hidden', maxHeight: open ? '320px' : '0px',
          transition: 'max-height var(--dur-slow) var(--ease-standard)',
          borderTop: open ? '1px solid var(--border-hairline)' : 'none',
        }}>
          <nav style={{ display: 'flex', flexDirection: 'column', padding: '8px 16px 16px' }}>
            {PAGES.map((p) => (
              <button key={p.id} onClick={() => go(p.id)}
                style={{
                  minHeight: 'var(--touch-min)', textAlign: 'left', background: 'none', border: 'none',
                  borderBottom: '1px solid var(--border-hairline)', cursor: 'pointer',
                  font: 'var(--type-body)', fontWeight: page === p.id ? 600 : 400,
                  color: page === p.id ? 'var(--text-strong)' : 'var(--text-body)',
                }}>{p.label}</button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

/* ---------- shells ---------- */

function Section({ children, tone = 'light', pad = true, style, id }) {
  const bg = tone === 'dark' ? 'var(--surface-inverse)' : tone === 'deep' ? 'var(--surface-inverse-deep)' : tone === 'sunken' ? 'var(--surface-sunken)' : 'var(--surface-page)';
  return (
    <section id={id} style={{ background: bg, padding: pad ? 'var(--section-y) 0' : 0, ...style }}>
      <div style={CONTAINER}>{children}</div>
    </section>
  );
}

/** Page opener used by every interior page, so they all start identically. */
function PageHero({ eyebrow, title, lead, photo, mobile }) {
  return (
    <div style={{ position: 'relative', overflow: 'hidden', background: 'var(--surface-inverse-deep)' }}>
      {photo && <>
        <img src={`${PHOTOS}/${photo}`} alt="" width="1600" height="1200"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(.8)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right,rgba(34,36,31,.92),rgba(34,36,31,.66))' }} />
      </>}
      <div style={{ ...CONTAINER, position: 'relative', paddingTop: mobile ? '36px' : 'var(--space-16)', paddingBottom: mobile ? '32px' : 'var(--space-16)' }}>
        <Reveal>
          <span style={{ font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: 'rgba(255,255,255,.6)' }}>{eyebrow}</span>
        </Reveal>
        <Reveal delay={80}>
          <h1 style={{ font: 'var(--type-h1)', fontSize: 'clamp(2rem,calc(24px + 2vw),3.25rem)', letterSpacing: 'var(--ls-display)', color: 'var(--text-inverse)', maxWidth: '26ch', margin: 'var(--space-4) 0 0' }}>{title}</h1>
        </Reveal>
        {lead && <Reveal delay={150}>
          <p style={{ font: 'var(--type-lead)', color: 'rgba(255,255,255,.82)', maxWidth: '54ch', margin: 'var(--space-4) 0 0' }}>{lead}</p>
        </Reveal>}
      </div>
    </div>
  );
}

/* ---------- imagery ---------- */

/** Full-bleed photographic band. Breaks out of the container on purpose: the archive
    is 2,200 documentary photos and the site should feel like it. */
function PhotoBand({ photos = [], height = 320, mobile, caption }) {
  return (
    <div style={{ background: 'var(--surface-inverse-deep)' }}>
      <div style={{ display: 'flex', gap: '2px', overflowX: 'auto', scrollSnapType: 'x mandatory' }}>
        {photos.map((p) => (
          <div key={p} style={{
            flex: mobile ? '0 0 72%' : '1 1 0', minWidth: mobile ? '72%' : 0,
            height: mobile ? 220 : height, overflow: 'hidden', scrollSnapAlign: 'start',
          }}>
            <img src={`${PHOTOS}/${p}`} alt="" loading="lazy"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 40%', filter: 'saturate(.85)' }} />
          </div>
        ))}
      </div>
      {caption && (
        <div style={{ ...CONTAINER, paddingTop: 'var(--space-4)', paddingBottom: 'var(--space-4)' }}>
          <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', color: 'rgba(255,255,255,.5)' }}>{caption}</span>
        </div>
      )}
    </div>
  );
}

/** Zoom view for the case galleries. Grafito ground, no chrome, arrow keys and Esc. */
function Lightbox({ items = [], index, onClose, onIndex }) {
  const open = index != null;
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onIndex((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onIndex((index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, index, items.length]);
  if (!open) return null;
  const it = items[index];
  return (
    <div role="dialog" aria-modal="true" onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 90, background: 'rgba(34,36,31,.96)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        gap: 'var(--space-6)', padding: 'var(--space-8) var(--space-6)',
        animation: 'jv-fade var(--dur-base) var(--ease-out)',
      }}>
      <style>{'@keyframes jv-fade{from{opacity:0}to{opacity:1}}'}</style>
      <img src={`${PHOTOS}/${it.photo}`} alt={it.alt || ''} onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '92vw', maxHeight: '68vh', objectFit: 'contain', borderRadius: 'var(--radius-input)' }} />
      <div onClick={(e) => e.stopPropagation()} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', alignItems: 'center', textAlign: 'center' }}>
        <span style={{ font: 'var(--type-h4)', fontSize: '1.0625rem', color: '#fff' }}>{it.eventType}</span>
        <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', color: 'rgba(255,255,255,.65)', fontVariantNumeric: 'tabular-nums' }}>
          {[it.comuna, it.tentSize, it.year].filter(Boolean).join(' · ')}
        </span>
      </div>
      <div onClick={(e) => e.stopPropagation()} style={{ display: 'flex', gap: 'var(--touch-gap)', alignItems: 'center' }}>
        {[['chevron-left', -1], ['chevron-right', 1]].map(([ico, d]) => (
          <button key={ico} onClick={() => onIndex((index + d + items.length) % items.length)} aria-label={d < 0 ? 'Anterior' : 'Siguiente'}
            style={{ width: 'var(--touch-min)', height: 'var(--touch-min)', display: 'grid', placeItems: 'center', background: 'none', border: '1px solid rgba(255,255,255,.3)', borderRadius: 'var(--radius-input)', cursor: 'pointer' }}>
            <Icon name={ico} size={20} color="#fff" />
          </button>
        ))}
        <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', color: 'rgba(255,255,255,.5)', marginLeft: 'var(--space-3)', fontVariantNumeric: 'tabular-nums' }}>
          {index + 1} / {items.length}
        </span>
        <button onClick={onClose} aria-label="Cerrar"
          style={{ width: 'var(--touch-min)', height: 'var(--touch-min)', display: 'grid', placeItems: 'center', background: 'none', border: '1px solid rgba(255,255,255,.3)', borderRadius: 'var(--radius-input)', cursor: 'pointer', marginLeft: 'var(--space-3)' }}>
          <Icon name="x" size={20} color="#fff" />
        </button>
      </div>
    </div>
  );
}

function StepRow({ n, title, body, icon }) {
  return (
    <div style={{ display: 'flex', gap: 'var(--space-4)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border-hairline)' }}>
      <span style={{ font: 'var(--type-eyebrow)', color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums', flex: 'none', width: '24px' }}>{String(n).padStart(2, '0')}</span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <Icon name={icon} size={19} color="var(--jv-grafito-700)" />
          <h4 style={{ font: 'var(--type-h4)', fontSize: '1.0625rem', margin: 0 }}>{title}</h4>
        </div>
        <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-small)', color: 'var(--text-muted)', margin: 0, maxWidth: '34ch' }}>{body}</p>
      </div>
    </div>
  );
}

/* ---------- footer ---------- */

/* `to` makes the item a real link into the page router; without it the item is
   plain text (phone numbers, comuna lists) and must not look clickable. */
const FOOTER_COLS = [
  { h: 'Servicios', items: [
    { t: 'Carpas estructurales', to: 'servicios' },
    { t: 'Pistas de baile y piso', to: 'servicios' },
    { t: 'Mobiliario y equipamiento', to: 'servicios' },
    { t: 'Promotores y personal', to: 'servicios' },
  ] },
  { h: 'Empresa', items: [
    { t: 'Nosotros', to: 'nosotros' },
    { t: 'Casos reales', to: 'casos' },
    { t: 'Preguntas frecuentes', to: 'contacto' },
    { t: 'Cotizar mi carpa', to: 'cotizador' },
  ] },
  { h: 'Contacto', items: [
    { t: '[[CONFIRMAR: teléfono]]' },
    { t: '[[CONFIRMAR: WhatsApp]]' },
    { t: '[[CONFIRMAR: correo]]' },
    { t: 'Formulario de contacto', to: 'contacto' },
  ] },
  { h: 'Cobertura', items: [
    { t: 'Algarrobo · El Quisco · El Tabo' },
    { t: 'Cartagena · Santo Domingo' },
    { t: 'San Antonio · Tunquén · Leyda' },
  ] },
];

function FooterLink({ item, onNavigate }) {
  const [hover, setHover] = React.useState(false);
  const base = { font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', lineHeight: 1.5, textAlign: 'left', whiteSpace: 'nowrap' };
  if (!item.to) return <span style={{ ...base, color: 'rgba(255,255,255,.62)' }}>{item.t}</span>;
  return (
    <button onClick={() => onNavigate(item.to)}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        ...base, background: 'none', border: 'none', padding: 0, cursor: 'pointer', width: 'fit-content',
        color: hover ? '#fff' : 'rgba(255,255,255,.82)',
        textDecoration: 'underline', textDecorationColor: hover ? 'rgba(255,255,255,.7)' : 'transparent',
        textDecorationThickness: '1px', textUnderlineOffset: '3px',
        transition: 'color var(--dur-hover) var(--ease-standard), text-decoration-color var(--dur-hover) var(--ease-standard)',
      }}>{item.t}</button>
  );
}

function Footer({ mobile = false, onNavigate = () => {} }) {
  /* Same 1023px breakpoint the header uses, so both switch layout on the same line.
     Nav tracks are floored at max-content: a column can never be crushed narrower
     than its longest label, which is what keeps the four headers on one baseline. */
  const narrow = useMedia('(max-width: 1023px)');
  const stack = mobile || narrow;
  return (
    <footer style={{ background: 'var(--surface-inverse-deep)', color: 'var(--text-inverse)', paddingTop: 'var(--space-16)', paddingBottom: 'var(--space-8)' }}>
      <div style={CONTAINER}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: mobile ? '1fr' : narrow ? 'repeat(2,minmax(0,1fr))' : 'minmax(220px,1fr) repeat(4,minmax(max-content,auto))',
          gap: stack ? 'var(--space-8) var(--space-8)' : 'var(--space-8) var(--space-12)',
          alignItems: 'start',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', gridColumn: stack ? '1 / -1' : 'auto' }}>
            <Logo variant="white" height={70} assetBase={LOGO_BASE} />
            <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', color: 'rgba(255,255,255,.62)', margin: 0, maxWidth: '30ch' }}>
              Arriendo de carpas estructurales y producción de eventos. Litoral Central, Región de Valparaíso.
            </p>
          </div>
          {FOOTER_COLS.map((c) => (
            <nav key={c.h} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', minWidth: 0 }}>
              <span style={{ font: 'var(--type-eyebrow)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: 'rgba(255,255,255,.5)', whiteSpace: 'nowrap' }}>{c.h}</span>
              {c.items.map((i) => <FooterLink key={i.t} item={i} onNavigate={onNavigate} />)}
            </nav>
          ))}
        </div>

        <div style={{ height: '1px', background: 'rgba(255,255,255,.15)', margin: 'var(--space-12) 0 var(--space-4)' }} />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-4) var(--space-8)', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', color: 'rgba(255,255,255,.45)' }}>
            [[CONFIRMAR: razón social]] · [[CONFIRMAR: RUT]] · Política de privacidad
          </span>
          <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', color: 'rgba(255,255,255,.45)' }}>
            © 2026 Carpas Jaivanni. Recreación de diseño; los datos [[CONFIRMAR]] están pendientes.
          </span>
        </div>
      </div>
    </footer>
  );
}

/** Wraps every page so the header, content and footer always share one column. */
function Page({ mobile, page, onNavigate, onCta, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100%' }}>
      <Header mobile={mobile} page={page} onNavigate={onNavigate} onCta={onCta} />
      <main style={{ flex: 1 }}>{children}</main>
      <Footer mobile={mobile} onNavigate={onNavigate} />
    </div>
  );
}

Object.assign(window, {
  Header, Footer, Section, PageHero, StepRow, Page, NavLink, FooterLink, PhotoBand, Lightbox,
  Reveal, RevealGroup, DrawRule, useSeen, useMedia, inView, LOGO_BASE, PHOTOS, PAGES, CONTAINER, FOOTER_COLS,
});
