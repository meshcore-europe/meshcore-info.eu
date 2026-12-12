---
title: Els missatges no arriben
lead: Envies un missatge i l'altra persona no el rep mai. Esbrina si és un missatge directe o un missatge de canal, i després revisa les causes d'aquest tipus.
description: Els missatges de MeshCore no arriben? Revisa els contactes de les dues bandes, les regions dels repetidors, el nom i la clau del canal i l'abast del teu node. Comprovat amb el firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b9c60bca'
  seeded: '2026-12-12'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '9557c96c', 'bf9df677']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', '5e02c996', '2aac749f', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', 'f9cb8da3', '3526eddc', '203ae516', '9f6efd17']
---

Aquesta pàgina segueix el firmware 1.19.0 de MeshCore. Primer comprova que el
teu node vegi algun altre node. Si no en veu cap, comença per
[no veig nodes ni contactes](/support/no-nodes/).

## Un missatge directe no arriba {#direct}

**Cadascú ha de tenir l'altre com a contacte.** Un node descarta els missatges
d'algú que no coneix, i el remitent no se n'assabenta. Envia un anunci per
inundació i demana a l'altra persona que també n'enviï un. Així cadascú apareix
a la llista de l'altre.

**Els contactes antics funcionen, però els nous no funcionen mai.** El primer
missatge s'envia per inundació. Si porta una regió, un repetidor només el
reenvia si té aquesta regió. Un missatge sense regió passa, tret que el
repetidor bloquegi aquests missatges. Els missatges següents segueixen una ruta
apresa, i cap control de regió els atura. Pregunta al teu
[grup local](/community/) quines regions tenen els repetidors del teu voltant,
i revisa [la configuració per a la teva zona](/guides/settings/#traffic).

**El missatge arriba, però la confirmació no.** L'altra persona ha llegit el
teu missatge, i la teva app continua esperant. El camí de tornada pot ser més
feble que el d'anada. En un primer missatge, l'app del receptor envia la
confirmació per inundació en la seva pròpia regió. Si la teva regió i la seva
són diferents i cap repetidor té totes dues, la confirmació no t'arriba mai.
Acorda una regió amb el teu contacte, o pregunta al teu
[grup local](/community/) quina cal fer servir.

**Abans funcionava i ara ja no.** Un missatge a un contacte conegut segueix la
ruta que ha après. Si desapareix un repetidor d'aquesta ruta, el missatge es
perd pel camí. Restableix la ruta cap a aquest contacte a l'app. Així el
missatge següent s'envia per inundació i troba una ruta nova.

## Un missatge de canal no arriba {#channel}

**Fas servir el mateix canal que l'altra persona.** Un canal és un nom i una
clau. En un canal amb etiqueta com `#nl`, la clau es deriva del nom, de manera
que el mateix nom dona el mateix canal. Revisa l'ortografia, amb el `#`. En un
canal privat, necessites la mateixa clau que l'altra persona.
A [Troba canals](/guides/channels/) hi ha els canals que se senten al teu país,
amb les seves claus.

**Els repetidors del teu voltant tenen la regió del canal.** Un missatge de
canal sempre s'envia per inundació. Si porta una regió, un repetidor que no té
aquesta regió no el reenvia, igual que amb un primer missatge directe. Sense
regió passa, tret que el repetidor bloquegi aquests missatges.

## El teu missatge no surt {#reach}

Llegeixes el que escriuen els altres, però ningú et respon. Per tant, el teu
preset és correcte: amb un preset equivocat no sentiries res de res.

**Comprova si algun repetidor t'ha sentit.** L'app pot comptar quantes vegades
el teu node ha sentit un repetidor reenviar el teu missatge. Si n'ha sentit
algun, un repetidor proper té el teu missatge, però això no diu res del
receptor. Un missatge directe rep una confirmació del receptor. Un missatge de
canal no en rep mai.

**Un repetidor t'arriba, però tu no hi arribes.** Un repetidor situat en alt i
amb una bona antena arriba a un node petit. En canvi, el senyal d'aquest node
és massa feble per sentir-se per sobre del soroll d'allà dalt. Un repetidor de
la teva llista de contactes no sempre és a l'abast: els repetidors reenvien els
anuncis fins a 8 salts per defecte. Als [mapes](/map/) pots veure on són els
repetidors. Porta el node a l'exterior o a una finestra alta, i comprova que
l'antena estigui ben cargolada. Hi ha constructors que expliquen que algunes
antenes venudes per a 868 MHz estan fetes per a 915 MHz. Consulta la
[guia d'antenes](/guides/antenna/).
[Traça la ruta](/support/reach-repeater/#ping) per veure quin salt és feble.

**Els teus missatges no porten cap regió.** Un companion nou no té cap regió
configurada. En moltes zones, els repetidors descarten els missatges sense
regió, de seguida o després d'uns quants salts. El teu node no filtra per regió
el que rep, i per això continues llegint els altres. Pregunta al teu
[grup local](/community/) quina regió has de configurar.

**Has configurat hashes de ruta més llargs.** Els repetidors amb firmware 1.13
o anterior descarten els missatges amb un hash de ruta de 2 o 3 bytes. Torna'l
a posar a 1 byte a la configuració experimental de l'app i torna a enviar el
missatge.

**L'app mostra 10 dBm en un Heltec V4.** És correcte, així que no l'augmentis:
l'amplificador de la placa l'eleva fins a uns 22 dBm.

**Encara no te'n surts?** Pregunta al teu [grup local](/community/) o consulta
els altres [problemes](/support/).
