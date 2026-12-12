---
title: Configura un room server
lead: Un room server és un tauler de missatges per a la teva zona. Qui estava fora d'abast s'hi connecta més tard i rep les publicacions que s'ha perdut.
description: 'Configura un room server de MeshCore: flasheja''l, defineix-ne el preset, el nom i les contrasenyes, col·loca''l on la malla hi arribi i inicia la sessió des de l''app. Comprovat amb el firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-12'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', 'd5a2ba81', 'a2cac539', '', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '7e664843', '8d420aad', '5af18a4f', 'e0312c5c', '', '', '', '', '', '', '', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Aquesta pàgina segueix el firmware 1.19.0 de MeshCore.

Un missatge de canal arriba només a qui és a l'abast en aquell moment. Un room
server guarda les publicacions. Quan hi inicies sessió, t'envia les que t'has
perdut, fins a les 32 últimes. Un grup local en fa servir un per a avisos i
actes de reunions.

## Què has de saber primer {#limits}

- **Només guarda les publicacions a la memòria.** Un reinici o un tall de
  corrent les esborra. Connecta'l a una alimentació estable.
- **No repeteix.** Per a això, posa un [repetidor](/repeater-guide/) en una
  placa a part.
- **Una publicació admet fins a 151 bytes**, una mica menys que un SMS.

## 1. Instal·la el firmware {#flash}

Funciona qualsevol placa de la [pàgina de dispositius](/devices/) que indiqui room server.
Obre el [flasher](/firmware/flasher/), tria la teva placa i escull
**Room server**.

El firmware de MeshCore funciona en plaques LoRa, no en un ordinador Raspberry Pi.
El seu codi font té una versió de room server per a la Raspberry Pi Pico W, una petita
placa de microcontrolador.

## 2. Set it up over USB {#setup}

Keep the board on the USB cable. Open the [serial console](/firmware/console/)
in Chrome or Edge, and type these commands:

| What | Command |
| --- | --- |
| Your area's preset | `set radio <freq>,<bw>,<sf>,<cr>` |
| Its name | `set name <name>` |
| Admin password | `password <new password>` |
| Password to join | `set guest.password <password>` |
| Its position, optional | `set lat <lat>` and `set lon <lon>` |
| Restart | `reboot` |

[Recommended settings](/guides/settings/) lists the preset values per area.
Without the right preset, the room server does not hear the mesh.

**Change the admin password.** It starts as `password`, and anyone who logs in
with it becomes an admin. Since 1.19 it has to differ from the password to
join.

**Pick the password to join.** Most builds start with `hello`; `get
guest.password` shows yours. Everyone who knows it can read and post. Share it
with the people you want in the room.

**Let others read without a password**, if you want: `set allow.read.only on`
lets anyone in to read, but not to post. It is off by default, so a wrong password
gets no answer.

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
