import React from 'react';
import { Button } from '../actions/Button.jsx';
import { SectionHeading } from '../layout/SectionHeading.jsx';
import { Reveal, RevealGroup } from '../../lib/motion.jsx';
import { useLightbox } from '../../lib/lightbox.jsx';
import { useRouter } from '../../router.jsx';
import { DESTACADAS } from '../../data/site.js';

/* Vitrina: ocho fotografías de la selección propia del cliente, en la home.

   El archivo completo vive en /galeria, pero pedirle al visitante que navegue a
   otra página para ver una sola foto de una carpa montada es pedir demasiado
   temprano. Esto muestra ocho, cada una se amplía en el sitio, y recién después
   ofrece las 466.

   Se referencian por id y no por gallery.json: ese índice pesa 65 KB y está
   partido en su propio chunk a propósito. */
export function Vitrina() {
  const { go } = useRouter();
  const { open } = useLightbox();

  const items = React.useMemo(
    () => DESTACADAS.map((id) => ({
      src: `/assets/gallery/${id}-1200.webp`,
      alt: 'Carpa Jaivanni montada en terreno',
    })),
    []
  );

  return (
    <>
      <Reveal>
        <div className="row" style={{ alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <SectionHeading
            index={5} eyebrow="Galería de trabajo"
            title="Carpas montadas, fotografiadas en terreno"
            lead="Ocho de las 466 del archivo. Haga clic en cualquiera para verla completa."
            leadCorto="Ocho de las 466 del archivo."
          />
          <Button variant="ghost" onClick={() => go('galeria')}>Ver el archivo completo</Button>
        </div>
      </Reveal>

      <RevealGroup step={55} className="vitrina" style={{ marginTop: 'var(--space-12)' }}>
        {DESTACADAS.map((id, i) => (
          <button
            type="button"
            key={id}
            className="tile"
            style={{ aspectRatio: '4 / 3' }}
            onClick={() => open(items, i)}
            aria-label="Ampliar fotografía"
          >
            <img
              src={`/assets/gallery/${id}-360.webp`}
              alt=""
              loading="lazy"
              decoding="async"
              width="400"
              height="300"
            />
          </button>
        ))}
      </RevealGroup>
    </>
  );
}
