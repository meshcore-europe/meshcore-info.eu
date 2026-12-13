---
title: Privát üzenet küldése
lead: 'Nyisd meg a kapcsolatot, és írj. Az üzenetet csak az a személy olvashatja el: végpontok között titkosított, és az app megmutatja, mikor érkezett meg.'
description: 'Privát (közvetlen) MeshCore-üzenet küldése: nyisd meg a kapcsolatot és írj, nézd meg, mikor érkezett meg, és mit tegyél, ha nem érkezik meg. A firmware 1.19.0 alapján ellenőrizve.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '84f28bf0'
  seeded: '2026-12-13'
  fields: {title: '06d6ad69', lead: '9694b25d', description: 'e8dd93f7'}
  sections: ['4540cad4', 'd3d493b0', '8bcdfc98', 'c26b7b75']
  blocks: ['587fe5be', 'e469a54c', '793b71d0', 'cdc84c48', '954af594', '32fca9b3', 'ddd00071', '35ba6c14', '71af397b', '0bc49614', '0dcfcae6']
---

Ez az oldal a MeshCore firmware 1.19.0 verzióját követi. A menük neve
appverziónként kicsit eltérhet.

A privát üzenet, más néven közvetlen üzenet, egyetlen kapcsolatnak szól. A
csatornaüzenetet mindenki megkapja, akinél megvan a csatorna.

## Küldés {#send}

1. Mindkettőtöknek fel kell vennie a másikat kapcsolatként. Lásd:
   [kapcsolat hozzáadása](/support/add-contact/).
2. Nyisd meg a kapcsolatot az appban, és írd be az üzenetedet.
3. Küldd el. Az app jelöli az üzenetet, amikor a másik fél visszaigazolja, hogy megérkezett.

Csak ez a kapcsolat olvashatja el: az üzenet végpontok között titkosított. Az
útközbeni átjátszók továbbadják, de nem olvassák el.

## Hogyan találja meg az utat {#route}

Egy kapcsolatnak küldött első üzeneted flood módon terjed: minden átjátszó,
amely hallja, továbbadja. A visszaigazolás magával hozza az útvonalat, amelyen
az üzenet ment. A következő üzeneteid ezt az útvonalat követik, és csak a rajta
lévő átjátszók adnak.

Ha az útvonal megszakad, az app újra elküldi az üzenetet, az utolsó
próbálkozást pedig alapértelmezetten flood módon küldi. Ezután egy új útvonal
lép a régi helyére. Az adott kapcsolat útvonalát te magad is visszaállíthatod
az appban.

## Nem érkezik meg {#fails}

Ha egy üzenetre nem jön visszaigazolás, akkor nem jutott el a másik félhez,
vagy a visszaigazolás veszett el a visszaúton. Az okokat, a legvalószínűbbel
kezdve, itt találod: [nem érkeznek meg az üzenetek](/support/messages/#direct).

Következő lépés: [átjátszó elérése](/support/reach-repeater/).
