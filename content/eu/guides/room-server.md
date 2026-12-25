---
title: Room server bat konfiguratu
lead: Room server bat zure inguruko iragarki-taula da. Irismenetik kanpo zeudenek geroago saioa hasten dute eta galdutako mezuak jasotzen dituzte.
description: 'MeshCore room server bat konfiguratu: flasheatu, ezarri preseta, izena eta pasahitzak, jarri mesh sareak entzuten duen lekuan eta hasi saioa aplikaziotik. 1.19.0 firmwarearekin egiaztatua.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '1a336daa'
  seeded: '2026-12-25'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', '7d2b6306', 'a2cac539', '78f9240f', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '1a58570e', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'e8cd46fa', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Orri honek MeshCore 1.19.0 firmwarea hartzen du oinarri.

Kanal bateko mezua une horretan irismenean daudenengana bakarrik iristen da.
Room server batek mezuak gordetzen ditu. Saioa hasten duzunean, galdutakoak
bidaltzen dizkizu, gehienez azken 32ak. Talde lokal batek iragarpenetarako eta
bileren oharretarako erabiltzen du.

## Lehenik jakin beharrekoak {#limits}

- **Argitalpenak memorian bakarrik gordetzen ditu.** Berrabiarazte batek edo argindar-eten batek ezabatu egiten ditu. Eman elikadura egonkorra.
- **Lehenespenez ez du errepikatzen.** Horretarako, jarri [errepikagailu](/repeater-guide/) bat beste plaka batean.
- **Argitalpen batek 151 byte arte har ditzake**, testu-mezu batek baino apur bat gutxiago.

## 1. Flasheatu {#flash}

[Gailuen orrian](/devices/) room server aipatzen duen edozein plakak balio du.
Ireki [flasherra](/firmware/flasher/), aukeratu zure plaka eta hautatu
**Room server**.

MeshCore firmwarea LoRa plaketan dabil, ez Raspberry Pi ordenagailu batean.
Iturburu-kodean room server bertsio bat dago Raspberry Pi Pico W
mikrokontrolagailu-plaka txikiarentzat.

## 2. Konfiguratu USB bidez {#setup}

Utzi plaka USB kableari konektatuta. Ireki [serie-kontsola](/firmware/console/) Chrome, Edge edo Opera nabigatzailean eta idatzi komando hauek:

| Zer | Komandoa |
| --- | --- |
| Zure eremuko preseta | `set radio <freq>,<bw>,<sf>,<cr>` |
| Haren izena | `set name <name>` |
| Administratzaile-pasahitza | `password <new password>` |
| Sartzeko pasahitza | `set guest.password <password>` |
| Haren kokapena, aukerakoa | `set lat <lat>` eta `set lon <lon>` |
| Berrabiarazi | `reboot` |

[Gomendatutako ezarpenak](/guides/settings/) orrian eremu bakoitzeko preset-balioak daude.
Preset zuzenik gabe, room serverrak ez du mesh sarea entzuten.

**Aldatu administratzaile-pasahitza.** Hasieran `password` da. Harekin saioa hasten
duen edonor administratzaile bihurtzen da. 1.19 bertsiotik aurrera, sartzeko
pasahitzaz bestelakoa izan behar du.

**Aukeratu sartzeko pasahitza.** Bertsio gehienek `hello` dute hasieran. `get
guest.password` komandoak zurea erakusten du. Hura dakien edonork irakurri eta
idatz dezake. Partekatu gelan nahi dituzun pertsonekin.

**Utzi besteei pasahitzik gabe irakurtzen**, nahi baduzu. `set allow.read.only on`
komandoarekin edonor sar daiteke irakurtzera, baina ez idaztera. Lehenespenez
desaktibatuta dago, beraz pasahitz okerrak ez du erantzunik jasotzen.

## 3. Jarri lekuan {#place}

Jarri mesh sareko errepikagailu batek entzuten duen lekuan. 47 orduan behin
flood iragarki bat bidaltzen du, besteek gehitu ahal izateko. Kokatu ondoren,
idatzi `advert` behin, inork hainbeste itxaron behar ez dezan.

## 4. Hasi saioa aplikaziotik {#login}

1. Bilatu room serverra zure kontaktuetan. Haren iragarkia iritsi zaizunean
   agertzen da.
2. Ireki eta hasi saioa sartzeko pasahitzarekin.
3. Galdutako mezuak banan-banan iristen dira. Idatzi mezuak txat batean
   bezala.

Administratzaile-pasahitzarekin haren ezarpenetara ere sar zaitezke. Orduan
irrati bidez kudeatzen duzu, USB bidezko komando berberekin. Komando batzuk
USB bidez bakarrik dabiltza, hala nola `set freq` eta `erase`.

`room.post <text>` komandoarekin room serverraren beraren izenean argitaratzen
duzu mezu bat, adibidez iragarpen bat.

Komando guztiak [CLI komandoak](/guides/cli/) orrian daude, bakoitzak zer egiten
duen eta hasieran zein balio duen.
