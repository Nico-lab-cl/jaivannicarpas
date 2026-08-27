import React from 'react';
import { Button } from '../components/actions/Button.jsx';
import { Icon } from '../lib/Icon.jsx';
import { Photo, Logo, HeroImage } from '../lib/Photo.jsx';
import { Reveal, useMedia } from '../lib/motion.jsx';
import { useLightbox } from '../lib/lightbox.jsx';
import { PAGES, CONTACTO, waLink } from '../data/site.js';
import { useRouter } from '../router.jsx';

/* Header and footer both hang off the same 1280px container and the same 24px
   inline padding, so the logo, the nav, the page content and the footer's first
   column all land on one left edge on every page. */

function NavLink({ label, active, onClick }) {
  const [hover, setHover] = React.useState(false);
  return (
    <button
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: 'none', border: 'none', padding: 0,
        cursor: 'pointer', font: 'var(--type-body)', fontSize: 'var(--text-size-small)',
        fontWeight: active ? 600 : 500,
        color: active ? 'var(--text-strong)' : 'var(--text-body)',
        whiteSpace: 'nowrap', transition: 'color var(--dur-hover) var(--ease-standard)',
      }}
    >
      {/* The rule hangs off the label, not off the 48px hit area, so growing the
          target does not leave the underline floating below the word. */}
      <span style={{ position: 'relative', display: 'inline-block', paddingBottom: 4 }}>
        {label}
        <span aria-hidden="true" style={{
          position: 'absolute', left: 0, bottom: 0, height: 1,
          width: active || hover ? '100%' : '0%',
          background: active ? 'var(--jv-grafito-700)' : 'var(--jv-grafito-300)',
          transition: 'width var(--dur-base) var(--ease-out)',
        }} />
      </span>
    </button>
  );
}

