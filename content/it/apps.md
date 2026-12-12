---
title: App per MeshCore
lead: Trova l'app MeshCore per il tuo telefono o computer. L'app ufficiale funziona su Android, iOS, Windows, macOS e Linux, e anche nel browser.
description: Quale app MeshCore funziona sul tuo telefono o computer. L'app ufficiale per Android, iOS, Windows, macOS, Linux e web, quanto costa, e altre app come KiekR. Verificato con l'app 1.52.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-12'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

Questa pagina si basa sull'app ufficiale MeshCore 1.52.0, verificata il 2
dicembre 2026, e sul firmware MeshCore 1.19.0.

L'app comunica con la tua radio, il *companion*: il nodo da cui invii i
messaggi. Senza un companion, l'app non ha niente con cui trasmettere. Scegli
una scheda indicata come companion nella [pagina dei dispositivi](/devices/).

## L'app ufficiale {#official}

Liam Cottle sviluppa l'app ufficiale MeshCore. La stessa app funziona su ogni
piattaforma. Su [meshcore.io](https://meshcore.io) trovi i link a tutte le versioni.

| Piattaforma | Dove trovarla |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android), oppure l'APK dalla [pagina di download](https://files.liamcottle.net/MeshCore/) |
| iPhone e iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 o successivo |
| Windows, macOS, Linux | [La pagina di download](https://files.liamcottle.net/MeshCore/) |
| Browser | [app.meshcore.nz](https://app.meshcore.nz) in Chrome o Edge, senza installare nulla |

Il telefono si collega al companion via Bluetooth. La web app si collega con
un cavo USB. Installa il firmware companion adatto: nel
[flasher](/firmware/flasher/) ne trovi uno per Bluetooth e uno per USB.
La guida [Per iniziare](/get-started/) ti accompagna da una scheda nuova al
primo messaggio.

## Quanto costa {#cost}

L'app è gratuita e per inviare messaggi non devi comprare nulla. Su Android e
iOS, un acquisto in-app elimina l'attesa quando gestisci un ripetitore o un
room server via radio. Nelle versioni per Windows e macOS questa funzione è
già sbloccata gratis.

L'app ufficiale non è open source. Il firmware sì, con licenza MIT.

## Altre app {#others}

Altri sviluppatori realizzano queste app. Ognuna ha la sua pagina con i
download e il supporto. Tutte comunicano con un companion MeshCore.

### Per inviare messaggi {#messaging}

- [KiekR](https://kiekr.app/) è un'app di messaggistica per telefono che mappa
  anche la copertura e può caricare ciò che riceve su servizi di analisi. È in
  beta: su Android tramite Google Play, su iPhone tramite TestFlight.
- [MeshCore Open](https://github.com/zjs81/meshcore-open) è un'app open source
  per Android, iOS, Windows, macOS e Linux. La sua versione web funziona solo
  via USB.
- [MeshCore One](https://github.com/Avi0n/MeshCoreOne) è un'app nativa per
  iPhone, iPad e Mac.
- [mesh-client](https://github.com/Colorado-Mesh/mesh-client) è un'app desktop
  per macOS, Linux e Windows. Comunica anche con radio Meshtastic e
  Reticulum.
- [mc-webui](https://github.com/MarekWo/mc-webui) aggiunge un'interfaccia web
  a meshcore-cli, così invii messaggi dal browser.

### Per un compito specifico {#tasks}

- [Mesh-Hunter](https://mesh-hunter.eu/) registra ogni pacchetto che il tuo
  companion riceve, insieme alla tua posizione GPS. Ti sposti a piedi o
  in auto verso la sorgente del traffico indesiderato.
- [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  mappa la copertura su Android mentre cammini o guidi.
- [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) è un'app offline per
  le squadre di ricerca e soccorso, con messaggi, voce, immagini, mappe e
  posizioni condivise.
- Con [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) invii e
  leggi messaggi dalla riga di comando, via Bluetooth, USB o TCP.
- L'[integrazione Home Assistant](https://github.com/meshcore-dev/meshcore-ha)
  collega il tuo companion a Home Assistant, via USB, Bluetooth o TCP.

In [Progetti](/projects/) trovi altri strumenti basati su MeshCore.

## Qualcosa non funziona? {#help}

L'app non trova il tuo nodo, oppure l'abbinamento non riesce: consulta
[l'app non trova o non mantiene il nodo](/support/bluetooth/).
