---
title: Comença
lead: D'una ràdio nova al teu primer missatge a la malla. Et cal una petita ràdio LoRa, un ordinador per instal·lar-hi MeshCore i un telèfon o un portàtil per a l'app.
description: Instal·la MeshCore a la teva ràdio des del navegador, vincula l'app, configura el preset de ràdio i la regió que fa servir la teva zona i envia el teu primer missatge.
eyebrow: 6 passos · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Aquests passos estan escrits per al firmware MeshCore 1.19.0. A la teva versió de l'app, els menús es poden dir d'una manera una mica diferent.

Aquestes paraules tornen a sortir a cada pas:

- La **placa** és el petit aparell LoRa que compres. LoRa és una tècnica de ràdio que envia missatges curts a molta distància i gasta poca energia.
- El **firmware** és el programari que funciona a la placa. Instal·lar-lo allà se'n diu **flashejar**.
- Un **node** és una placa amb MeshCore. El node amb què envies els teus missatges es diu **companion**.
- Un **repetidor** és un node que reenvia els missatges dels altres.

## 1. Tria una placa {#device}

A la [pàgina de dispositius](/devices/) hi diu per a què serveix cada placa. Tria'n una que indiqui companion. La vincules amb el telèfon o el portàtil per Bluetooth o USB. També hi ha plaques amb pantalla i teclat propis, i amb aquestes no et cal telèfon.

Agafa la versió per a 868 MHz. Amb l'antena de la capsa ja pots començar.

Tens Meshtastic a la placa ara? Llavors el canvies per MeshCore. Després ja no pots parlar amb nodes de Meshtastic.

{{< callout type="warning" >}}
Connecta sempre primer l'antena i encén la placa només després. Quan una ràdio LoRa transmet sense antena, el xip es pot espatllar.
{{< /callout >}}

## 2. Instal·la-hi MeshCore {#flash}

1. Connecta la placa a l'ordinador amb un cable USB. Si l'ordinador no veu la placa, prova un altre cable. Alguns cables només poden carregar.
2. Obre el [flasher](/firmware/flasher/) a Chrome, Edge o Opera.
3. Tria la teva placa i després el rol **Companion, Bluetooth**. Si només la faràs servir amb cable, tria **Companion, USB**.
4. Amb una placa nova, tria **Instal·lació neta** i prem **Connecta i flasheja**. En algunes plaques copies tu un fitxer a la placa. Llavors el flasher t'ensenya com es fa.

Si més endavant vols una versió més nova, tria **Actualització**. Així conserves els contactes i també la clau amb què els altres reconeixen el teu node. Amb una instal·lació neta perds totes dues coses.

Si no funciona, mira [el flasher web no funciona](/support/flasher/).

## 3. Instal·la l'app {#app}

L'app oficial de MeshCore existeix per a Android, iOS, Windows, macOS i Linux. A [Apps de MeshCore](/apps/) hi ha totes les versions i què costen. En un ordinador no has d'instal·lar res: obre [app.meshcore.nz](https://app.meshcore.nz) a Chrome o Edge i connecta el teu node amb un cable USB.

També ens agrada [KiekR](https://kiekr.app/). Amb aquesta app envies missatges i veus en un mapa on tens cobertura. KiekR encara està en beta i només és per al telèfon. Els passos següents tracten de l'app oficial.

## 4. Vincula el node {#pair}

Encén el node, obre l'app i connecta't per Bluetooth. Si l'app demana un PIN, el trobes a la pantalla del node. Si el node no té pantalla, és `123456`.

Després posa un nom al node. Tothom a la xarxa veu aquest nom, així que val més no fer servir el teu nom complet ni la teva adreça.

## 5. Configura el teu preset i la teva regió {#preset}

La teva ràdio ha de tenir els mateixos valors que els nodes que tens al voltant; si no, no sents res. Per això hi ha els **presets**: amb 1 tria tots els valors queden bé. A la configuració de ràdio de l'app, tria el preset que es fa servir a prop teu.

{{< presets >}}

Si el teu país no és a la llista, tria **EU/UK (Narrow)**. Si el teu preset no surt a l'app, també pots introduir els valors a mà.

En algunes zones també et cal una **regió**. És un codi curt per a la zona on ha d'arribar el teu missatge, com ara `nl` per als Països Baixos. Un companion nou encara no en té cap. Llavors pots llegir què escriuen els altres, però els repetidors que miren la regió no reenvien els teus missatges.

1. Busca la teva zona a la [configuració recomanada](/guides/settings/), o pregunta al teu [grup local](/community/) quin codi necessites.
2. Introdueix aquest codi a l'app com a regió per defecte. El camp és a la configuració experimental.

Si a prop teu no es fan servir regions, deixa el camp buit.

## 6. Saluda {#hello}

1. **Fes saber que hi ets.** Prem el botó d'anunci a l'app i tria *flood*. Un *anunci* (advert) és un missatge curt amb el nom del teu node. Els repetidors el reenvien, perquè també et pugui afegir la gent de més lluny.
2. **Escriu alguna cosa a Public.** Aquest canal ja és a la teva app. No et calen contactes, i tothom qui rep el teu missatge el pot llegir.
3. **Dona una mica de temps a la llista de contactes.** Només veus algú quan has rebut un anunci del seu node. Per defecte els repetidors n'envien un cada 47 hores, així que el primer dia la llista encara pot ser buida.
4. **Afegeix algú tu.** També es pot fer sense anunci: escaneja amb l'app el codi QR del node. A [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) el trobes a la pàgina de cada node que s'hi ha sentit.
5. **Envia un missatge privat.** Obre un contacte i escriu el missatge. L'altra persona també t'ha de tenir com a contacte.
6. **Afegeix un canal.** Toca els 3 punts de dalt a la dreta, tria *Afegeix un canal* i després *Uneix-te a un canal d'etiquetes*, i escriu el nom. Per a una prova, fes servir `#test`. El teu [grup local](/community/) sap quins canals hi ha a prop teu, com ara `#nl`.

Vols conèixer els altres també en persona? Mira si hi ha una [trobada](/meetings/) a prop teu.

## Quan alguna cosa no funciona {#troubleshooting}

- **L'app no troba el teu node, o la vinculació falla.** Potser has posat la versió USB a la placa. Continua llegint a [Bluetooth i vinculació](/support/bluetooth/).
- **La llista de contactes encara és buida al cap de 2 dies.** Continua llegint a [cap node ni contacte](/support/no-nodes/).
- **Llegeixes els altres, però ningú no respon.** Mira primer si la teva regió és la correcta. Continua llegint a [els missatges no arriben](/support/messages/#reach).
- **Una altra cosa.** A [Ajuda](/support/) hi ha una pàgina per a cada problema, i el teu [grup local](/community/) coneix la xarxa que tens al voltant.
