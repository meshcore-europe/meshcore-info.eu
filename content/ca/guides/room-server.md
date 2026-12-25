---
title: Configura un room server
lead: Un room server és un tauler de missatges per a la teva zona. Qui estava fora d'abast s'hi connecta més tard i rep les publicacions que s'ha perdut.
description: 'Configura un room server de MeshCore: flasheja''l, defineix-ne el preset, el nom i les contrasenyes, col·loca''l on la malla hi arribi i inicia la sessió des de l''app. Comprovat amb el firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '1a336daa'
  seeded: '2026-12-25'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', '7d2b6306', 'a2cac539', '78f9240f', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '1a58570e', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'e8cd46fa', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Aquesta pàgina segueix el firmware 1.19.0 de MeshCore.

Un missatge de canal arriba només a qui és a l'abast en aquell moment. Un room
server guarda les publicacions. Quan hi inicies sessió, t'envia les que t'has
perdut, fins a les 32 últimes. Un grup local en fa servir un per a avisos i
actes de reunions.

## Què has de saber primer {#limits}

- **Només desa les publicacions a la memòria.** Un reinici o un tall de corrent les esborra. Dona-li una alimentació estable.
- **Per defecte no repeteix.** Per a això, posa un [repetidor](/repeater-guide/) en una placa a part.
- **Una publicació admet fins a 151 bytes**, una mica menys que un missatge de text.

## 1. Instal·la el firmware {#flash}

Funciona qualsevol placa de la [pàgina de dispositius](/devices/) que indiqui room server.
Obre el [flasher](/firmware/flasher/), tria la teva placa i escull
**Room server**.

El firmware de MeshCore funciona en plaques LoRa, no en un ordinador Raspberry Pi.
El seu codi font té una versió de room server per a la Raspberry Pi Pico W, una petita
placa de microcontrolador.

## 2. Configura'l per USB {#setup}

Deixa la placa connectada al cable USB. Obre la [consola sèrie](/firmware/console/) a Chrome, Edge o Opera i escriu aquestes ordres:

| Què | Ordre |
| --- | --- |
| El preset de la teva zona | `set radio <freq>,<bw>,<sf>,<cr>` |
| El seu nom | `set name <name>` |
| Contrasenya d'administrador | `password <new password>` |
| Contrasenya per entrar | `set guest.password <password>` |
| La seva posició, opcional | `set lat <lat>` i `set lon <lon>` |
| Reinici | `reboot` |

[Configuració recomanada](/guides/settings/) llista els valors del preset de cada zona.
Sense el preset correcte, el room server no sent la malla.

**Canvia la contrasenya d'administrador.** Comença com a `password`, i qui hi
inicia sessió es converteix en administrador. Des de la 1.19 ha de ser diferent
de la contrasenya per entrar.

**Tria la contrasenya per entrar.** La majoria de builds comencen amb `hello`; `get
guest.password` mostra la teva. Tothom qui la coneix pot llegir i publicar. Comparteix-la
amb les persones que vols a la sala.

**Deixa que altres llegeixin sense contrasenya**, si vols: `set allow.read.only on`
deixa entrar tothom a llegir, però no a publicar. Ve desactivat de sèrie, de manera que una contrasenya
incorrecta no rep resposta.

## 3. Col·loca'l {#place}

Posa'l on el senti un repetidor de la malla. Envia un anunci d'inundació cada
47 hores, perquè els altres l'afegeixin. Escriu `advert` un cop l'hagis
col·locat, i així ningú no ha d'esperar tant.

## 4. Inicia sessió des de l'app {#login}

1. Busca el room server als teus contactes. Hi apareix quan t'ha arribat el
   seu anunci.
2. Obre'l i inicia sessió amb la contrasenya per entrar.
3. Les publicacions que t'has perdut arriben una per una. Escriu una
   publicació com un missatge en un xat.

Amb la contrasenya d'administrador també tens accés a la seva configuració.
Llavors el gestiones per ràdio, amb les mateixes ordres que per USB. Algunes
ordres només funcionen per USB, com ara `set freq` i `erase`.

`room.post <text>` publica un missatge en nom del mateix room server, per
exemple un avís.

Totes les ordres, amb què fan i el valor inicial de cadascuna, són a
[Ordres CLI](/guides/cli/).
