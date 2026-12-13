---
title: MeshCore aplikacije
lead: Pronađi MeshCore aplikaciju za svoj mobitel ili računalo. Službena aplikacija radi na Androidu, iOS-u, Windowsima, macOS-u i Linuxu te u pregledniku.
description: Koja MeshCore aplikacija radi na tvom mobitelu ili računalu. Službena aplikacija za Android, iOS, Windows, macOS, Linux i web, koliko košta te druge aplikacije poput KiekR. Provjereno na aplikaciji 1.52.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-12'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

Ova stranica opisuje službenu MeshCore aplikaciju 1.52.0, provjerenu 2. prosinca
2026., i MeshCore firmware 1.19.0.

Aplikacija komunicira s tvojim vlastitim radijem, *companionom*: to je čvor s kojeg šalješ poruke.
Bez companiona aplikacija nema preko čega slati. Na
[stranici s uređajima](/devices/) odaberi pločicu uz koju piše companion.

## Službena aplikacija {#official}

Službenu MeshCore aplikaciju izrađuje Liam Cottle. Ista aplikacija radi na svakoj
platformi. Na [meshcore.io](https://meshcore.io) naći ćeš poveznice na sve verzije.

| Platforma | Gdje je nabaviti |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android) ili APK sa [stranice za preuzimanje](https://files.liamcottle.net/MeshCore/) |
| iPhone i iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 ili noviji |
| Windows, macOS, Linux | [Stranica za preuzimanje](https://files.liamcottle.net/MeshCore/) |
| Preglednik | [app.meshcore.nz](https://app.meshcore.nz) u Chromeu ili Edgeu, ne trebaš ništa instalirati |

Mobitel se s tvojim companionom povezuje preko Bluetootha. Web aplikacija se povezuje
USB kabelom. Flashaj odgovarajući companion firmware: u
[flasheru](/firmware/flasher/) postoji jedan za Bluetooth i jedan za USB.
Uz [Prve korake](/get-started/) od nove pločice stižeš do prve poruke.

## Koliko košta {#cost}

Aplikacija je besplatna, a za slanje poruka ne trebaš ništa kupiti. Na Androidu i iOS-u
jedna kupnja unutar aplikacije uklanja čekanje kad preko radija upravljaš repetitorom ili room
serverom. U verzijama za Windows i macOS to je besplatno
otključano.

Službena aplikacija nije otvorenog koda. Firmware jest, pod MIT licencom.

## Druge aplikacije {#others}

Ove aplikacije izrađuju drugi autori. Svaka ima svoju stranicu s preuzimanjima i
podrškom. Sve komuniciraju s MeshCore companionom.

### Za slanje poruka {#messaging}

- [KiekR](https://kiekr.app/) je aplikacija za mobitel za slanje poruka. Usto crta
  kartu pokrivenosti i može ono što čuje slati analizatorima. U beta je fazi: za Android
  na Google Playu, za iPhone preko TestFlighta.
- [MeshCore Open](https://github.com/zjs81/meshcore-open) je aplikacija otvorenog koda
  za Android, iOS, Windows, macOS i Linux. Njezina web verzija radi samo preko USB-a.
- [MeshCore One](https://github.com/Avi0n/MeshCoreOne) je nativna aplikacija za
  iPhone, iPad i Mac.
- [mesh-client](https://github.com/Colorado-Mesh/mesh-client) je desktop
  aplikacija za macOS, Linux i Windows. Radi i s Meshtastic i
  Reticulum radijima.
- [mc-webui](https://github.com/MarekWo/mc-webui) dodaje web sučelje
  za meshcore-cli, pa poruke šalješ iz preglednika.

### Za jedan zadatak {#tasks}

- [Mesh-Hunter](https://mesh-hunter.eu/) bilježi svaki paket koji tvoj companion
  čuje, zajedno s tvojim GPS položajem. Pješice ili autom kreneš prema izvoru
  neželjenog prometa.
- [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  na Androidu crta kartu pokrivenosti dok hodaš ili voziš.
- [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) je offline aplikacija za
  timove za potragu i spašavanje, s porukama, glasom, slikama, kartama i dijeljenim
  lokacijama.
- [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) šalje i čita
  poruke iz naredbenog retka, preko Bluetootha, USB-a ili TCP-a.
- [Integracija za Home Assistant](https://github.com/meshcore-dev/meshcore-ha)
  povezuje tvoj companion s Home Assistantom, preko USB-a, Bluetootha ili TCP-a.

Na stranici [Projekti](/projects/) naći ćeš još alata koji se nadovezuju na MeshCore.

## Nešto ne radi? {#help}

Ako aplikacija ne pronalazi tvoj čvor ili uparivanje ne uspijeva, pogledaj
[aplikacija ne pronalazi ili ne zadržava tvoj čvor](/support/bluetooth/).
