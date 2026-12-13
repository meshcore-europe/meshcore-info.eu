---
title: Enviar unha mensaxe privada
lead: 'Abre un contacto e escribe. Só esa persoa pode ler a mensaxe: vai cifrada de extremo a extremo, e a app indica cando chegou.'
description: 'Envía unha mensaxe privada (directa) en MeshCore: abre un contacto e escribe, comproba cando chegou e que facer se non chega. Revisado co firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '84f28bf0'
  seeded: '2026-12-13'
  fields: {title: '06d6ad69', lead: '9694b25d', description: 'e8dd93f7'}
  sections: ['4540cad4', 'd3d493b0', '8bcdfc98', 'c26b7b75']
  blocks: ['587fe5be', 'e469a54c', '793b71d0', 'cdc84c48', '954af594', '32fca9b3', 'ddd00071', '35ba6c14', '71af397b', '0bc49614', '0dcfcae6']
---

Esta páxina segue o firmware 1.19.0 de MeshCore. Os nomes dos menús poden
variar un pouco dunha versión da app a outra.

Unha mensaxe privada, ou mensaxe directa, vai a un só contacto. Unha mensaxe
de canle chega a todas as persoas que teñen esa canle.

## Envíaa {#send}

1. Cómpre que cada un teña ao outro como contacto. Consulta
   [engadir un contacto](/support/add-contact/).
2. Abre o contacto na app e escribe a túa mensaxe.
3. Envíaa. A app márcaa cando a outra parte confirma que chegou.

Só ese contacto pode lela: vai cifrada de extremo a extremo. Os repetidores
do camiño reenvíana sen lela.

## Como atopa o camiño {#route}

A túa primeira mensaxe a un contacto vai por inundación: cada repetidor que a
oe reenvíaa. A confirmación trae de volta a ruta que seguiu. As túas
mensaxes seguintes van por esa ruta, e só emiten os repetidores que están nela.

Se a ruta se rompe, a app envía a mensaxe outra vez. Por defecto, o último
intento vai por inundación. Despois, unha ruta nova substitúe á vella. Tamén
podes restablecer ti mesmo a ruta a ese contacto na app.

## Non chega {#fails}

Se unha mensaxe non ten confirmación, non chegou á outra parte ou a
confirmación perdeuse no camiño de volta. Consulta
[as mensaxes non chegan](/support/messages/#direct) para ver as causas,
empezando pola máis probable.

Seguinte: [chegar a un repetidor](/support/reach-repeater/).
