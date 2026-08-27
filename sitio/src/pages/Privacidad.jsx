import React from 'react';
import { Button } from '../components/actions/Button.jsx';
import { Section, PageHero } from '../chrome/Chrome.jsx';
import { Reveal } from '../lib/motion.jsx';
import { useRouter } from '../router.jsx';
import { CONTACTO } from '../data/site.js';

/* Política de privacidad.

   Escrita para la Ley 19.628 sobre protección de la vida privada y para lo que
   el sitio HACE realmente, no copiada de una plantilla: el formulario pide seis
   datos, no hay analítica, no hay cookies de terceros, no hay remarketing. Decir
   que sí los hay «por si acaso» sería tan incorrecto como omitir los que sí.

   El registro de cambios importa: un comprador municipal que evalúa proveedores
   revisa la fecha, y una política sin fecha se lee como una política sin dueño. */

const ACTUALIZADA = '26 de agosto de 2026';

function Bloque({ n, titulo, children }) {
  return (
    <section className="legal__bloque">
      <h2 className="legal__titulo">
        <span className="legal__n">{String(n).padStart(2, '0')}</span>
        {titulo}
      </h2>
      <div className="legal__cuerpo">{children}</div>
    </section>
  );
}

export function Privacidad() {
  const { go } = useRouter();

  return (
    <>
      <PageHero
        hero="contacto" eyebrow="Legal"
        title="Política de privacidad"
        lead={`Qué datos pedimos, para qué los usamos y cómo se eliminan. Actualizada el ${ACTUALIZADA}.`}
        leadCorto={`Actualizada el ${ACTUALIZADA}.`}
      />

      <Section>
        <div className="legal">
          <Reveal>
            <p className="legal__intro">
              Esta política aplica al sitio de <strong>Carpas Jaivanni</strong>, operado por{' '}
              {CONTACTO.razonSocial}, RUT {CONTACTO.rut}, con domicilio en {CONTACTO.domicilio}.
              Se rige por la Ley N° 19.628 sobre protección de la vida privada y por la
              Ley N° 19.496 sobre protección de los derechos de los consumidores.
            </p>
          </Reveal>

          <Reveal delay={60}>
            <Bloque n={1} titulo="Qué datos pedimos">
              <p>
                El formulario de cotización pide sólo lo necesario para poder cotizar sin
                volver a llamarlo:
              </p>
              <ul>
                <li><strong>Nombre y apellido</strong> — para dirigirnos a usted.</li>
                <li><strong>Teléfono</strong> — para coordinar la visita técnica.</li>
                <li><strong>Correo</strong> — para enviarle la propuesta y el plano de montaje.</li>
                <li><strong>Organización</strong> — opcional, para saber si necesita factura y orden de compra.</li>
                <li><strong>Datos del evento</strong> — fecha, comuna, número de personas, tipo de piso y lugar.</li>
              </ul>
              <p>
                No pedimos RUT personal, dirección particular, datos bancarios ni ningún dato
                sensible en el sentido del artículo 2° letra g) de la Ley 19.628.
              </p>
            </Bloque>
          </Reveal>

          <Reveal delay={90}>
            <Bloque n={2} titulo="Para qué los usamos">
              <p>
                Únicamente para responder su solicitud: preparar la cotización, coordinar la
                visita técnica y darle seguimiento a ese evento en particular.
              </p>
              <p>
                <strong>No los usamos para publicidad.</strong> No lo agregamos a listas de
                correo, no le enviamos promociones y no lo contactamos por eventos distintos
                al que usted consultó, salvo que nos lo pida expresamente.
              </p>
            </Bloque>
          </Reveal>

          <Reveal delay={120}>
            <Bloque n={3} titulo="Con quién los compartimos">
              <p>
                <strong>Con nadie.</strong> No vendemos, arrendamos ni cedemos sus datos a
                terceros. Sólo accede a ellos el personal de Carpas Jaivanni que necesita
                verlos para atender su cotización.
              </p>
              <p>
                La única excepción es un requerimiento de autoridad competente en el ejercicio
                de sus facultades legales.
              </p>
            </Bloque>
          </Reveal>

          <Reveal delay={150}>
            <Bloque n={4} titulo="Cuánto tiempo los guardamos">
              <p>
                Si contrata, mientras dure la relación comercial y el plazo legal de
                conservación de la documentación tributaria.
              </p>
              <p>
                Si no contrata, hasta <strong>doce meses</strong> desde su última consulta.
                Después se eliminan.
              </p>
            </Bloque>
          </Reveal>

          <Reveal delay={180}>
            <Bloque n={5} titulo="Sus derechos">
              <p>
                La Ley 19.628 le da derecho a <strong>saber</strong> qué datos suyos tenemos,
                a <strong>corregirlos</strong> si están equivocados, a <strong>eliminarlos</strong>{' '}
                y a <strong>oponerse</strong> a que los usemos.
              </p>
              <p>
                Para ejercer cualquiera de esos derechos, escriba a{' '}
                <a href={`mailto:${CONTACTO.correo}?subject=${encodeURIComponent('Datos personales')}`}>
                  {CONTACTO.correo}
                </a>{' '}
                indicando su nombre y qué necesita. Respondemos dentro de{' '}
                <strong>dos días hábiles</strong>. No cobramos por esto.
              </p>
            </Bloque>
          </Reveal>

          <Reveal delay={210}>
            <Bloque n={6} titulo="Cookies y seguimiento">
              <p>
                Este sitio <strong>no usa cookies de seguimiento, analítica ni publicidad</strong>.
                No hay píxeles de redes sociales ni remarketing.
              </p>
              <p>
                Lo único que se guarda en su navegador es lo que usted mismo elige en el
                configurador de carpas, para que el formulario se abra con esos datos ya
                cargados. Se borra al cerrar la pestaña y nunca sale de su equipo.
              </p>
            </Bloque>
          </Reveal>

          <Reveal delay={240}>
            <Bloque n={7} titulo="Fotografías del sitio">
              <p>
                Todas las fotografías son de montajes propios. Ninguna es de banco de imágenes
                ni generada por computador.
              </p>
              <p>
                Si usted es cliente y aparece en alguna imagen que prefiere que retiremos,
                escríbanos a {CONTACTO.correo} y la bajamos sin preguntar por qué.
              </p>
            </Bloque>
          </Reveal>

          <Reveal delay={270}>
            <Bloque n={8} titulo="Cambios a esta política">
              <p>
                Si cambia, se publica acá con fecha nueva. La versión vigente es siempre la
                que aparece en esta página.
              </p>
            </Bloque>
          </Reveal>

          <Reveal delay={300}>
            <div className="legal__pie">
              <div>
                <span className="eyebrow">Responsable del tratamiento</span>
                <p style={{ margin: 'var(--space-2) 0 0' }}>
                  {CONTACTO.razonSocial}<br />
                  RUT {CONTACTO.rut}<br />
                  {CONTACTO.domicilio}<br />
                  <a href={`mailto:${CONTACTO.correo}`}>{CONTACTO.correo}</a>
                </p>
              </div>
              <Button variant="secondary" onClick={() => go('contacto')}>Ir a contacto</Button>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
