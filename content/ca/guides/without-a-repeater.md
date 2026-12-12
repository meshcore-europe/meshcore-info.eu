---
title: Envia missatges en grup sense un repetidor
lead: En una excursió, en un vaixell o en el recinte d'un festival, potser cap repetidor no t'arriba. Els teus nodes encara es reben entre ells a abast directe, i un repetidor que portis tu et porta més lluny.
description: 'Fes servir MeshCore en grup on cap repetidor no t''arriba: envia missatges a l''abast directe, porta el teu propi repetidor o fes servir Repeat Mode a 869.495 MHz. Comprovat amb el firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-12'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Aquesta pàgina segueix el firmware de MeshCore 1.19.0.

## Dins de l'abast directe {#direct}

Els companions, els nodes des dels quals envies missatges, es senten entre ells sense repetidor
quan són dins de l'abast directe. No necessites res més.

- Posa tothom al mateix preset.
- Per als missatges directes, cadascú ha de tenir l'altre com a contacte. Envia un
  anunci; dins de l'abast, n'hi ha prou amb un anunci de zero salts.
- Per a tot el grup, fes servir un canal privat amb una clau compartida, o un canal
  amb hashtag.

Les parets, els turons i els cossos de les persones redueixen l'abast.

## Porta un repetidor {#repeater}

Un repetidor és un node que reenvia els missatges. Portar-ne un
de propi és la millor manera d'arribar més lluny. Flasheja una placa com a
repetidor al [flasher](/firmware/flasher/). Després dona-li el teu preset,
un nom i una contrasenya d'administrador nova. La
[guia del repetidor](/repeater-guide/#config) explica els passos.

Posa'l tan amunt com puguis: en un pal de tenda, un màstil o un turó.
L'alimentes amb una bateria externa o una bateria.

Els teus nodes mantenen la configuració normal. Tornes a ser a la malla
tan bon punt tens a prop un dels seus repetidors.

- **Regió.** Un repetidor nou reenvia els missatges sense regió. L'app d'algú
  envia amb una regió, com a regió per defecte o al canal? Afegeix aquesta
  regió al repetidor, o esborra-la a l'app.
- **Temps d'emissió.** Escriu `set dutycycle 10`. Un repetidor comença al
  50%, i el límit europeu en aquesta banda és del 10%.

Un repetidor que es mou trenca les rutes que els teus nodes han après.
Restableix la ruta cap a un contacte a l'app, o fes servir un canal.

Un [room server](/guides/room-server/) guarda les últimes 32 publicacions
per a qui era fora d'abast. Per defecte no repeteix.

## Mode de repetició {#repeat-mode}

Amb el Mode de repetició activat, un companion també reenvia els missatges.
Existeix des del firmware 1.13 i només funciona en 3 freqüències: 433.000, 869.495 i
918.000 MHz. A Europa només hi encaixa 869.495 MHz. 433.000 queda just per sota de la
banda lliure de llicència, i 918 té un límit molt estricte en bona part d'Europa.

Fes-lo servir com a últim recurs, per les seves limitacions:

- **Surts de la malla.** Cap preset europeu fa servir 869.495 MHz. Tothom del
  grup canvia als mateixos 4 valors de ràdio, i després hi torna.
- **Fes servir una amplada de banda de 62.5 o 125 kHz.** Amb 250 kHz sobrepasses
  la vora de la banda, que va de 869.4 a 869.65 MHz.
- **Almenys un node té el Mode de repetició activat.**
- **Mantén el grup petit.** El firmware no limita fins on es reenvia un missatge.
- **Envia poc.** El límit legal és el 10% del temps, i un companion no t'atura
  abans del 50%.

## Prova-ho a casa {#test}

Configura-ho tot abans de marxar. Allunya't dels altres i mira on deixen
d'arribar els missatges. Carrega tots els nodes i porta una bateria de recanvi.

## Emergències {#emergencies}

No comptis amb MeshCore per demanar ajuda: potser no hi ha ningú a l'abast, i ningú
està obligat a escoltar. A la muntanya, porta una radiobalisa personal de localització (PLB).
Al mar, porta una PLB i una ràdio VHF.
