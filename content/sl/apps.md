---
title: Aplikacije MeshCore
lead: Poišči aplikacijo MeshCore za svoj telefon ali računalnik. Uradna aplikacija deluje na Androidu, iOS, Windows, macOS in Linuxu ter v brskalniku.
description: Katera aplikacija MeshCore deluje na tvojem telefonu ali računalniku. Uradna aplikacija za Android, iOS, Windows, macOS, Linux in splet, koliko stane in druge aplikacije, kot je KiekR. Preverjeno z aplikacijo 1.52.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-12'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

Ta stran opisuje uradno aplikacijo MeshCore 1.52.0, preverjeno 2. decembra
2026, in vdelano programsko opremo MeshCore 1.19.0.

Aplikacija komunicira s tvojim radiem, ki se imenuje *companion*: to je
vozlišče, s katerega pošiljaš sporočila. Brez companiona aplikacija nima prek
česa pošiljati. Na [strani z napravami](/devices/) izberi ploščo, ki ima
navedeno vlogo companion.

## Uradna aplikacija {#official}

Uradno aplikacijo MeshCore izdeluje Liam Cottle. Ista aplikacija deluje na vseh
platformah. Na [meshcore.io](https://meshcore.io) najdeš povezave do vseh
različic.

| Platforma | Kje jo dobiš |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android) ali datoteka APK s [strani za prenos](https://files.liamcottle.net/MeshCore/) |
| iPhone in iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 ali novejši |
| Windows, macOS, Linux | [Stran za prenos](https://files.liamcottle.net/MeshCore/) |
| Brskalnik | [app.meshcore.nz](https://app.meshcore.nz) v Chromu ali Edgu, brez namestitve |

Telefon se s tvojim companionom poveže prek Bluetootha. Spletna aplikacija se
poveže prek kabla USB. Naloži ustrezno vdelano programsko opremo za companion:
[orodje za nalaganje](/firmware/flasher/) ponuja eno za Bluetooth in eno za USB.
Vodič [Prvi koraki](/get-started/) te vodi od nove plošče do prvega sporočila.

## Koliko stane {#cost}

Aplikacija je brezplačna, za sporočanje ti ni treba ničesar kupiti. Na Androidu
in iOS z enkratnim nakupom v aplikaciji odpraviš čakanje, ko prek radia
upravljaš repetitor ali sobni strežnik. V različicah za Windows in macOS je ta
možnost odklenjena brezplačno.

Uradna aplikacija ni odprtokodna. Vdelana programska oprema je odprtokodna, z
licenco MIT.

## Druge aplikacije {#others}

Te aplikacije izdelujejo drugi avtorji. Vsaka ima svojo stran s prenosi in
podporo. Vse komunicirajo s companionom MeshCore.

### Za pošiljanje sporočil {#messaging}

- [KiekR](https://kiekr.app/) je telefonska aplikacija za sporočanje. Riše tudi
  zemljevid pokritosti in lahko to, kar sliši, naloži v analizatorje. Je v
  preizkusni različici beta: za Android na Google Play, za iPhone prek TestFlighta.
- [MeshCore Open](https://github.com/zjs81/meshcore-open) je odprtokodna
  aplikacija za Android, iOS, Windows, macOS in Linux. Njena spletna različica
  deluje samo prek USB.
- [MeshCore One](https://github.com/Avi0n/MeshCoreOne) je izvorna aplikacija za
  iPhone, iPad in Mac.
- [mesh-client](https://github.com/Colorado-Mesh/mesh-client) je namizna
  aplikacija za macOS, Linux in Windows. Deluje tudi z radii Meshtastic in
  Reticulum.
- [mc-webui](https://github.com/MarekWo/mc-webui) meshcore-cli nadgradi s
  spletnim vmesnikom, zato lahko sporočila pošiljaš iz brskalnika.

### Za posamezno opravilo {#tasks}

- [Mesh-Hunter](https://mesh-hunter.eu/) beleži vsak paket, ki ga sliši tvoj
  companion, skupaj s tvojim položajem GPS. Peš ali z avtom se nato približaš
  viru neželenega prometa.
- [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  na Androidu riše zemljevid pokritosti, medtem ko hodiš ali voziš.
- [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) je aplikacija za ekipe
  za iskanje in reševanje, ki deluje brez povezave. Ponuja sporočila, glas,
  slike, zemljevide in deljenje lokacij.
- [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) pošilja in bere
  sporočila v ukazni vrstici, prek Bluetootha, USB ali TCP.
- [Integracija za Home Assistant](https://github.com/meshcore-dev/meshcore-ha)
  poveže tvoj companion s Home Assistantom, prek USB, Bluetootha ali TCP.

Na strani [Projekti](/projects/) najdeš še več orodij, ki temeljijo na MeshCore.

## Nekaj ne deluje? {#help}

Če aplikacija ne najde tvojega vozlišča ali seznanjanje ne uspe, preberi
[aplikacija ne najde ali ne obdrži tvojega vozlišča](/support/bluetooth/).