export function Header() {
  const { page, go } = useRouter();
  const [open, setOpen] = React.useState(false);
  const [lifted, setLifted] = React.useState(false);

  React.useEffect(() => {
    const on = () => setLifted(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const nav = (id) => { setOpen(false); go(id); };

  return (
    <header className="header" data-lifted={lifted ? '1' : '0'}>
      <div className="container header__bar">
        {/* 70px lockup on desktop; the Ji reduction on mobile, never a shrunken lockup */}
        <button
          onClick={() => nav('home')}
          aria-label="Carpas Jaivanni — inicio"
          style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', flex: 'none', display: 'flex' }}
        >
          <span className="header__logo-full"><Logo variant="color" height={70} /></span>
          <span className="header__logo-icon"><Logo variant="icon-color" height={40} /></span>
        </button>

        <nav className="header__nav" aria-label="Principal">
          {PAGES.map((p) => (
            <NavLink key={p.id} label={p.label} active={page === p.id} onClick={() => nav(p.id)} />
          ))}
        </nav>

        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 'var(--space-4)', flex: 'none' }}>
          <a
            className="header__phone"
            href={`tel:${CONTACTO.telefono}`}
            style={{
              alignItems: 'center', gap: 8, font: 'var(--type-body)',
              fontSize: 'var(--text-size-small)', fontWeight: 500,
              textDecoration: 'none', color: 'var(--text-body)', whiteSpace: 'nowrap',
            }}
          >
            <Icon name="phone" size={17} /> {CONTACTO.telefono}
          </a>
          <Button size="md" onClick={() => go('contacto')}>Cotizar mi carpa</Button>
          <button
            className="header__burger"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            style={{
              width: 44, height: 44, placeItems: 'center', background: 'none',
              border: '1px solid var(--border-default)', borderRadius: 'var(--radius-input)', cursor: 'pointer',
            }}
          >
            <Icon name={open ? 'x' : 'menu'} size={20} />
          </button>
        </div>
      </div>

      <div className="header__panel" data-open={open ? '1' : '0'}>
        <nav className="container" aria-label="Principal, móvil" style={{ display: 'flex', flexDirection: 'column', paddingBottom: 'var(--space-4)' }}>
          {PAGES.map((p) => (
            <button
              key={p.id}
              onClick={() => nav(p.id)}
              aria-current={page === p.id ? 'page' : undefined}
              style={{
                minHeight: 'var(--touch-min)', textAlign: 'left', background: 'none', border: 'none',
                borderBottom: '1px solid var(--border-hairline)', cursor: 'pointer',
                font: 'var(--type-body)', fontWeight: page === p.id ? 600 : 400,
                color: page === p.id ? 'var(--text-strong)' : 'var(--text-body)',
              }}
            >
              {p.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

/* `to` makes the item a real link into the router; without it the item is plain
   text (phone numbers, comuna lists) and must not look clickable. */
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
    { t: 'Archivo de fotografías', to: 'galeria' },
    { t: 'Preguntas frecuentes', to: 'contacto' },
    { t: 'Cotizar mi carpa', to: 'contacto' },
  ] },
  { h: 'Contacto', items: [
    { t: CONTACTO.correo, href: `mailto:${CONTACTO.correo}` },
    { t: CONTACTO.telefono },
    { t: CONTACTO.domicilio },
    { t: 'Formulario de contacto', to: 'contacto' },
  ] },
  { h: 'Cobertura', items: [
    { t: 'Región Metropolitana' },
    { t: 'Región de Valparaíso' },
    { t: 'Litoral Central completo' },
    { t: 'Ver cobertura', to: 'nosotros' },
  ] },
];

function FooterLink({ item }) {
  const { go } = useRouter();
  const [hover, setHover] = React.useState(false);
  /* El relleno vertical sube el área tocable de 21 a 40 px sin separar
     visualmente los enlaces: en una columna de footer la proximidad importa
     tanto como el tamaño del objetivo. */
  const base = {
    font: 'var(--type-body)', fontSize: 'var(--text-size-micro)',
    lineHeight: 1.5, textAlign: 'left', whiteSpace: 'nowrap',
    paddingBlock: 12, marginBlock: -6,
  };
  const hover2 = {
    color: hover ? '#fff' : 'rgba(255,255,255,.82)',
    textDecoration: 'underline',
    textDecorationColor: hover ? 'rgba(255,255,255,.7)' : 'transparent',
    textDecorationThickness: '1px', textUnderlineOffset: '3px',
    transition: 'color var(--dur-hover) var(--ease-standard), text-decoration-color var(--dur-hover) var(--ease-standard)',
  };

  /* An external destination (mailto:, tel:) is a real anchor, not a router push. */
  if (item.href) {
    return (
      <a
        href={item.href}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{ ...base, ...hover2, width: 'fit-content' }}
      >
        {item.t}
      </a>
    );
  }
  if (!item.to) return <span style={{ ...base, color: 'rgba(255,255,255,.62)' }}>{item.t}</span>;
  return (
    <button
      onClick={() => go(item.to)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        /* paddingInline y no padding: un `padding: 0` acá pisaba el paddingBlock
           de `base` y devolvía el enlace a 21 px de alto. */
        ...base, background: 'none', border: 'none', paddingInline: 0, cursor: 'pointer', width: 'fit-content',
        color: hover ? '#fff' : 'rgba(255,255,255,.82)',
        textDecoration: 'underline',
        textDecorationColor: hover ? 'rgba(255,255,255,.7)' : 'transparent',
        textDecorationThickness: '1px', textUnderlineOffset: '3px',
        transition: 'color var(--dur-hover) var(--ease-standard), text-decoration-color var(--dur-hover) var(--ease-standard)',
      }}
    >
      {item.t}
    </button>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <Logo variant="white" height={70} />
            <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-micro)', color: 'rgba(255,255,255,.62)', margin: 0, maxWidth: '30ch' }}>
              Arriendo de carpas estructurales y producción de eventos. Santiago y Región de Valparaíso.
            </p>
          </div>
          {FOOTER_COLS.map((c) => (
            <nav key={c.h} aria-label={c.h} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', minWidth: 0 }}>
              <span className="eyebrow" style={{ color: 'rgba(255,255,255,.5)', whiteSpace: 'nowrap' }}>{c.h}</span>
              {c.items.map((i) => <FooterLink key={i.t} item={i} />)}
            </nav>
          ))}
        </div>

        <div style={{ height: 1, background: 'rgba(255,255,255,.15)', margin: 'var(--space-12) 0 var(--space-4)' }} />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-4) var(--space-8)', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', color: 'rgba(255,255,255,.45)' }}>
            {CONTACTO.razonSocial} · {CONTACTO.rut}
          </span>
          <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', color: 'rgba(255,255,255,.45)' }}>
            © {new Date().getFullYear()} Carpas Jaivanni.
          </span>
        </div>
      </div>
    </footer>
  );
}

