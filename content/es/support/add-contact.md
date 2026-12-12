---
title: Añadir un contacto
lead: Alguien aparece en tus contactos cuando te llega su anuncio o cuando escaneas su código QR. Envía tu propio anuncio para que también pueda añadirte.
description: 'Añadir un contacto en MeshCore: desde un anuncio, con un código QR o compartiendo el tuyo. Por qué no aparece un contacto y qué revisar. Comprobado con el firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a6680321'
  seeded: '2026-12-12'
  fields: {title: '19897b38', lead: 'b431f4ef', description: '638a823a'}
  sections: ['90c1a352', '8635be24', '8995ae97', '4bdc06a8']
  blocks: ['587fe5be', '14b64bee', '7a1ae2af', 'b16cb6c3', '7c4ea8c6', '81626d1e', '5be82a10', '45f62a9d', '26a1a8d1', 'ba0b41c3', 'df418aff', '1f643418']
---

Esta página se basa en el firmware 1.19.0 de MeshCore. Los nombres de los menús
pueden variar un poco según la versión de la app.

Un contacto es un nodo que tu companion conoce: una persona, un repetidor o un
room server. Para enviar mensajes directos, cada uno debe tener al otro como
contacto.

## Desde un anuncio {#advert}

Un *anuncio* es el paquete corto con el que un nodo comunica su nombre y su clave.

1. Pide a la otra persona que envíe un anuncio por inundación desde su app.
2. Su nombre aparece en tus contactos en cuanto te llega el anuncio.
3. Envía tú también un anuncio por inundación para que te reciba.

Un anuncio por inundación viaja a través de los repetidores. Un anuncio de cero
saltos solo llega a las radios que te oyen directamente.

**Tu companion añade los nodos nuevos de forma automática**, salvo que lo hayas
desactivado. En los ajustes de la app ves qué tipos añade: personas,
repetidores, room servers y sensores. Si está desactivado, tú mismo añades un
nodo desde la lista de anuncios recibidos.

## Con un código QR {#qr}

Abre tu propio contacto en la app y muestra su código QR. La otra persona lo
escanea y ya estás en sus contactos. Esto funciona sin la radio, por ejemplo
en un [encuentro](/meetings/).

## No aparece {#missing}

- **Su anuncio no te ha llegado.** Sin un repetidor a tu alcance, solo oyes las
  radios cercanas. Consulta [no hay nodos ni contactos](/support/no-nodes/).
- **Tu lista de contactos está llena.** La app puede sustituir el contacto más
  antiguo que no sea favorito. Elimina los contactos que ya no uses.

Siguiente: [enviar un mensaje privado](/support/private-message/).
