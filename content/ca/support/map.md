---
title: El teu node no surt al mapa
lead: El teu node funciona, però un mapa no el mostra. Cada mapa descobreix els nodes a la seva manera. Per això, primer esbrina quin mapa estàs mirant.
description: El teu node MeshCore no surt al mapa? Al mapa de MeshCore l'has d'afegir tu, i al MeshCore Analyzer un observador n'ha de sentir l'anunci. Tots dos necessiten una ubicació. Comprovat amb el firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'c9c05714'
  seeded: '2026-12-12'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', '4bcffc69', '91dcd131']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'a13b20c9', 'd4541e59', 'ee0db989', '60cf70ad', '9f6efd17']
---

Aquesta pàgina es basa en el firmware 1.19.0 de MeshCore. A la [pàgina de mapes](/map/)
trobaràs els mapes d'Europa i de cada país.

## El mapa de MeshCore {#meshcore-map}

Al [mapa de MeshCore](https://map.meshcore.io) només hi surten els nodes que el
propietari hi ha afegit. Res no hi apareix tot sol.

- **El teu companion:** a l'app, obre el menú de dalt a la dreta, després
  `Internet Map`, i tria `Add me to the Map`.
- **El teu repetidor o room server:** a la llista de contactes, obre el menú
  que hi ha al costat, després `Share`, i tria `Upload to Internet Map`.

Per treure'ls del mapa, fes servir el mateix companion.

## El MeshCore Analyzer i altres mapes en directe {#live}

Un mapa en directe mostra un node quan un observador n'ha sentit l'anunci. Un
observador és un repetidor que informa per MQTT del que sent.

- **Envia un anunci.** Per defecte, un repetidor només envia un anunci per
  inundació cada 47 hores. Quan n'instal·lis un, envia `advert` una vegada, amb
  un inici de sessió remot o per USB. Així el mapa el coneixerà de seguida.
- **Un observador l'ha de sentir.** Si no tens cap observador a prop, els teus
  anuncis no arriben mai al mapa. A [la xarxa](/network/) veuràs on són els
  observadors. A [MQTT al teu observador](/guides/mqtt/) veuràs com convertir el
  teu repetidor en un observador.

## Tots els mapes necessiten una ubicació {#location}

Un node sense ubicació no té lloc a cap mapa. En un companion, la configures a
l'app. En un repetidor o room server, la configures amb:

```
set lat 52.0907
set lon 5.1214
```

Fes servir la latitud i la longitud del lloc on és el repetidor, no les de casa
teva.

**Encara no te'n surts?** Pregunta al teu [grup local](/community/), o consulta
els altres [problemes](/support/).
