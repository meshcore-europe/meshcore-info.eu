---
title: L-app ma ssibx in-node tiegħek jew ma żżommx il-konnessjoni
lead: 'L-app MeshCore ma tarax in-node tiegħek bil-Bluetooth, it-tqabbil ifalli, jew il-konnessjoni tibqa'' taqa''. L-ewwel iċċekkja l-firmware: din hija l-aktar kawża komuni.'
description: L-app MeshCore ma ssibx in-node tiegħek bil-Bluetooth? Iċċekkja l-firmware li fflexjajt, il-kodiċi tat-tqabbil, it-tqabbil il-qadim fuq it-telefon u r-rescue mode. Ivverifikat mal-firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Din il-paġna hija bbażata fuq il-firmware MeshCore 1.19.0.

## 1. Iċċekkja li l-bord għandu l-companion tal-Bluetooth {#firmware}

Il-firmware tal-companion għall-Bluetooth biss jikkomunika mal-app bil-Bluetooth.

- **Companion USB** jaħdem biss b'kejbil.
- **Repeater u room server** m'għandhom l-ebda Bluetooth. Tilħaqhom permezz
  tal-mesh mill-companion tiegħek, jew bl-USB fil-[console serjali](/firmware/console/).

Erġa' fflexja bil-[flasher](/firmware/flasher/) u agħżel il-companion għall-Bluetooth.

## 2. Il-kodiċi tat-tqabbil {#pin}

L-app titolbok PIN. Board bi skrin juri l-PIN fuq l-iskrin. Mingħajr skrin, il-PIN
default huwa `123456`.

## 3. It-tqabbil jibqa' jfalli {#pairing}

Jista' jkun li t-telefon tiegħek għadu jżomm tqabbil qadim, pereżempju wara li
fflexjajt il-board mill-ġdid. Neħħi n-node mis-settings tal-Bluetooth tat-telefon.
Itfi l-Bluetooth u ixegħlu mill-ġdid, u erġa' qabbel.

## 4. Il-konnessjoni tibqa' taqa' {#drops}

Żomm it-telefon qrib in-node. Fuq il-Heltec V3, l-antenna Bluetooth mibnija fih hija
żgħira u tilħaq ftit metri biss.

## 5. Xejn ma jgħin {#rescue}

**Xi boards għandhom buttuna għall-utent**, bħal xi boards RAK u l-Heltec T114.
Żommha magħfusa fl-ewwel 8 sekondi wara li jixgħel il-board. Imbagħad il-companion
jiftaħ rescue console bl-USB. Fil-console fuq
[flasher.meshcore.io](https://flasher.meshcore.io), `set pin <pin>` jagħti PIN
ġdid għall-Bluetooth u `erase` iħassar kollox mill-apparat.

**Ibda mill-ġdid.** Fil-flasher, ħassar il-flash u erġa' fflexja l-companion
għall-Bluetooth. Hekk tħassar ukoll iċ-ċavetta u l-kuntatti tiegħek. Jekk l-app
għadha tikkonnettja, l-ewwel esporta s-settings tiegħek, u wara importahom.

**Għadek imwaħħal?** Staqsi lill-[grupp lokali tiegħek](/community/), jew ara
l-[problemi](/support/) l-oħra.
