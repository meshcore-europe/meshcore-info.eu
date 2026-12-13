---
title: A kulcsod cseréje
lead: A nyilvános kulcs a csomópontod identitása. Adhatsz egy átjátszónak szabad előtagú kulcsot, vagy átviheted a companion kulcsát egy új panelre.
description: 'Egy MeshCore csomópont nyilvános kulcsának cseréje: új kulcs beállítása egy átjátszón USB-n keresztül, kulcs importálása a companionba az alkalmazásból, és mi változik a kapcsolataidnál. A firmware 1.19.0 alapján ellenőrizve.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-13'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

Ez az oldal a MeshCore firmware 1.19.0 verzióját követi. A menük neve
alkalmazásverziónként kicsit eltérhet.

Minden csomópontnak van egy privát kulcsa és egy nyilvános kulcsa. Ezek
véletlenszerűen jönnek létre, amikor először flasheled. A nyilvános kulcs a
csomópont identitása: a kapcsolatok erről a kulcsról ismerik. Az útvonal a
kulcs első bájtjaival, az *előtaggal* nevezi meg az átjátszót.

**Az új kulcs a többiek szemében új csomópont.** Azok a kapcsolataid, akik a
régi kulcsot ismerték, többé nem érnek el. Ezután küldj egy flood advertet,
hogy újra felvehessenek.

## Kulcs készítése {#make}

A [Kulcs generálása](/guides/keygen/) oldalon a böngésződben készíthetsz
kulcsot, általad választott előtaggal. Olyat válassz, amelyet egyetlen
közeli átjátszó sem használ.

## Átjátszón vagy room serveren {#repeater}

USB-n keresztül, a [soros konzolban](/firmware/console/):

1. A `get prv.key` megmutatja a jelenlegi privát kulcsot. Tárold biztonságos helyen.
2. A `set prv.key <key>` beállítja az újat.
3. A `reboot` után lép életbe az új kulcs.

## A companionödön {#companion}

Mielőtt bármit módosítanál, exportáld a companion privát kulcsát az
alkalmazásban. Ezután importáld az új kulcsot az alkalmazás beállításaiban.

Ugyanezekkel a lépésekkel az identitásodat is átviheted egy új panelre:
exportáld a kulcsot a régi companionből, és importáld az újba. A kapcsolataid
ezután ugyanúgy elérnek, mint korábban.

## Tartsd biztonságban a kulcsod {#safe}

Aki ismeri a privát kulcsodat, a nevedben küldhet üzenetet. Ne oszd meg
senkivel, és ne kerüljön képernyőképre.
