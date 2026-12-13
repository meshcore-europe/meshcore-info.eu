---
title: E Repeater verwalten
lead: Mell dech an der App als Admin un an änner d'Astellunge vun dengem Repeater iwwer de Funk, ouni bei en eropzeklammen. E puer Befeeler brauchen den USB-Kabel.
description: 'E MeshCore-Repeater vu wäitem astellen: als Admin an der App umellen, seng Astellungen iwwer de Mesh änneren, seng Auer stellen, a wat USB brauch. Mat der Firmware 1.19.0 iwwerpréift.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98bdd854'
  seeded: '2026-12-13'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '85de7254', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Dës Säit baséiert op der MeshCore-Firmware 1.19.0. D'Nimm vun de Menüen
kënnen tëscht den App-Versiounen e bësse variéieren.

En neie Repeater riichts du fir d'éischt iwwer USB an: säi Preset, säin Numm a
seng Passwierder. Wéi dat geet, steet am [Repeater-Guide](/repeater-guide/#config).
Soubal en um Mesh ass, verwalts du en vun iwwerall, wou de Mesh hikënnt.

## Als Admin umellen {#login}

1. Sich de Repeater an denge Kontakter a maach en op.
2. Mell dech mam Admin-Passwuert un. Äntwert en net, kuck
   [E Repeater erreechen](/support/reach-repeater/).
3. Maach seng Astellungen op, oder seng Kommandozeil, fir Befeeler anzetippen.

Op Android an iOS muss du an der App tëscht den Ufroen waarden. Dat fält ewech,
wann s du d'Fernverwaltung mat engem In-App-Kaf fräischaltes. An de Windows- a
macOS-Apps ass se fräigeschalt. Kuck [MeshCore-Apps](/apps/#cost).

## Wat s du ännere kanns {#settings}

Iwwer de Funk benotz du déi selwecht Befeeler wéi iwwer USB. Dës hei brauchs du
am meeschten:

| Wat | Befeel |
| --- | --- |
| Säin Numm | `set name <name>` |
| Seng Positioun | `set lat <degrees>` a `set lon <degrees>` |
| Seng Auer, no der Zäit vun dengem Handy | `clock sync` |
| Stonnen tëscht de Flood-Adverts | `set flood.advert.interval <hours>` |
| En elo ukënnegen | `advert` |
| Nei starten | `reboot` |

**Benotz d'Wäerter vun denger Géigend.** Deng Géigend huet vläicht e puer
Standardwäerter geännert, wéi d'Stonnen tëscht den Adverts. Ënner
[Recommandéiert Astellungen](/guides/settings/) fënns du se fir all Géigend,
mat de Befeeler zum Kopéieren. Den Deel
[Den Trafic niddreg halen](/guides/settings/#traffic) gëllt fir all Géigend.

**Stell d'Auer vun Zäit zu Zäit.** Ouni Auermodul verléiert e Repeater bei all
Stroumausfall d'Zäit. Mat `clock sync` stells du se no dengem Handy.

**Maach den Update iwwer de Funk.** Mat `start ota` starts du e Firmware-Update
op Boards, déi dat ënnerstëtzen. D'Schrëtt stinn am
[Repeater-Guide](/repeater-guide/#update).

## Wat USB brauch {#usb}

E puer Befeeler funktionéieren nëmmen iwwer USB, wéi `set freq` an de
Factory-Reset `erase`. Wann s du de Preset iwwer de Funk änners, kanns du och
d'Verbindung verléieren: de Repeater héiert dann däi Companion net méi. Änner
de Preset iwwer USB.

All Befeel, mat deem, wat en mécht, a sengem Startwäert, fënns du ënner
[CLI-Befeeler](/guides/cli/).
