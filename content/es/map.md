---
title: Mapas de cobertura
layout: map
lead: Mira hasta dónde llega la malla, dónde están los nodos y por dónde viajan los mensajes. Comunidades de toda Europa mantienen estos mapas.
description: 'Mapas de MeshCore en directo, mapas de cobertura y analizadores de paquetes para Europa y por país: mira los nodos cerca de ti y hasta dónde llega la malla.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'e0c67ce5'
  seeded: '2026-12-25'
  fields: {title: '4b9f20a0', lead: 'fedb89bb', description: '1221974d'}
  sections: ['e0c67ce5']
  blocks: ['e867bc5e', '9d4a2ad8', '763fc710', '290333c4', '9fef7e16']
---

Un nodo aparece en estos mapas cuando su dueño lo publica, o cuando lo oye un *observador*: un nodo que informa por internet de lo que oye. Así que ningún mapa está completo. Los analizadores muestran el tráfico que reciben sus observadores: paquetes, rutas y actividad de los canales. Los mensajes directos siguen cifrados, así que ningún analizador muestra lo que dicen.

Un nodo aparece en el mapa donde lo colocó su dueño. Esa posición puede ser
errónea o estar desactualizada. Un mensaje por inundación viaja por varias rutas a la vez.
La ruta que ves en un mapa es la de la copia que llegó primero. Las demás no
quedan registradas.

¿Te parece poco probable una ruta en un mapa? Comprueba 2 de sus nodos con Line of Sight
en la app de MeshCore. La [guía del repetidor](/repeater-guide/#check-site) explica cómo hacerlo.

Estos mapas necesitan internet, pero la malla no. En [La red](/network/) te explicamos por qué.

¿Tienes un repetidor, un nodo que retransmite mensajes? Fija su posición con `set lat` y `set lon`
y los mapas podrán situarlo. La [guía del repetidor](/repeater-guide/#config) explica cómo.
