---
title: D'App fënnt däin Node net oder hält en net
lead: 'D''MeshCore-App gesäit däin Node net iwwer Bluetooth, d''Koppelen klappt net oder d''Verbindung brécht ëmmer erëm of. Kontrolléier fir d''éischt d''Firmware: dat ass déi heefegst Ursaach.'
description: D'MeshCore-App fënnt däin Node net iwwer Bluetooth? Kontrolléier d'Firmware, déi s du geflasht hues, de Koppelcode, dat aalt Koppelen op dengem Handy an de Rettungsmodus. Mat der Firmware 1.19.0 iwwerpréift.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Dës Säit baséiert op der MeshCore Firmware 1.19.0.

## 1. Kontrolléier, datt d'Board de Bluetooth-Companion huet {#firmware}

Nëmmen d'Companion-Firmware fir Bluetooth schwätzt iwwer Bluetooth mat der App.

- **Companion USB** funktionéiert nëmmen iwwer e Kabel.
- **Repeater a Room Server** hu guer kee Bluetooth. Du erreechs se vun dengem
  Companion aus iwwer de Mesh, oder iwwer USB an der
  [serieller Konsol](/firmware/console/).

Flash nach eng Kéier mam [Flasher](/firmware/flasher/) a wiel de Companion fir
Bluetooth.

## 2. De Code fir d'Koppelen {#pin}

D'App freet no enger PIN. E Board mat Ecran weist se un. Ouni Ecran ass d'PIN
standardméisseg `123456`.

## 3. D'Koppelen klappt ëmmer nees net {#pairing}

Däin Handy huet eventuell nach eng al Koppelung gespäichert, zum Beispill nodeems
du de Board nach eng Kéier geflasht hues. Läsch den Node aus de
Bluetooth-Astellunge vun dengem Handy, schalt Bluetooth aus an nees un, a
koppel nach eng Kéier.

## 4. D'Verbindung brécht ëmmer nees of {#drops}

Halt däin Handy no beim Node. Um Heltec V3 ass déi agebaute Bluetooth-Antenn
kleng a reecht nëmmen e puer Meter wäit.

## 5. Näischt hëlleft {#rescue}

**Verschidde Boards hunn e Benotzerknäppchen**, zum Beispill e puer RAK-Boards an den Heltec T114.
Hal en an den éischten 8 Sekonnen nom Start vum Board gedréckt, an de Companion
mécht eng Rettungskonsol iwwer USB op. An der Konsol op
[flasher.meshcore.io](https://flasher.meshcore.io) setzt `set pin <pin>` eng nei
Bluetooth-PIN, an `erase` mécht den Apparat komplett eidel.

**Fänk nei un.** Läsch um Flasher de Flashspäicher a flash de Companion fir Bluetooth
nach eng Kéier. Dat läscht och däi Schlëssel an deng Kontakter: wann d'App sech
nach verbënnt, exportéier als éischt deng Astellungen, an importéier se duerno.

**Kënns du ëmmer nach net weider?** Fro deng [lokal Grupp](/community/), oder kuck
déi aner [Problemer](/support/).
