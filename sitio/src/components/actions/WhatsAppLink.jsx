import React from 'react';
import { Button } from './Button.jsx';
import { waLink } from '../../data/site.js';

/* One place that decides what a WhatsApp button does.

   While `CONTACTO.whatsappDigits` is null the button renders disabled with a
   note, rather than linking to a fabricated number. A dead wa.me link is the
   worst of the three options: it looks like a working channel, the visitor taps
   it, and the first thing the company does for them is fail. Disabled and
   labelled is honest; the moment the real number lands, every one of these turns
   into a live link with no other change. */
export function WhatsAppLink({ children = 'Escribir por WhatsApp', mensaje, ...rest }) {
  const href = waLink(mensaje);
  if (href) {
    return (
      <Button href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </Button>
    );
  }
  return (
    <span style={{ display: 'inline-flex', flexDirection: 'column', gap: 4 }}>
      <Button disabled {...rest}>{children}</Button>
      <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-size-nano)', color: 'var(--text-muted)' }}>
        [[CONFIRMAR: número de WhatsApp]]
      </span>
    </span>
  );
}
