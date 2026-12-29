---
title: Comença
lead: D'una ràdio nova al teu primer missatge a la malla. Et cal una petita ràdio LoRa, un ordinador per instal·lar-hi MeshCore i un telèfon o un portàtil per a l'app.
description: Instal·la MeshCore a la teva ràdio des del navegador, vincula l'app, configura el preset de ràdio i la regió que fa servir la teva zona i envia el teu primer missatge.
eyebrow: 6 passos · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Aquests passos segueixen el firmware 1.19.0 de MeshCore. Els noms dels menús de l'app poden canviar una mica d'una versió a una altra.

Aquestes paraules tornen a sortir a cada pas:

- La **placa** és la petita ràdio LoRa que compres. LoRa porta missatges curts lluny amb poca energia.
- El **firmware** és el programari de la placa. **Flashejar** vol dir instal·lar-lo allà.
- Un **node** és una placa que executa MeshCore. El teu esdevé un **companion**: el node des del qual escrius.
- Un **repetidor** és un node que reenvia els missatges dels altres.

## 1. Tria una placa {#device}

Tria una placa de la [pàgina de dispositius](/devices/) que indiqui companion. La vincules amb el telèfon o el portàtil per Bluetooth o USB. Algunes plaques tenen pantalla i teclat propis i funcionen sense telèfon.

Agafa la versió de 868 MHz. L'antena de la capsa ja serveix.

La teva placa ara executa Meshtastic? MeshCore el substitueix, i aquests 2 no es poden parlar entre ells.

{{< callout type="warning" >}}
Connecta l'antena abans d'encendre la ràdio. Si una ràdio LoRa transmet sense
antena, se li pot fer malbé el xip.
{{< /callout >}}

## 2. Instal·la-hi MeshCore {#flash}

1. Connecta la placa a l'ordinador amb un cable USB de dades. Alguns cables només carreguen, i llavors l'ordinador no veu la placa.
2. Obre el [flasher](/firmware/flasher/) a Chrome, Edge o Opera.
3. Tria la teva placa i **Companion, Bluetooth** com a rol. Tria **Companion, USB** si només la faràs servir amb cable.
4. Tria **Instal·lació neta** per a una placa nova i prem **Connecta i flasheja**. En algunes plaques, en lloc d'això copies un fitxer a la placa; el flasher mostra com.

Tria **Actualització** quan més endavant instal·lis una versió més nova. Conserva els teus contactes i la teva clau, amb la qual els altres reconeixen el teu node. Una instal·lació nova esborra totes dues coses.

S'atura a mig camí? Mira [el flasher web no funciona](/support/flasher/).

## 3. Instal·la l'app {#app}

L'app oficial de MeshCore funciona a Android, iOS, Windows, macOS i Linux. [Apps de MeshCore](/apps/) enllaça cada versió i diu què costa. En un ordinador també pots fer servir [app.meshcore.nz](https://app.meshcore.nz) a Chrome o Edge, amb un cable USB.

També ens agrada [KiekR](https://kiekr.app/), una app de missatges per al telèfon que a més cartografia la cobertura. Està en beta. Els passos següents segueixen l'app oficial.

## 4. Vincula el node {#pair}

Encén el node, obre l'app i connecta-t'hi per Bluetooth. Quan l'app et demani un PIN:

- un node **amb** pantalla mostra un PIN; escriu-lo;
- un node **sense** pantalla fa servir `123456`.

Després posa un nom al teu node. El veu tothom a la malla, així que no hi posis el nom complet ni l'adreça si no els vols compartir.

## 5. Configura el preset i la regió de la teva zona {#preset}

**El preset és obligatori.** Fixa la freqüència i 3 valors de ràdio més. Amb valors diferents dels nodes que tens al voltant no sents res. A la configuració de ràdio de l'app, tria el preset que fa servir la teva zona:

{{< presets >}}

El teu país no és a la llista? Llavors fes servir **EU/UK (Narrow)**. El teu preset no és a l'app? Introdueix-ne els valors a mà.

**Configura la regió si la teva zona en fa servir una.** Una regió és un codi curt per a la zona a la qual va destinat un missatge, com ara `nl` per als Països Baixos. Un companion nou no en té cap, i en algunes zones els repetidors descarten un missatge sense regió. Llavors llegeixes els altres, però els teus missatges no passen.

1. Busca la teva zona a la [configuració recomanada](/guides/settings/), o pregunta al teu [grup local](/community/) quin codi has de fer servir.
2. Introdueix-lo com a regió per defecte, a la configuració experimental de l'app.

La teva zona no fa servir regions? Deixa el camp buit.

## 6. Saluda {#hello}

1. **Dona't a conèixer.** Prem el botó d'anunci a l'app i tria *flood*. Un *anunci* (advert) és un missatge curt amb el nom del teu node. Els repetidors reenvien un anunci flood, perquè també et pugui afegir la gent de més lluny.
2. **Escriu a Public.** Aquest canal ja és a l'app i no et calen contactes per fer-lo servir. Tothom qui rep el teu missatge el pot llegir.
3. **Dona temps a la llista de contactes.** Algú hi apareix quan el seu anunci t'arriba. Per defecte els repetidors envien un anunci flood cada 47 hores, així que una llista buida el primer dia és normal.
4. **Afegeix algú a mà.** No cal esperar un anunci: escaneja el codi QR del seu node amb l'app. [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) en mostra un a la pàgina de cada node que ha sentit.
5. **Envia un missatge privat.** Obre un contacte i escriu. L'altra persona també t'ha de tenir com a contacte.
6. **Afegeix un canal.** Toca els 3 punts de dalt a la dreta de l'app, tria *Add Channel* i després *Join a Hashtag Channel*, i escriu el nom. Fes servir `#test` per fer proves. El teu [grup local](/community/) sap quins canals estan actius a prop teu, com ara `#nl`.

Vols conèixer els altres en persona? Mira les [trobades](/meetings/) a prop teu.

## Quan alguna cosa no funciona {#troubleshooting}

- **L'app no troba el teu node, o la vinculació falla.** Pot ser que la placa tingui la versió USB. Mira [Bluetooth i vinculació](/support/bluetooth/).
- **La llista de contactes encara és buida al cap de 2 dies.** Mira [cap node ni contacte](/support/no-nodes/).
- **Llegeixes els altres, però ningú no respon.** Primer comprova la teva regió. Mira [els missatges no arriben](/support/messages/#reach).
- **Una altra cosa.** [Ajuda](/support/) té una pàgina per a cada problema, i el teu [grup local](/community/) coneix la xarxa que tens al voltant.
