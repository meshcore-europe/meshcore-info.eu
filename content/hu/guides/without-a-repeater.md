---
title: Csoportos üzenetküldés átjátszó nélkül
lead: Túrán, hajón vagy egy fesztivál területén lehet, hogy egy átjátszó sem ér el. A csomópontjaid közvetlen hatótávon belül így is hallják egymást, egy magaddal hozott átjátszóval pedig messzebbre jutsz.
description: 'Használd a MeshCore-t csoportban ott, ahol egy átjátszó sem ér el: küldj üzenetet közvetlen hatótávon belül, vigyél saját átjátszót, vagy használd a Repeat Mode-ot a 869.495 MHz-en. A firmware 1.19.0 alapján ellenőrizve.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-13'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Ez az oldal a MeshCore firmware 1.19.0 verzióját követi.

## Közvetlen hatótávon belül {#direct}

A companion eszközök (azok a csomópontok, amelyekről üzenetet küldesz) átjátszó
nélkül is hallják egymást, ha közvetlen hatótávon belül vannak. Ehhez semmi
másra nincs szükséged.

- Mindenki ugyanazt az előbeállítást használja.
- Közvetlen üzenethez mindkettőtöknek kapcsolatként kell felvennie a másikat.
  Küldj egy advertet. Hatótávon belül egy nulla ugrásos advert is elég.
- Az egész csoporthoz használj egy privát csatornát közös kulccsal, vagy
  egy hashtag csatornát.

A falak, a dombok és az emberek teste csökkentik a hatótávot.

## Vigyél átjátszót {#repeater}

Az átjátszó olyan csomópont, amely továbbadja az üzeneteket. A legjobban úgy
jutsz messzebbre, ha magad viszel egyet. A [flasherben](/firmware/flasher/)
telepíts átjátszó firmware-t egy panelre. Utána add meg neki az
előbeállításodat, egy nevet és egy új admin jelszót. A lépéseket az
[átjátszó-útmutatóban](/repeater-guide/#config) találod.

Tedd minél magasabbra: egy sátorrúdra, egy árbocra vagy egy
dombra. Áramot egy powerbankról vagy egy akkumulátorról kap.

A saját csomópontjaid megtartják a szokásos beállításaikat. Amint a mesh
valamelyik átjátszója a közelben van, újra a mesh-en vagy.

- **Régió.** Egy új átjátszó régió nélkül adja tovább az
  üzeneteket. Valakinek az appja régióval küld, alapértelmezett régióként
  vagy a csatornán? Akkor vedd fel ezt a régiót az átjátszóra, vagy töröld az
  appban.
- **Adási idő.** Írd be: `set dutycycle 10`. Az átjátszó 50%-ról indul, Európában
  pedig ebben a sávban 10% a határ.

Ha az átjátszó mozog, a csomópontjaid által megtanult útvonalak érvényüket
vesztik. Az appban állítsd vissza a kapcsolathoz vezető útvonalat, vagy
használj csatornát.

A [room server](/guides/room-server/) megőrzi az utolsó 32 bejegyzést azoknak,
akik hatótávon kívül voltak. Alapból nem ad tovább üzeneteket.

## Repeat Mode {#repeat-mode}

Ha bekapcsolod a Repeat Mode-ot, a companion is továbbadja az üzeneteket. Az
1.13-as firmware óta létezik, és csak 3 frekvencián működik: 433.000, 869.495 és
918.000 MHz. Európában csak a 869.495 MHz megfelelő. A 433.000 kicsivel az
engedélymentes sáv alatt van, a 918-ra pedig Európa nagy részén nagyon szigorú
korlát vonatkozik.

A korlátai miatt csak végső megoldásként használd:

- **Kilépsz a mesh-ből.** Egyetlen európai előbeállítás sem használja a
  869.495 MHz-et. A csoportban mindenki ugyanarra a 4 rádiós értékre vált át,
  utána pedig vissza.
- **62.5 vagy 125 kHz sávszélességet használj.** A 250 kHz túllóg a sáv
  szélén, amely 869.4-től 869.65 MHz-ig tart.
- **Legalább egy csomóponton legyen bekapcsolva a Repeat Mode.**
- **Maradjon kicsi a csoport.** A firmware nem korlátozza, milyen messzire
  jut tovább egy üzenet.
- **Keveset küldj.** A törvényes határ az idő 10%-a, a companion viszont csak
  50%-nál állít meg.

## Próbáld ki otthon {#test}

Mindent állíts be, mielőtt elindulsz. Menj távolabb a többiektől, és nézd
meg, hol szűnnek meg az üzenetek. Töltsd fel az összes csomópontot, és vigyél
tartalék akkumulátort.

## Vészhelyzetek {#emergencies}

Ne számíts arra, hogy a MeshCore-ral segítséget tudsz hívni: lehet, hogy senki
sincs hatótávon belül, és senkinek sem kötelező figyelnie. A hegyekben vigyél
magaddal személyi vészjeladót (PLB). Tengeren vigyél PLB-t és VHF rádiót.
