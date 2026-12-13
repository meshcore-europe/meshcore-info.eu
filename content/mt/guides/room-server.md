---
title: Waqqaf room server
lead: Room server huwa bord tal-messaġġi għaż-żona tiegħek. Min kien barra l-firxa jidħol aktar tard u jirċievi l-posts li tilef.
description: 'Waqqaf room server ta'' MeshCore: ikkargalu l-firmware, issettja l-preset, l-isem u l-passwords, poġġih fejn jilħqu l-mesh, u idħol mill-app. Ivverifikat mal-firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'e6b089dc'
  seeded: '2026-12-13'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', 'd5a2ba81', 'a2cac539', 'd9f101ec', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '7e664843', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'ab1e7d03', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Din il-paġna ssegwi l-firmware ta' MeshCore 1.19.0.

Messaġġ f'kanal jasal biss għand min ikun fil-firxa f'dak il-mument. Room
server iżomm il-posts. Meta tidħol, jibgħatlek dawk li tlift, sa l-aħħar 32.
Grupp lokali juża wieħed għall-avviżi u n-noti tal-laqgħat.

## X'għandek tkun taf l-ewwel {#limits}

- **Iżomm il-posts fil-memorja biss.** Restart jew qtugħ tad-dawl iħassruhom.
  Qabbdu ma' provvista tal-elettriku stabbli.
- **Ma jirrepetix.** Għal dan, poġġi [repeater](/repeater-guide/) fuq bord
  separat.
- **Post jesa' sa 151 byte**, ftit inqas minn messaġġ tat-test.

## 1. Ikkarga l-firmware {#flash}

Kull bord fil-[paġna tal-apparati](/devices/) li jniżżel room server jaħdem.
Iftaħ il-[flasher](/firmware/flasher/), agħżel il-bord tiegħek, imbagħad agħżel
**Room server**.

Il-firmware ta' MeshCore jaħdem fuq bordijiet LoRa, mhux fuq kompjuter
Raspberry Pi. Is-sors tiegħu għandu verżjoni room server għar-Raspberry Pi
Pico W, bord żgħir b'mikrokontrollur.

## 2. Issettjah bl-USB {#setup}

Żomm il-bord imqabbad mal-kejbil USB. Iftaħ il-[console serjali](/firmware/console/)
f'Chrome jew Edge, u ikteb dawn il-kmandi:

| Xiex | Kmand |
| --- | --- |
| Il-preset taż-żona tiegħek | `set radio <freq>,<bw>,<sf>,<cr>` |
| L-isem tiegħu | `set name <name>` |
| Il-password tal-admin | `password <new password>` |
| Il-password biex tidħol | `set guest.password <password>` |
| Il-pożizzjoni tiegħu, mhux obbligatorja | `set lat <lat>` u `set lon <lon>` |
| Restart | `reboot` |

Il-paġna [Settings rakkomandati](/guides/settings/) telenka l-valuri tal-preset għal kull żona.
Mingħajr il-preset it-tajjeb, ir-room server ma jismax il-mesh.

**Ibdel il-password tal-admin.** Tibda bħala `password`, u kull min jidħol
biha jsir admin. Minn 1.19 'il quddiem, trid tkun differenti mill-password biex
tidħol.

**Agħżel il-password biex tidħol.** Ħafna builds jibdew b'`hello`; `get
guest.password` turik tiegħek. Kull min jafha jista' jaqra u jippowstja. Aqsamha
man-nies li trid fir-room.

**Ħalli lil oħrajn jaqraw mingħajr password**, jekk trid: `set allow.read.only on`
idaħħal lil kulħadd biex jaqra, iżda mhux biex jippowstja. Mill-bidu jkun mitfi, allura password
ħażina ma tirċievi l-ebda tweġiba.

## 3. Poġġih {#place}

Poġġih fejn repeater tal-mesh jismgħu. Jibgħat flood advert kull 47 siegħa,
biex oħrajn ikunu jistgħu jżiduh. Ikteb `advert` darba wara li tpoġġih, biex
ħadd ma jkollu jistenna daqshekk.

## 4. Idħol mill-app {#login}

1. Sib ir-room server fil-kuntatti tiegħek. Jidher wara li jaslek l-advert
   tiegħu.
2. Iftħu u idħol bil-password biex tidħol.
3. Il-posts li tlift jaslu wieħed wieħed. Ikteb post bħal messaġġ
   f'chat.

Bil-password tal-admin ikollok aċċess ukoll għas-settings tiegħu. Imbagħad
tamministrah bir-radju, bl-istess kmandi bħal bl-USB. Xi kmandi jaħdmu bl-USB
biss, bħal `set freq` u `erase`.

B'`room.post <text>` tippubblika messaġġ f'isem ir-room server innifsu, per
eżempju avviż.

Kull kmand, b'dak li jagħmel u l-valur li jibda bih, issibu f'[Kmandi CLI](/guides/cli/).
