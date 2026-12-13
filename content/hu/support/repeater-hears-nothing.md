---
title: Az átjátszód semmit sem hall
lead: Az átjátszód fut, de a listájában egyetlen közeli csomópont sem jelenik meg. Ellenőrizd az előbeállítást, a vételi erősítést, az antennát, a zajszintet és az interferenciát, ebben a sorrendben.
description: A MeshCore átjátszód semmit sem hall? Ellenőrizd a rádiós előbeállítását, a megemelt vételi erősítést, az antennát, a zajszintet és a frekvenciája közelében lévő interferenciát, mindegyikhez a parancsokkal. A firmware 1.19.0 alapján ellenőrizve.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-13'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

Ez az oldal a MeshCore firmware 1.19.0 verzióját követi. A parancsokat a
[soros konzolban](/firmware/console/) írd be USB-n keresztül, vagy távoli
bejelentkezéssel a companion eszközödről. Az egyes parancsokat a
[CLI-parancsok](/guides/cli/) oldal magyarázza el.

## 1. Nézd meg, mit hall {#check}

A `neighbors` kilistázza azokat az átjátszókat, amelyeket közvetlenül hallott,
az utolsó 8 advertjük alapján. A `stats-radio` (csak USB-n) megmutatja a
zajszintet, az utolsó jelerősséget és a vételi hibákat.

## 2. Az előbeállítás megfelel a környékednek {#preset}

```
get radio
```

A 4 értéknek (frekvencia, sávszélesség, szórási tényező és kódolási arány)
egyeznie kell a [környékedre vonatkozó beállításokban](/guides/settings/)
megadott előbeállítással. Ha egy is eltér, az átjátszó semmit sem hall.

## 3. A megemelt vételi erősítés be van kapcsolva {#rxgain}

```
get radio.rxgain
```

Az eredménynek `on`-nak kell lennie. Ha az átjátszót a flash törlése nélkül
frissítetted 1.14.1-re vagy újabbra, az értéke `off` lehet. Kapcsold be a
`set radio.rxgain on` paranccsal.

## 4. Az antenna {#antenna}

Ellenőrizd, hogy az antenna szorosan fel van-e csavarva, és 868 MHz-re
készült-e. Nézd meg azt is, hogy a kábele nincs-e összenyomva vagy nedves. Az
[antennás útmutató](/guides/antenna/) a csatlakozókról és a kábelveszteségről
is szól.

## 5. Olvasd le a zajszintet {#noise}

A `stats-radio` dBm-ben mutatja a zajszintet: azt a rádiózajt, amelyet az
átjátszód hall, amikor senki sem ad. Minél alacsonyabb, annál csendesebb. 2026.
december 2-án a [MeshCore Analyzer](https://meshcore-analyzer.eu/#observers)
1543 megfigyelőjének fele -109 dBm-et vagy kevesebbet mért. A legcsendesebb
negyed -115-öt vagy kevesebbet, a legzajosabb tized -91-et vagy többet mért.

- **-110 vagy alacsonyabb:** csendes helyszín. Ha az átjátszó így is semmit sem
  hall, a hiba oka a 2–4. lépésben van.
- **-100 felett:** az átjátszód félig süket. Minden -110 feletti dB azt
  jelenti, hogy egy csomópontnak egy dB-lel erősebb jel kell az eléréséhez.
  Így lemarad azokról a gyenge csomópontokról, amelyeket egy csendes átjátszó
  hall. Keress erős adót az antenna közelében, például mobilhálózati árbocot
  ugyanazon a tetőn. Utána próbáld ki a 6. lépést, és ha az nem segít,
  egy szűrőt.

**Válaszd ki a szűrőt.** A rádió és az antenna közé tett szűrő átengedi a
sávodat, és blokkolja a többit. Kis teljesítményű csomóponthoz elég egy kis SAW
szűrő. Mobilhálózati antennákat hordozó árbocon, vagy a SAW szűrő névleges
teljesítménye felett üregrezonátoros szűrőt használj: kevesebb a vesztesége, és
több wattot is elvisel. Az [antennás útmutató](/guides/antenna/#filters)
összehasonlítja a kettőt, és leírja, mit kell ellenőrizned az adatlapon.

Ha az átjátszód megfigyelő is, a MeshCore Analyzeren lévő oldalán óránkénti
bontásban láthatod a zajszintjét. Ha a zajszint meghatározott órákban ugrik
meg, az egy olyan adóra utal, amely ezekben az órákban működik.

## 6. Az interferencia megsüketíti a rádiót {#agc}

Egy erős adó az átjátszód frekvenciája közelében süketté teheti a rádióját a
gyenge jelekre. Segít, ha néhány másodpercenként alaphelyzetbe állítod a rádió
erősítésszabályozását:

```
set agc.reset.interval 4
```

Az érték másodpercben értendő, és lefelé kerekül 4 többszörösére. A `0`
kikapcsolja, és ez az alapértelmezett.

**Még mindig elakadtál?** Kérdezd meg a [helyi csoportodat](/community/), vagy
nézd meg a többi [problémát](/support/).
