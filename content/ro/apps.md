---
title: Aplicații MeshCore
lead: Găsește aplicația MeshCore pentru telefonul sau calculatorul tău. Aplicația oficială rulează pe Android, iOS, Windows, macOS și Linux, dar și în browser.
description: Ce aplicație MeshCore rulează pe telefonul sau calculatorul tău. Aplicația oficială pentru Android, iOS, Windows, macOS, Linux și web, cât costă și alte aplicații, precum KiekR. Verificat cu aplicația 1.52.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-13'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

Pagina aceasta descrie aplicația oficială MeshCore 1.52.0, verificată pe 2 decembrie
2026, și firmware-ul MeshCore 1.19.0.

Aplicația comunică cu propriul tău radio, *companion*-ul: nodul de pe care trimiți mesaje.
Fără un companion, aplicația nu are prin ce să trimită. Alege de pe
[pagina de dispozitive](/devices/) o placă la care apare companion.

## Aplicația oficială {#official}

Liam Cottle dezvoltă aplicația oficială MeshCore. Aceeași aplicație rulează pe
toate platformele. Pe [meshcore.io](https://meshcore.io) găsești linkuri către toate versiunile.

| Platformă | De unde o iei |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android) sau fișierul APK de pe [pagina de descărcare](https://files.liamcottle.net/MeshCore/) |
| iPhone și iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 sau mai nou |
| Windows, macOS, Linux | [Pagina de descărcare](https://files.liamcottle.net/MeshCore/) |
| Browser | [app.meshcore.nz](https://app.meshcore.nz) în Chrome sau Edge, fără instalare |

Telefonul se conectează la companion prin Bluetooth. Aplicația web se conectează
printr-un cablu USB. Instalează firmware-ul de companion potrivit: în
[flasher](/firmware/flasher/) găsești unul pentru Bluetooth și unul pentru USB.
Pagina [Primii pași](/get-started/) te duce de la o placă nouă la primul tău mesaj.

## Cât costă {#cost}

Aplicația este gratuită, iar pentru mesaje nu trebuie să cumperi nimic. Pe Android și iOS,
o achiziție în aplicație elimină timpul de așteptare când administrezi prin radio un repetor
sau un room server. În versiunile pentru Windows și macOS, funcția este deblocată
gratuit.

Aplicația oficială nu este open source. Firmware-ul este open source, sub licența MIT.

## Alte aplicații {#others}

Aceste aplicații vin de la alți dezvoltatori. Fiecare are pagina ei, cu descărcările și
suportul. Toate comunică cu un companion MeshCore.

### Pentru mesaje {#messaging}

- [KiekR](https://kiekr.app/) este o aplicație de telefon pentru mesaje, care
  cartografiază și acoperirea și poate trimite ce aude către analizoare. Este în beta:
  pe Android prin Google Play, pe iPhone prin TestFlight.
- [MeshCore Open](https://github.com/zjs81/meshcore-open) este o aplicație open source
  pentru Android, iOS, Windows, macOS și Linux. Versiunea web funcționează doar
  prin USB.
- [MeshCore One](https://github.com/Avi0n/MeshCoreOne) este o aplicație nativă pentru
  iPhone, iPad și Mac.
- [mesh-client](https://github.com/Colorado-Mesh/mesh-client) este o aplicație desktop
  pentru macOS, Linux și Windows. Comunică și cu radiourile Meshtastic și
  Reticulum.
- [mc-webui](https://github.com/MarekWo/mc-webui) adaugă o interfață web peste
  meshcore-cli, ca să trimiți mesaje din browser.

### Pentru o anumită sarcină {#tasks}

- [Mesh-Hunter](https://mesh-hunter.eu/) înregistrează fiecare pachet pe care îl aude
  companion-ul tău, împreună cu poziția ta GPS. Tu mergi pe jos sau cu mașina spre sursa
  traficului nedorit.
- [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  cartografiază acoperirea pe Android în timp ce mergi pe jos sau cu mașina.
- [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) este o aplicație offline pentru
  echipele de căutare și salvare, cu mesaje, voce, imagini, hărți și locații
  partajate.
- Cu [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) trimiți și citești
  mesaje din linia de comandă, prin Bluetooth, USB sau TCP.
- [Integrarea Home Assistant](https://github.com/meshcore-dev/meshcore-ha)
  conectează companion-ul tău la Home Assistant, prin USB, Bluetooth sau TCP.

Pe pagina [Proiecte](/projects/) găsești și alte unelte care se bazează pe MeshCore.

## Ceva nu merge? {#help}

Aplicația nu îți găsește nodul sau asocierea eșuează: vezi
[aplicația nu îți găsește sau nu îți păstrează nodul](/support/bluetooth/).
