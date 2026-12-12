---
title: Envia un missatge privat
lead: 'Obre un contacte i escriu. Només aquella persona pot llegir el missatge: va xifrat d''extrem a extrem, i l''app et mostra quan ha arribat.'
description: 'Envia un missatge privat (directe) de MeshCore: obre un contacte i escriu, comprova quan ha arribat i què has de fer si no arriba. Comprovat amb el firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '84f28bf0'
  seeded: '2026-12-12'
  fields: {title: '06d6ad69', lead: '9694b25d', description: 'e8dd93f7'}
  sections: ['4540cad4', 'd3d493b0', '8bcdfc98', 'c26b7b75']
  blocks: ['587fe5be', 'e469a54c', '793b71d0', 'cdc84c48', '954af594', '32fca9b3', 'ddd00071', '35ba6c14', '71af397b', '0bc49614', '0dcfcae6']
---

Aquesta pàgina segueix el firmware 1.19.0 de MeshCore. Els noms dels menús
poden canviar una mica d'una versió de l'app a una altra.

Un missatge privat, o missatge directe, va a un sol contacte. Un missatge de
canal arriba a tothom que té aquell canal.

## Envia'l {#send}

1. Cal que tots dos us tingueu com a contacte. Consulta
   [afegeix un contacte](/support/add-contact/).
2. Obre el contacte a l'app i escriu el missatge.
3. Envia'l. L'app el marca quan l'altra persona confirma que li ha arribat.

Només aquell contacte el pot llegir: va xifrat d'extrem a extrem. Els
repetidors del camí el passen endavant sense llegir-lo.

## Com troba el camí {#route}

El primer missatge que envies a un contacte va per inundació: cada repetidor
que el sent el reenvia. La confirmació torna amb la ruta que ha seguit. Els
missatges següents segueixen aquella ruta, i només hi transmeten els
repetidors que en formen part.

Si la ruta es trenca, l'app torna a enviar el missatge. Per defecte, l'últim
intent va per inundació. Aleshores una ruta nova substitueix l'antiga. També
pots restablir tu mateix la ruta cap a aquell contacte des de l'app.

## No arriba {#fails}

Si un missatge no té confirmació, no ha arribat a l'altra persona, o bé la
confirmació s'ha perdut en tornar. Consulta
[els missatges no arriben](/support/messages/#direct) per veure'n les causes,
de la més probable a la menys.

Següent: [connecta amb un repetidor](/support/reach-repeater/).
