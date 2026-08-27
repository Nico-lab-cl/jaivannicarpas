import React from 'react';
import { Button } from '../components/actions/Button.jsx';
import { Section } from '../chrome/Chrome.jsx';
import { Logo } from '../lib/Photo.jsx';
import { useRouter } from '../router.jsx';

/* A 404 is a routing failure, not a dead end: three exits to the things people
   were almost certainly looking for. The lockup keeps its 70px minimum here too. */
export function NotFound() {
  const { go } = useRouter();
  return (
    <Section>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', alignItems: 'flex-start', maxWidth: '52ch', paddingBlock: 'var(--space-12)' }}>
        <Logo variant="color" height={70} />
        <div>
          <h1 style={{ font: 'var(--type-h2)', letterSpacing: 'var(--ls-display)', margin: 0 }}>Esta página no existe</h1>
          <p style={{ font: 'var(--type-body)', color: 'var(--text-muted)', marginTop: 'var(--space-3)' }}>
            Puede que la hayamos movido. Estos son los tres caminos que casi todos buscan.
          </p>
        </div>
        <div className="row">
          <Button withArrow onClick={() => go('contacto')}>Cotizar mi carpa</Button>
          <Button variant="secondary" onClick={() => go('servicios')}>Ver el catálogo</Button>
          <Button variant="ghost" onClick={() => go('home')}>Volver al inicio</Button>
        </div>
      </div>
    </Section>
  );
}
