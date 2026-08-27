import React from 'react';
import { Header, Footer, WhatsAppFab } from './chrome/Chrome.jsx';
import { RouterProvider, useRouter } from './router.jsx';
import { LightboxProvider } from './lib/lightbox.jsx';
import { Home } from './pages/Home.jsx';
import { Servicios } from './pages/Servicios.jsx';
import { Casos } from './pages/Casos.jsx';
import { Nosotros } from './pages/Nosotros.jsx';
import { Contacto } from './pages/Contacto.jsx';
import { Privacidad } from './pages/Privacidad.jsx';
import { NotFound } from './pages/NotFound.jsx';

/* The gallery carries an index of all 466 photographs — about 65 KB of JSON that
   every other page would otherwise pay for on first load. Split out, so it is
   fetched by the people who actually open it. */
const Galeria = React.lazy(() =>
  import('./pages/Galeria.jsx').then((m) => ({ default: m.Galeria }))
);

const VIEWS = {
  home: Home,
  servicios: Servicios,
  casos: Casos,
  galeria: Galeria,
  nosotros: Nosotros,
  contacto: Contacto,
  privacidad: Privacidad,
};

function Shell() {
  const { page, mainRef } = useRouter();
  const View = VIEWS[page] || NotFound;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <Header />
      {/* tabIndex -1 so the router can move focus here on navigation without
          making <main> a tab stop during normal browsing */}
      <main id="contenido" ref={mainRef} tabIndex={-1} style={{ flex: 1, outline: 'none' }}>
        {/* The fallback reserves the viewport rather than collapsing to nothing,
            so the footer does not jump up and back down while a split page loads. */}
        <React.Suspense fallback={<div style={{ minHeight: '70vh' }} aria-busy="true" />}>
          <View />
        </React.Suspense>
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}

export function App() {
  return (
    <RouterProvider>
      <LightboxProvider>
        <Shell />
      </LightboxProvider>
    </RouterProvider>
  );
}
