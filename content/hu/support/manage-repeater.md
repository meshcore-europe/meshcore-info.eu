---
title: Átjátszó kezelése
lead: Jelentkezz be adminként az appból, és rádión keresztül módosítsd az átjátszód beállításait, anélkül hogy felmásznál hozzá. Néhány parancshoz USB-kábel kell.
description: 'MeshCore átjátszó távoli beállítása: bejelentkezés adminként az appból, a beállítások módosítása a meshen át, az óra beállítása, és ami USB-t igényel. A 1.19.0-s firmware alapján ellenőrizve.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98bdd854'
  seeded: '2026-12-13'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '85de7254', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Ez az oldal a MeshCore 1.19.0-s firmware-ét követi. A menük neve app-verziónként
kissé eltérhet.

Egy új átjátszót először USB-n keresztül állítasz be: az előbeállítását, a nevét
és a jelszavait. Ennek módját az [átjátszó-útmutató](/repeater-guide/#config)
mutatja be. Ha már a meshen van, bárhonnan kezelheted, ahová a mesh elér.

## Bejelentkezés adminként {#login}

1. Keresd meg az átjátszót a kapcsolataid között, és nyisd meg.
2. Jelentkezz be az admin jelszóval. Ha nem válaszol, nézd meg az
   [átjátszó elérése](/support/reach-repeater/) oldalt.
3. Nyisd meg a beállításait, vagy a parancssorát, ha parancsokat akarsz beírni.

Androidon és iOS-en az app várakoztat a kérések között, hacsak nem oldod fel
a távoli kezelést egy alkalmazáson belüli vásárlással. A Windows és macOS appban
ez eleve fel van oldva. Lásd: [MeshCore appok](/apps/#cost).

## Mit módosíthatsz {#settings}

Rádión keresztül ugyanazokat a parancsokat használod, mint USB-n. Ezekre lesz
a leggyakrabban szükséged:

| Mit | Parancs |
| --- | --- |
| A nevét | `set name <name>` |
| A helyzetét | `set lat <degrees>` és `set lon <degrees>` |
| Az óráját, a telefonod ideje alapján | `clock sync` |
| A flood advertek közti órák száma | `set flood.advert.interval <hours>` |
| Azonnali bejelentés | `advert` |
| Újraindítás | `reboot` |

**Használd a környéked értékeit.** Előfordulhat, hogy a környékeden módosítottak
néhány alapértéket, például az advertek közti órák számát. Az
[ajánlott beállítások](/guides/settings/) oldal környékenként sorolja fel őket,
a bemásolható parancsokkal együtt. A
[forgalom csökkentéséről](/guides/settings/#traffic) szóló része minden környékre
érvényes.

**Időnként állítsd be az órát.** Óramodul nélkül az átjátszó minden
áramszünetnél elveszíti az időt. A `clock sync` paranccsal a telefonodról
állítod be.

**Frissítsd rádión keresztül.** A `start ota` paranccsal firmware-frissítést
indítasz az ezt támogató lapokon. A lépéseket az
[átjátszó-útmutató](/repeater-guide/#update) írja le.

## Ami USB-t igényel {#usb}

Néhány parancs csak USB-n működik, például a `set freq` és az `erase` (gyári
visszaállítás). Ha rádión keresztül váltasz előbeállítást, azzal ki is
zárhatod magad: az átjátszó ezután már nem hallja a companionodat. Az
előbeállítást USB-n keresztül váltsd.

Az összes parancs a [CLI-parancsok](/guides/cli/) oldalon található, a
hatásával és a kezdőértékével együtt.
