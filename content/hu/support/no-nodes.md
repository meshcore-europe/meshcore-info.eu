---
title: Nem jelenik meg egy csomópont vagy kapcsolat sem
lead: A companion be van kapcsolva, az app csatlakozott, a kapcsolatlista mégis üres marad. Nézd át ezt a 4 dolgot, a legvalószínűbbel kezdve.
description: A MeshCore nem mutat csomópontot vagy kapcsolatot? Ellenőrizd a rádiós előbeállítást, küldj flood advertet, keress egy átjátszót hatótávon belül, és nézd meg az órát. A firmware 1.19.0 alapján ellenőrizve.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '269e2e62'
  seeded: '2026-12-25'
  fields: {title: 'f2065b3e', lead: 'c6cf143e', description: '9a6d88cf'}
  sections: ['83a99ea7', 'c9471222', '2697fe93', 'e7d1fd3c', '0e4e6163', 'eb515a45']
  blocks: ['83a99ea7', '55d07a06', '581cdc25', 'b48d4393', '7b901d1b', '2b8e3c89', '7b43ed6d', 'cdf7970e', '51486804', 'c545c4d1', 'd8fb9e38', 'ec98b4ee', '7a403f9b', '198356de', 'ed578a03']
---

Ez az oldal a MeshCore firmware 1.19.0 verzióját követi.

## 1. Ellenőrizd az előbeállításodat {#preset}

Két csomópont csak akkor hallja egymást, ha ugyanazt a frekvenciát, sávszélességet,
spreading factort és coding rate-et használja. Ezek együtt adják a rádiós előbeállítást.
Ha valamelyik eltér, a csomópontod semmit sem hall, akármilyen közel vannak a többiek.

Nézd meg a [környékedre vonatkozó beállításoknál](/guides/settings/), milyen előbeállítást
használnak nálatok, és állítsd be ugyanezt az appban. Az előbeállítás neve önmagában
nem elég: ellenőrizd a 4 értéket.

## 2. Küldj advertet {#advert}

Az advert az az üzenet, amellyel egy csomópont közli a mesh-sel a nevét és a kulcsát.
A companion az a csomópont, amelyről üzenetet küldesz. Csak akkor küld advertet,
ha megnyomod az advert gombot az appban. A flood advertet válaszd: az átjátszók
továbbadják, így a távolabbi csomópontok is megismernek, és a válaszaik visszajutnak hozzád.

Az átjátszók kérés nélkül is küldenek flood advertet, de alapból csak 47 óránként, és néhány tulajdonos kikapcsolja. A listád a csatlakozásod után 2 napig is üres maradhat. Ha hamarabb szeretnél látni egy átjátszót, kérd meg a tulajdonosát vagy a [helyi csoportodat](/community/), hogy küldjön advertet.

## 3. Keress egy elérhető átjátszót {#reach}

A companion nem ad tovább üzeneteket. Hatótávon belüli átjátszó nélkül csak
a közeli rádiókat hallod. Beltérben a falak csökkentik a hatótávot.

- Vidd ki a csomópontot a szabadba vagy egy magasan lévő ablakhoz, és küldj
  újra flood advertet.
- Keress a [térképeken](/map/) a közeledben lévő átjátszókat, vagy kérdezd meg
  a [helyi csoportodat](/community/), hol van a legközelebbi átjátszó.
- Ellenőrizd, hogy az antenna fel van-e csavarva. Ha a rádió antenna nélkül ad,
  tönkremehet.

## 4. Engedd, hogy az alkalmazás felvegye az új kapcsolatokat {#auto-add}

Az appban van egy beállítás, amellyel az app magától felveszi az új kapcsolatokat.
Ha ki van kapcsolva, a hallott csomópontok nem kerülnek a listádba. Az app
ráadásul csak az ugráskorlátján belüli csomópontokat veszi fel. Mindkettőt
az app beállításaiban ellenőrizheted.

## Ezt is nézd meg {#also}

**Egy kapcsolatnál napokkal ezelőtti „utoljára látva” időpont áll, pedig aktív.**
A 2 csomópont közül az egyiken rossz az idő. A companion a telefonodtól veszi
az időt. Az átjátszó vagy a room server a tulajdonosától kapja: távoli bejelentkezésnél
a `clock sync`, USB-n a `time` paranccsal.

**Még mindig semmi?** Kérdezd meg a [helyi csoportodat](/community/), vagy nézd meg
a többi [problémát](/support/).
