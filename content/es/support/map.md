---
title: Tu nodo no aparece en el mapa
lead: Tu nodo funciona, pero un mapa no lo muestra. Cada mapa conoce los nodos a su manera, así que primero averigua qué mapa estás mirando.
description: ¿Tu nodo MeshCore no aparece en el mapa? En el mapa de MeshCore tienes que añadir tu nodo, el MeshCore Analyzer necesita que un observador oiga su anuncio, y ambos necesitan una ubicación. Comprobado con el firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'c9c05714'
  seeded: '2026-12-12'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', '4bcffc69', '91dcd131']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'a13b20c9', 'd4541e59', 'ee0db989', '60cf70ad', '9f6efd17']
---

Esta página se basa en el firmware 1.19.0 de MeshCore. En la [página de mapas](/map/)
encontrarás los mapas de Europa y de cada país.

## El mapa de MeshCore {#meshcore-map}

El [mapa de MeshCore](https://map.meshcore.io) solo muestra los nodos que su
propietario ha añadido. Ningún nodo aparece por sí solo.

- **Tu companion:** en la app, abre el menú de arriba a la derecha, luego
  `Internet Map`, y elige `Add me to the Map`.
- **Tu repetidor o room server:** en la lista de contactos, abre el menú que
  tiene al lado, luego `Share`, y elige `Upload to Internet Map`.

Para quitarlos de nuevo, usa el mismo companion.

## El MeshCore Analyzer y otros mapas en directo {#live}

Un mapa en directo muestra un nodo en cuanto un observador oye su anuncio.
Un observador es un repetidor que informa por MQTT de lo que oye.

- **Envía un anuncio.** Por defecto, un repetidor solo envía un anuncio por
  inundación cada 47 horas. Cuando instales uno, envía `advert` una vez, por
  acceso remoto o por USB, para que el mapa lo conozca ya.
- **Un observador tiene que oírlo.** Si no hay ningún observador cerca de ti,
  tus anuncios nunca llegan al mapa. En [la red](/network/) ves dónde hay
  observadores. En [MQTT en tu observador](/guides/mqtt/) ves cómo convertir
  tu propio repetidor en uno.

## Todos los mapas necesitan una ubicación {#location}

Un nodo sin ubicación no tiene sitio en ningún mapa. En un companion, la
configuras en la app. En un repetidor o room server, la configuras con:

```
set lat 52.0907
set lon 5.1214
```

Usa la latitud y la longitud del lugar donde está el repetidor, no las de tu
casa.

**¿Sigues atascado?** Pregunta a tu [grupo local](/community/) o consulta los
demás [problemas](/support/).
