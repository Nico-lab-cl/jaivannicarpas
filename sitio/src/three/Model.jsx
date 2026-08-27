import React from 'react';
import { useNearViewport } from '../lib/motion.jsx';
import { PlanFigure } from '../components/layout/PlanFigure.jsx';

/* Three.js plus react-three-fiber is roughly two thirds of this site's JavaScript,
   and most visitors decide before they ever reach the model. So the WebGL bundle
   is split out and only fetched once the panel is about to enter the viewport.

   Until then — and permanently, for anyone whose browser or GPU refuses WebGL —
   the same tent renders as the 2D plan figure. That is not a degraded fallback:
   it is the drawing the model is a dimensional view of, so the information is
   identical either way and nobody is shown an empty box. */

const TentScene = React.lazy(() =>
  import('./TentScene.jsx').then((m) => ({ default: m.TentScene }))
);

const webglAvailable = () => {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
};

export function Model({ width = 20, depth = 10, height = 460, tone = 'light', label, hint, tipo = 'carpa', bare = false, piso }) {
  const ref = React.useRef(null);
  const near = useNearViewport(ref);
  const [webgl, setWebgl] = React.useState(null);
  const [failed, setFailed] = React.useState(false);

  React.useEffect(() => { setWebgl(webglAvailable()); }, []);

  const flat = (
    <div style={{ padding: 'var(--pad-card)' }}>
      <PlanFigure width={width} depth={depth} safety={1.5} tone={tone === 'dark' ? 'dark' : 'light'} />
    </div>
  );

  return (
    <div ref={ref} className={bare ? 'model model--bare' : tone === 'dark' ? 'model model--dark' : 'model'}>
      {label && (
        <div className="model__head">
          <span className="eyebrow" style={tone === 'dark' ? { color: 'rgba(255,255,255,.6)' } : undefined}>
            {label}
          </span>
          <span
            style={{
              font: 'var(--type-body)', fontSize: 'var(--text-size-nano)',
              fontVariantNumeric: 'tabular-nums',
              color: tone === 'dark' ? 'rgba(255,255,255,.6)' : 'var(--text-muted)',
            }}
          >
            {width} × {depth} m · {width * depth} m²
          </span>
        </div>
      )}

      {webgl === false || failed ? flat : !near ? (
        <div style={{ height, display: 'grid', placeItems: 'center' }} aria-hidden="true" />
      ) : (
        <ErrorBoundary onError={() => setFailed(true)} fallback={flat}>
          <React.Suspense fallback={<div style={{ height }} aria-hidden="true" />}>
            <TentScene width={width} depth={depth} height={height} tipo={tipo} piso={piso} />
          </React.Suspense>
        </ErrorBoundary>
      )}

      {hint && !failed && webgl !== false && <p className="model__hint">{hint}</p>}
    </div>
  );
}

class ErrorBoundary extends React.Component {
  constructor(p) { super(p); this.state = { dead: false }; }
  static getDerivedStateFromError() { return { dead: true }; }
  componentDidCatch(err) {
    if (import.meta.env.DEV) console.error('3D model failed, falling back to the plan figure:', err);
    this.props.onError?.();
  }
  render() { return this.state.dead ? this.props.fallback : this.props.children; }
}
