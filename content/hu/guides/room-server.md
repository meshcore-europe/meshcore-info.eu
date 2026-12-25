---
title: Room server beállítása
lead: A room server a környéked üzenőfala. Aki épp hatótávon kívül volt, később belép, és megkapja a lemaradt bejegyzéseket.
description: 'MeshCore room server beállítása: flasheld, állítsd be az előbeállítást, a nevet és a jelszavakat, tedd olyan helyre, ahol a mesh eléri, és lépj be az alkalmazásból. A 1.19.0-s firmware alapján ellenőrizve.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '1a336daa'
  seeded: '2026-12-25'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', '7d2b6306', 'a2cac539', '78f9240f', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '1a58570e', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'e8cd46fa', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Ez az oldal a MeshCore 1.19.0-s firmware-ét követi.

Egy csatornaüzenetet csak azok kapnak meg, akik abban a pillanatban hatótávon
belül vannak. A room server megőrzi a bejegyzéseket. Amikor belépsz, elküldi
neked a lemaradtakat, legfeljebb az utolsó 32-t. Egy helyi csoport például
bejelentésekre és találkozók jegyzeteire használja.

## Amit előre tudnod kell {#limits}

- **A bejegyzéseket csak a memóriában tartja.** Egy újraindítás vagy áramszünet törli őket. Adj neki stabil áramellátást.
- **Alapból nem ismétel.** Ehhez tegyél egy [átjátszót](/repeater-guide/) külön lapra.
- **Egy bejegyzés legfeljebb 151 bájt lehet**, valamivel kevesebb, mint egy szöveges üzenet.

## 1. Flasheld {#flash}

Bármelyik panel megfelel az [eszközök oldaláról](/devices/), amelynél szerepel
a room server. Nyisd meg a [flashelőt](/firmware/flasher/), válaszd ki a
paneledet, majd a **Room server** lehetőséget.

A MeshCore firmware LoRa paneleken fut, Raspberry Pi számítógépen nem.
A forráskódban van room server változat a Raspberry Pi Pico W-hez is. Ez egy
kis mikrovezérlős panel.

## 2. Állítsd be USB-n {#setup}

Hagyd a lapot az USB-kábelen. Nyisd meg a [soros konzolt](/firmware/console/) Chrome, Edge vagy Opera böngészőben, és írd be ezeket a parancsokat:

| Mit | Parancs |
| --- | --- |
| A környéked előbeállítása | `set radio <freq>,<bw>,<sf>,<cr>` |
| A neve | `set name <name>` |
| Admin jelszó | `password <new password>` |
| Belépési jelszó | `set guest.password <password>` |
| A helye, nem kötelező | `set lat <lat>` és `set lon <lon>` |
| Újraindítás | `reboot` |

Az [Ajánlott beállítások](/guides/settings/) oldalon találod az előbeállítások
értékeit környékenként. A megfelelő előbeállítás nélkül a room server nem hallja a meshet.

**Változtasd meg az admin jelszót.** Kezdetben `password`, és aki ezzel lép be,
az admin lesz. Az 1.19-es verzió óta különbözni kell a belépési jelszótól.

**Válaszd ki a belépési jelszót.** A legtöbb build `hello` jelszóval indul; a `get
guest.password` megmutatja a tiédet. Aki ismeri, az olvashat és bejegyzést írhat.
Add meg azoknak, akiket a szobába vársz.

**Engedd, hogy mások jelszó nélkül olvassanak**, ha szeretnéd: a `set allow.read.only on`
bárkit beenged olvasni, de bejegyzést nem írhat. Alapból ki van kapcsolva, ezért a hibás jelszóra
nem jön válasz.

## 3. Helyezd el {#place}

Tedd olyan helyre, ahol a mesh egyik átjátszója hallja. 47 óránként küld egy
flood advertet, így mások felvehetik. Elhelyezés után írd be egyszer az
`advert` parancsot, hogy senkinek ne kelljen ennyit várnia.

## 4. Belépés az alkalmazásból {#login}

1. Keresd meg a room servert a kapcsolataid között. Akkor jelenik meg, amikor
   az advertje eljutott hozzád.
2. Nyisd meg, és lépj be a belépési jelszóval.
3. A lemaradt bejegyzések egyenként érkeznek meg. Bejegyzést úgy írsz, mint egy
   üzenetet egy csetben.

Az admin jelszóval a beállításaihoz is hozzáférsz. Ekkor rádión keresztül
kezeled, ugyanazokkal a parancsokkal, mint USB-n. Néhány parancs csak USB-n
működik, például a `set freq` és az `erase`.

A `room.post <text>` paranccsal maga a room server tesz közzé egy üzenetet,
például egy bejelentést.

Minden parancsot megtalálsz a [CLI-parancsok](/guides/cli/) oldalon, azzal
együtt, hogy mit csinál, és mi a kezdőértéke.
