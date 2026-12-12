---
title: MeshCore-apper
lead: Finn MeshCore-appen til telefonen eller datamaskinen din. Den offisielle appen kjører på Android, iOS, Windows, macOS og Linux, og i nettleseren.
description: Hvilken MeshCore-app som kjører på telefonen eller datamaskinen din. Den offisielle appen for Android, iOS, Windows, macOS, Linux og nett, hva den koster, og andre apper som KiekR. Kontrollert mot app 1.52.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-12'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

Denne siden gjelder den offisielle MeshCore-appen 1.52.0, kontrollert 2. desember
2026, og MeshCore-firmware 1.19.0.

Appen kommuniserer med din egen radio, *companion*: noden du sender meldinger fra.
Uten en companion har appen ingenting å sende via. Velg et kort på
[enhetssiden](/devices/) som er oppført med companion.

## Den offisielle appen {#official}

Liam Cottle lager den offisielle MeshCore-appen. Den samme appen kjører på alle
plattformer. På [meshcore.io](https://meshcore.io) finner du lenker til alle versjonene.

| Plattform | Hvor du får den |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android), eller APK-filen fra [nedlastingssiden](https://files.liamcottle.net/MeshCore/) |
| iPhone og iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 eller nyere |
| Windows, macOS, Linux | [Nedlastingssiden](https://files.liamcottle.net/MeshCore/) |
| Nettleser | [app.meshcore.nz](https://app.meshcore.nz) i Chrome eller Edge, ingenting å installere |

En telefon kobler seg til companion-noden din via Bluetooth. Nettappen kobler seg til
via en USB-kabel. Flash companion-firmwaren som passer: i
[flasheren](/firmware/flasher/) finner du én for Bluetooth og én for USB.
[Kom i gang](/get-started/) tar deg fra et nytt kort til din første melding.

## Hva det koster {#cost}

Appen er gratis, og du trenger ikke kjøpe noe for å sende meldinger. På Android og iOS
fjerner ett kjøp i appen ventetiden når du administrerer en repeater eller room
server over radioen. I Windows- og macOS-versjonene er dette låst opp
gratis.

Den offisielle appen har ikke åpen kildekode. Firmwaren har det, under MIT-lisensen.

## Andre apper {#others}

Andre utviklere lager disse appene. Hver av dem har sin egen side med nedlastinger og
brukerstøtte. Alle kommuniserer med en MeshCore-companion.

### For å sende meldinger {#messaging}

- [KiekR](https://kiekr.app/) er en telefonapp for meldinger. Den kartlegger også
  dekning og kan laste opp det den hører til analyseverktøy. Den er i beta: Android
  på Google Play, iPhone via TestFlight.
- [MeshCore Open](https://github.com/zjs81/meshcore-open) er en app med åpen kildekode
  for Android, iOS, Windows, macOS og Linux. Nettversjonen fungerer bare via
  USB.
- [MeshCore One](https://github.com/Avi0n/MeshCoreOne) er en native app for
  iPhone, iPad og Mac.
- [mesh-client](https://github.com/Colorado-Mesh/mesh-client) er en skrivebordsapp
  for macOS, Linux og Windows. Den kommuniserer også med Meshtastic- og
  Reticulum-radioer.
- [mc-webui](https://github.com/MarekWo/mc-webui) legger et nettgrensesnitt
  oppå meshcore-cli, så du kan sende meldinger fra en nettleser.

### For én bestemt oppgave {#tasks}

- [Mesh-Hunter](https://mesh-hunter.eu/) logger hver pakke companion-noden din
  hører, sammen med GPS-posisjonen din. Du går eller kjører mot kilden til
  uønsket trafikk.
- [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  kartlegger dekning på Android mens du går eller kjører.
- [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) er en offline-app for
  lete- og redningsmannskaper, med meldinger, tale, bilder, kart og delte
  posisjoner.
- Med [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) sender og leser du
  meldinger fra kommandolinjen, via Bluetooth, USB eller TCP.
- [Home Assistant-integrasjonen](https://github.com/meshcore-dev/meshcore-ha)
  kobler companion-noden din til Home Assistant, via USB, Bluetooth eller TCP.

Under [Prosjekter](/projects/) finner du flere verktøy som bygger på MeshCore.

## Fungerer noe ikke? {#help}

Appen finner ikke noden din, eller paringen mislykkes: se
[appen finner ikke noden din eller mister den](/support/bluetooth/).