export function Section({ children, tone = 'light', id, style }) {
  const cls = tone === 'dark' ? 'section section--dark'
    : tone === 'deep' ? 'section section--deep'
    : tone === 'sunken' ? 'section section--sunken'
    : 'section';
  return (
    <section id={id} className={cls} style={style}>
      <div className="container">{children}</div>
    </section>
  );
}

/** Page opener used by every interior page, so they all start identically —
    except for the photograph, which is different on every one.

    En un teléfono la bajada del hero es el texto que más estorba de todo el
    sitio: cae encima de la fotografía, que en esa pantalla es el argumento
    entero. Por eso acá la regla es al revés que en `SectionHeading` — si una
    página no escribió `leadCorto`, en móvil el hero va sin bajada. Es
    deliberado: el título dice de qué trata la página y la foto hace el resto. */
export function PageHero({ eyebrow, title, lead, leadCorto, hero }) {
  const angosto = !useMedia('(min-width: 900px)');
  const bajada = angosto ? leadCorto : lead;
  return (
    <div className="hero">
      {hero && (
        <>
          <div className="hero__media hero__media--parallax">
            <HeroImage id={hero} />
          </div>
          <div className="hero__scrim" />
        </>
      )}
      <div className="container hero__body">
        <Reveal><span className="eyebrow eyebrow--inverse">{eyebrow}</span></Reveal>
        <Reveal delay={80}>
          {/* Tamaño y medida en `.hero h1` (app.css), no en línea: una escala
              distinta por página es exactamente lo que rompe la repetición. */}
          <h1 style={{ color: 'var(--text-inverse)', margin: 0, textShadow: '0 1px 24px rgba(20,21,18,.35)' }}>
            {title}
          </h1>
        </Reveal>
        {bajada && (
          <Reveal delay={150}>
            <p className="lead-inverse" style={{ maxWidth: '54ch', margin: 0 }}>{bajada}</p>
          </Reveal>
        )}
      </div>
    </div>
  );
}

/** Full-bleed photographic band. Breaks out of the container on purpose: the
    archive is the company's strongest asset and the site is built to spend it.
    Every cell opens the lightbox — an image that fills the screen and cannot be
    enlarged teaches visitors that images here are decoration. */
export function PhotoBand({ photos = [], height = 300, caption }) {
  const { open } = useLightbox();
  const items = React.useMemo(
    () => photos.map((p) => ({ src: `/assets/photos/${p}-1600.webp`, alt: '', caption })),
    [photos, caption]
  );
  return (
    <div className="band">
      <div className="band__strip" style={{ '--band-h': `${height}px` }}>
        {photos.map((p, i) => (
          <button
            type="button" key={p} className="band__cell" onClick={() => open(items, i)}
            aria-label="Ampliar fotografía"
          >
            <Photo name={p} alt="" ratio="photo" sizes="(min-width: 768px) 20vw, 72vw" />
          </button>
        ))}
      </div>
      {caption && (
        <div className="container" style={{ paddingBlock: 'var(--space-4)' }}>
          <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', color: 'rgba(255,255,255,.5)' }}>
            {caption}
          </span>
        </div>
      )}
    </div>
  );
}

