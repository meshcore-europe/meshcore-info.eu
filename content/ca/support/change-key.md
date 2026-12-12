---
title: Canvia la teva clau
lead: La clau pública és la identitat del teu node. Dona a un repetidor una clau amb un prefix lliure, o passa la clau del teu companion a una placa nova.
description: 'Canvia la clau pública d’un node MeshCore: posa una clau nova a un repetidor per USB, o importa una clau al teu companion des de l’app, i què canvia per als teus contactes. Revisat amb el firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-12'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

Aquesta pàgina segueix el firmware 1.19.0 de MeshCore. Els noms dels menús
poden variar una mica d’una versió de l’app a una altra.

Cada node té una clau privada i una clau pública. Es generen a l’atzar quan
hi flashes el firmware per primer cop. La clau pública és la seva identitat:
els contactes el reconeixen per aquesta clau. Una ruta identifica un
repetidor pels primers bytes de la clau, el *prefix*.

**Amb una clau nova, ets un node nou per a tothom.** Els contactes que
coneixien la clau antiga ja no et poden trobar. Després envia un anunci
per inundació, perquè et puguin tornar a afegir.

## Crear una clau {#make}

Amb [Genera una clau](/guides/keygen/) crees una clau al navegador, amb el
prefix que triïs. Tria’n un que no faci servir cap repetidor de la teva zona.

## En un repetidor o room server {#repeater}

Per USB, a la [consola sèrie](/firmware/console/):

1. Amb `get prv.key` veus la clau privada actual. Desa-la en un lloc segur.
2. Amb `set prv.key <key>` poses la clau nova.
3. Amb `reboot` la clau nova entra en vigor.

## Al teu companion {#companion}

A l’app, exporta la clau privada del teu companion abans de canviar res.
Després importa la clau nova a la configuració de l’app.

Amb els mateixos passos passes la teva identitat a una placa nova: exporta
la clau del companion antic i importa-la al nou. Així els teus contactes et
troben com abans.

## Protegeix la teva clau {#safe}

Qualsevol persona que tingui la teva clau privada pot enviar missatges en
nom teu. No la comparteixis i no la mostris en cap captura de pantalla.
