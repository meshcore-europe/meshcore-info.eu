---
title: O teu nodo non aparece no mapa
lead: O teu nodo funciona, pero un mapa non o mostra. Cada mapa coñece os nodos á súa maneira, así que primeiro descobre que mapa estás a mirar.
description: O teu nodo MeshCore non está no mapa? No mapa de MeshCore tes que engadir ti o nodo, no MeshCore Analyzer un observador ten que oír o seu anuncio, e os dous precisan unha localización. Comprobado co firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'c9c05714'
  seeded: '2026-12-13'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', '4bcffc69', '91dcd131']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'a13b20c9', 'd4541e59', 'ee0db989', '60cf70ad', '9f6efd17']
---

Esta páxina segue o firmware 1.19.0 de MeshCore. Na [páxina de mapas](/map/)
atopas os mapas de Europa e de cada país.

## O mapa de MeshCore {#meshcore-map}

O [mapa de MeshCore](https://map.meshcore.io) só mostra os nodos que engadiu o seu dono.
Ningún aparece por si só.

- **O teu companion:** na app, abre o menú de arriba á dereita, logo
  `Internet Map`, e escolle `Add me to the Map`.
- **O teu repetidor ou servidor de sala:** na lista de contactos, abre o menú
  que ten ao lado, logo `Share`, e escolle `Upload to Internet Map`.

Para quitalos de novo, usa o mesmo companion.

## O MeshCore Analyzer e outros mapas en directo {#live}

Un mapa en directo mostra un nodo cando un observador xa oíu o seu anuncio. Un
observador é un repetidor que informa por MQTT do que oe.

- **Envía un anuncio.** Por defecto, un repetidor só envía un anuncio por
  inundación cada 47 horas. Despois de instalar un, envía `advert` unha vez,
  desde un acceso remoto ou por USB. Así o mapa coñéceo xa.
- **Un observador ten que oílo.** Se non tes ningún observador preto, os teus
  anuncios nunca chegan ao mapa. Na páxina da [rede](/network/) ves onde hai
  observadores. En [MQTT no teu observador](/guides/mqtt/) ves como
  converter o teu repetidor nun deles.

## Todo mapa precisa unha localización {#location}

Un nodo sen localización non ten sitio en ningún mapa. Nun companion,
configúraa na app. Nun repetidor ou servidor de sala, configúraa con:

```
set lat 52.0907
set lon 5.1214
```

Usa a latitude e a lonxitude do lugar do repetidor, non as da túa casa.

**Segues sen solucionalo?** Pregunta no teu [grupo local](/community/), ou mira os
outros [problemas](/support/).
