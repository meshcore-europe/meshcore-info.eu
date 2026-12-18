---
title: Crea un canal privado
lead: Un canal privado es un chat de grupo para las personas que tú eliges. Lo creas en la app, compartes su clave con ellas y solo ellas pueden leerlo.
description: 'Crea un canal privado de MeshCore: hazlo en la app, comparte la clave como código QR, añade uno que alguien compartió contigo y descubre qué siguen viendo los demás. Comprobado con el firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '80089642'
  seeded: '2026-12-18'
  fields: {title: '27d3172f', lead: '593be167', description: '7ef445ed'}
  sections: ['f9c5a859', 'a9ae9c5d', '193dbeb7', '9216f733', 'd3100a03']
  blocks: ['587fe5be', '7ddf7c87', 'ccc2006b', '9f0f565b', '03a12842', 'abb2ee55', '1ee8d724', '828ca75b', '531d0f68', '0c0e598e', '092d9e7e', 'cc9a15dc', '1b5d9d77', 'ba483815', '4620754d', 'e1173402', '00e62ccd', '3a8ed65e', '608facbe', '0dcfcae6']
---

Esta página corresponde al firmware 1.19.0 de MeshCore. Los nombres de los menús
pueden variar un poco según la versión de la app.

Un canal es un nombre y una clave. El canal Public y los canales con almohadilla,
como `#utrecht`, tienen una clave que cualquiera puede conocer. Un canal privado
recibe una clave aleatoria, y solo las personas a quienes se la das pueden leerlo.

## Crea el canal {#make}

1. Abre los canales en la app y toca el botón para añadir uno.
2. Elige crear un canal privado y ponle un nombre.
3. La app le asigna una clave aleatoria. Puedes escribir en él enseguida.

El nombre es solo una etiqueta en tu propio nodo. La clave decide quién lee el
canal. Por eso, dos canales privados con el mismo nombre siguen siendo dos canales.

## Comparte la clave {#share}

Abre el canal y compártelo. La app muestra un código QR con el nombre y la
clave.

- **Enseña el código QR** a las personas que quieres en el canal, por ejemplo en
  una [quedada](/meetings/).
- **Envía la clave** solo por un chat de confianza o como mensaje privado
  por la malla. Nunca la publiques en un canal, un chat de grupo o un foro.

Quien tenga la clave puede leer el canal y escribir en él. También puede pasar
la clave a otros. No puedes retirarla. Para dejar fuera a alguien, crea un canal
nuevo y comparte su clave solo con los demás.

## Añade un canal que alguien compartió {#add}

1. Abre los canales en la app y toca el botón para añadir uno.
2. Escanea el código QR, o elige unirte a un canal privado y escribe el nombre y
   la clave.
3. A partir de ahora verás los mensajes del canal. No recibirás los que se
   enviaron antes.

Un nodo tiene un número fijo de huecos para canales, de 8 a 40 en la mayoría de
las placas. Cuando estén llenos, elimina un canal que ya no uses.

## Quién puede leerlo {#who}

Solo los nodos con la clave pueden leer un mensaje. Los repetidores lo reenvían
sin leerlo, igual que un [mensaje privado](/support/private-message/).

Lo que los demás siguen viendo, y lo que los [observadores](/network/) comunican a los mapas:

- que salió un mensaje de canal, cuándo y a través de qué repetidores;
- una pista de 1 byte de la clave, demasiado corta para deducir la clave.

No ven el nombre del canal, el texto ni quién lo escribió.

Dentro del canal, un nombre no es ninguna prueba. Cualquiera con la clave puede
escribir con cualquier nombre. Para algo que solo una persona puede decir, usa un
[mensaje privado](/support/private-message/).

Un mensaje de canal siempre se envía por inundación, así que ocupa tiempo de aire
en toda la zona. Escribe mensajes cortos.

Siguiente: [conecta con un repetidor](/support/reach-repeater/).
