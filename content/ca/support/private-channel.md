---
title: Crea un canal privat
lead: Un canal privat és un xat de grup per a les persones que tries. Crea'l a l'app, comparteix-ne la clau amb elles i només elles el podran llegir.
description: 'Crea un canal privat de MeshCore: crea''l a l''app, comparteix la clau com a codi QR, afegeix-ne un que algú t''ha compartit i mira què en veuen encara els altres. Comprovat amb el firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '80089642'
  seeded: '2026-12-18'
  fields: {title: '27d3172f', lead: '593be167', description: '7ef445ed'}
  sections: ['f9c5a859', 'a9ae9c5d', '193dbeb7', '9216f733', 'd3100a03']
  blocks: ['587fe5be', '7ddf7c87', 'ccc2006b', '9f0f565b', '03a12842', 'abb2ee55', '1ee8d724', '828ca75b', '531d0f68', '0c0e598e', '092d9e7e', 'cc9a15dc', '1b5d9d77', 'ba483815', '4620754d', 'e1173402', '00e62ccd', '3a8ed65e', '608facbe', '0dcfcae6']
---

Aquesta pàgina es basa en el firmware 1.19.0 de MeshCore. Els noms dels menús poden canviar una mica
d'una versió de l'app a l'altra.

Un canal és un nom i una clau. El canal Public i els canals amb etiqueta, com
`#utrecht`, tenen una clau que tothom pot conèixer. Un canal privat rep una clau
aleatòria, i només les persones a qui la dones poden llegir els missatges.

## Crea el canal {#make}

1. Obre els canals a l'app i toca el botó per afegir-ne un.
2. Tria crear un canal privat i dona-li un nom.
3. L'app crea una clau aleatòria per al canal. Hi pots enviar missatges de seguida.

El nom és només una etiqueta al teu propi node. La clau decideix qui llegeix el
canal, així que dos canals privats amb el mateix nom continuen sent dos canals.

## Comparteix la clau {#share}

Obre el canal i comparteix-lo. L'app mostra un codi QR amb el nom i la
clau.

- **Mostra el codi QR** a les persones que vols deixar entrar, per exemple en una
  [trobada](/meetings/).
- **Envia la clau** només per un xat de confiança, o com a missatge privat
  a través de la malla. No la publiquis mai en un canal, un xat de grup o un fòrum.

Tothom qui té la clau pot llegir el canal i escriure-hi, i pot passar
la clau a altres. No la pots recuperar. Per deixar fora algú, crea un canal nou
i comparteix-ne la clau només amb els altres.

## Afegeix un canal que algú ha compartit {#add}

1. Obre els canals a l'app i toca el botó per afegir-ne un.
2. Escaneja el codi QR, o tria unir-te a un canal privat i escriu el nom i
   la clau.
3. A partir d'ara veus els missatges del canal. No reps els que es van enviar
   abans.

Un node té un nombre fix d'espais per a canals, d'entre 8 i 40 a la majoria de plaques.
Quan estan plens, elimina un canal que ja no facis servir.

## Qui el pot llegir {#who}

Només els nodes que tenen la clau poden llegir un missatge. Els repetidors el passen
endavant sense llegir-lo, com un [missatge privat](/support/private-message/).

El que els altres encara veuen, i el que els [observadors](/network/) envien als mapes:

- que s'ha enviat un missatge de canal, quan i per quins repetidors ha passat;
- una pista d'1 byte de la clau, massa curta, de molt, per deduir la clau.

No veuen el nom del canal, el text ni qui l'ha escrit.

Dins el canal, un nom no és cap prova. Tothom qui té la clau pot escriure
amb qualsevol nom, així que per a allò que només pot dir una persona, fes servir un
[missatge privat](/support/private-message/).

Un missatge de canal sempre s'envia per inundació, així que ocupa temps d'emissió a tota la zona.
Escriu missatges curts.

Següent: [connecta amb un repetidor](/support/reach-repeater/).