export function StepRow({ n, title, body, icon, cuerpo = true }) {
  return (
    <div style={{ display: 'flex', gap: 'var(--space-4)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border-hairline)' }}>
      <span style={{ font: 'var(--type-eyebrow)', color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums', flex: 'none', width: 24 }}>
        {String(n).padStart(2, '0')}
      </span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <Icon name={icon} size={19} color="var(--jv-grafito-700)" />
          <h3 style={{ font: 'var(--type-h4)', fontSize: '1.0625rem', margin: 0 }}>{title}</h3>
        </div>
        {cuerpo && (
          <p style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-small)', color: 'var(--text-muted)', margin: 0, maxWidth: '38ch' }}>
            {body}
          </p>
        )}
      </div>
    </div>
  );
}

/**
 * Los pasos y las reglas, con un solo control para todo el grupo.
 *
 * Estas listas numeradas tienen una propiedad que conviene aprovechar: el
 * titular ya es el contenido. "Nadie cotiza sin ver el terreno" o "Visita
 * técnica sin costo" se entienden solos, y el párrafo de abajo argumenta. En un
 * teléfono eso significa que cuatro titulares dan la idea completa en un cuarto
 * del espacio.
 *
 * Se midió: la peor pantalla de Nosotros eran estas cuatro reglas con sus
 * cuerpos, 103 palabras juntas. Los titulares solos son 26.
 *
 * El control es uno para las cuatro. Cuatro acordeones seguidos ocupan casi lo
 * mismo que el texto que esconden —está medido en la portada, 192 px contra
 * ~240— y además se leen como una tarea.
 */
export function ListaNumerada({ items, gap = 'var(--space-6)', style, resumen = 'Ver el detalle de los cuatro' }) {
  const angosto = !useMedia('(min-width: 900px)');
  const [abierto, setAbierto] = React.useState(false);
  const cuerpo = !angosto || abierto;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap, ...style }}>
      {items.map((p, i) => (
        <Reveal key={p.title} delay={i * 80}>
          <StepRow {...p} cuerpo={cuerpo} />
        </Reveal>
      ))}
      {angosto && !abierto && (
        <button type="button" className="detalle__control" onClick={() => setAbierto(true)}>
          <span>{resumen}</span>
          <span className="detalle__signo"><Icon name="plus" size={17} color="currentColor" /></span>
        </button>
      )}
    </div>
  );
}

/** Low-friction route to WhatsApp, fixed bottom-right at 56px.
    Renders nothing while there is no real number: a floating button that opens a
    dead wa.me link costs more trust than the button was ever going to earn. */
export function WhatsAppFab() {
  const [hover, setHover] = React.useState(false);
  const href = waLink();
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Cotizar por WhatsApp"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: 'fixed', right: 'var(--fab-inset)', bottom: 'var(--fab-inset)', zIndex: 60,
        display: 'inline-flex', alignItems: 'center', gap: 10,
        height: 'var(--fab-size)', minWidth: 'var(--fab-size)', justifyContent: 'center',
        padding: hover ? '0 20px 0 16px' : 0,
        borderRadius: 'var(--radius-pill)', background: 'var(--surface-inverse)', color: 'var(--text-inverse)',
        boxShadow: 'var(--shadow-float)', textDecoration: 'none',
        font: 'var(--type-button)', letterSpacing: 'var(--ls-button)',
        transition: 'padding var(--dur-base) var(--ease-standard)',
      }}
    >
      <Icon name="message-circle" size={24} color="#fff" />
      {hover && <span style={{ whiteSpace: 'nowrap' }}>Cotizar por WhatsApp</span>}
    </a>
  );
}
