---
title: MeshCore aplikacije
lead: Pronađi MeshCore aplikaciju za svoj telefon ili računar. Zvanična aplikacija radi na Androidu, iOS-u, Windowsu, macOS-u i Linuxu, kao i u pregledaču.
description: Koja MeshCore aplikacija radi na tvom telefonu ili računaru. Zvanična aplikacija za Android, iOS, Windows, macOS, Linux i veb, koliko košta i druge aplikacije kao što je KiekR. Provereno na aplikaciji 1.52.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-12'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

Ova stranica opisuje zvaničnu MeshCore aplikaciju 1.52.0, proverenu 2. decembra
2026, i MeshCore firmver 1.19.0.

Aplikacija komunicira s tvojim radiom, *companion* uređajem: to je čvor s kog
šalješ poruke. Bez companion uređaja aplikacija nema preko čega da šalje.
Izaberi ploču na [stranici o uređajima](/devices/) uz koju piše companion.

## Zvanična aplikacija {#official}

Zvaničnu MeshCore aplikaciju pravi Liam Cottle. Ista aplikacija radi na svim
platformama. Na [meshcore.io](https://meshcore.io) naći ćeš linkove ka svim verzijama.

| Platforma | Gde da je nabaviš |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android) ili APK sa [stranice za preuzimanje](https://files.liamcottle.net/MeshCore/) |
| iPhone i iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 ili noviji |
| Windows, macOS, Linux | [Stranica za preuzimanje](https://files.liamcottle.net/MeshCore/) |
| Pregledač | [app.meshcore.nz](https://app.meshcore.nz) u Chromeu ili Edgeu, bez instalacije |

Telefon se povezuje s tvojim companion uređajem preko Bluetootha. Veb
aplikacija se povezuje preko USB kabla. Fleširaj odgovarajući companion
firmver: u [flasheru](/firmware/flasher/) postoji jedan za Bluetooth i jedan za USB.
Stranica [Prvi koraci](/get-started/) vodi te od nove ploče do prve poruke.

## Koliko košta {#cost}

Aplikacija je besplatna, a za slanje poruka ne moraš ništa da kupiš. Na
Androidu i iOS-u jedna kupovina u aplikaciji uklanja čekanje kada preko radija
upravljaš repetitorom ili room serverom. U verzijama za Windows i macOS ta
opcija je besplatno otključana.

Zvanična aplikacija nije otvorenog koda. Firmver jeste, pod MIT licencom.

## Druge aplikacije {#others}

Ove aplikacije prave drugi autori. Svaka ima svoju stranicu s preuzimanjima i
podrškom. Sve komuniciraju s MeshCore companion uređajem.

### Za slanje poruka {#messaging}

- [KiekR](https://kiekr.app/) je aplikacija za telefon za slanje poruka. Uz to
  mapira pokrivenost i može da otpremi ono što čuje na analizatore. Još je
  u beta fazi: za Android na Google Playu, za iPhone preko TestFlighta.
- [MeshCore Open](https://github.com/zjs81/meshcore-open) je aplikacija
  otvorenog koda za Android, iOS, Windows, macOS i Linux. Njena veb verzija
  radi samo preko USB-a.
- [MeshCore One](https://github.com/Avi0n/MeshCoreOne) je nativna aplikacija
  za iPhone, iPad i Mac.
- [mesh-client](https://github.com/Colorado-Mesh/mesh-client) je desktop
  aplikacija za macOS, Linux i Windows. Komunicira i s Meshtastic i
  Reticulum radio-uređajima.
- [mc-webui](https://github.com/MarekWo/mc-webui) postavlja veb interfejs na
  meshcore-cli, pa poruke šalješ iz pregledača.

### Za jedan zadatak {#tasks}

- [Mesh-Hunter](https://mesh-hunter.eu/) beleži svaki paket koji tvoj companion
  čuje, zajedno s tvojom GPS pozicijom. Tako pešice ili kolima ideš ka izvoru
  neželjenog saobraćaja.
- [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  mapira pokrivenost na Androidu dok hodaš ili voziš.
- [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) je oflajn aplikacija za
  timove za potragu i spasavanje, s porukama, glasom, slikama, mapama i
  deljenim lokacijama.
- [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) šalje i čita
  poruke iz komandne linije, preko Bluetootha, USB-a ili TCP-a.
- [Home Assistant integracija](https://github.com/meshcore-dev/meshcore-ha)
  povezuje tvoj companion s Home Assistantom, preko USB-a, Bluetootha ili TCP-a.

Na stranici [Projekti](/projects/) naći ćeš još alata zasnovanih na MeshCoreu.

## Nešto ne radi? {#help}

Ako aplikacija ne pronalazi tvoj čvor ili uparivanje ne uspeva, pogledaj
[aplikacija ne pronalazi ili ne zadržava tvoj čvor](/support/bluetooth/).
