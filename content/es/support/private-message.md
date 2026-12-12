---
title: Enviar un mensaje privado
lead: 'Abre un contacto y escribe. Solo esa persona puede leer el mensaje: va cifrado de extremo a extremo, y la app te muestra cuándo ha llegado.'
description: 'Envía un mensaje privado (directo) en MeshCore: abre un contacto y escribe, comprueba cuándo ha llegado y qué hacer si no llega. Comprobado con el firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '84f28bf0'
  seeded: '2026-12-12'
  fields: {title: '06d6ad69', lead: '9694b25d', description: 'e8dd93f7'}
  sections: ['4540cad4', 'd3d493b0', '8bcdfc98', 'c26b7b75']
  blocks: ['587fe5be', 'e469a54c', '793b71d0', 'cdc84c48', '954af594', '32fca9b3', 'ddd00071', '35ba6c14', '71af397b', '0bc49614', '0dcfcae6']
---

Esta página sigue el firmware 1.19.0 de MeshCore. Los nombres de los menús
pueden variar un poco según la versión de la app.

Un mensaje privado, o mensaje directo, va a un solo contacto. Un mensaje de
canal llega a todos los que tienen ese canal.

## Enviarlo {#send}

1. Tienes que tener a la otra persona como contacto, y ella a ti. Consulta
   [añadir un contacto](/support/add-contact/).
2. Abre el contacto en la app y escribe tu mensaje.
3. Envíalo. La app lo marca cuando la otra parte confirma que ha llegado.

Solo ese contacto puede leerlo: va cifrado de extremo a extremo. Los
repetidores del camino lo reenvían sin leerlo.

## Cómo encuentra el camino {#route}

Tu primer mensaje a un contacto va por inundación: cada repetidor que lo oye
lo reenvía. La confirmación trae de vuelta la ruta que siguió. Tus siguientes
mensajes siguen esa ruta, y solo transmiten los repetidores que están en ella.

Cuando la ruta se rompe, la app vuelve a enviar el mensaje. Por defecto, el
último intento va por inundación. Después, una ruta nueva sustituye a la
antigua. También puedes restablecer tú mismo la ruta a ese contacto en la app.

## No llega {#fails}

Si un mensaje no tiene confirmación, no ha llegado a la otra parte, o la
confirmación se ha perdido en el camino de vuelta. Consulta
[los mensajes no llegan](/support/messages/#direct) para ver las causas,
empezando por la más probable.

Siguiente: [llegar a un repetidor](/support/reach-repeater/).
