---
title: Aplikacje MeshCore
lead: Znajdź aplikację MeshCore na swój telefon lub komputer. Oficjalna aplikacja działa na Androidzie, iOS, Windowsie, macOS i Linuksie, a także w przeglądarce.
description: Która aplikacja MeshCore działa na twoim telefonie lub komputerze. Oficjalna aplikacja na Androida, iOS, Windowsa, macOS, Linuksa i przeglądarkę, ile kosztuje oraz inne aplikacje, takie jak KiekR. Sprawdzone z aplikacją 1.52.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-12'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

Ta strona opisuje oficjalną aplikację MeshCore 1.52.0, sprawdzoną 2 grudnia
2026, oraz firmware MeshCore 1.19.0.

Aplikacja komunikuje się z twoim własnym radiem, czyli *companion*: węzłem,
z którego wysyłasz wiadomości. Bez companion aplikacja nie ma przez co wysyłać.
Wybierz na [stronie urządzeń](/devices/) płytkę z oznaczeniem companion.

## Oficjalna aplikacja {#official}

Oficjalną aplikację MeshCore tworzy Liam Cottle. Ta sama aplikacja działa na
każdej platformie. Na [meshcore.io](https://meshcore.io) znajdziesz linki do
wszystkich wersji.

| Platforma | Gdzie ją pobrać |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android) albo plik APK ze [strony pobierania](https://files.liamcottle.net/MeshCore/) |
| iPhone i iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 lub nowszy |
| Windows, macOS, Linux | [Strona pobierania](https://files.liamcottle.net/MeshCore/) |
| Przeglądarka | [app.meshcore.nz](https://app.meshcore.nz) w Chrome lub Edge, bez instalacji |

Telefon łączy się z twoim companion przez Bluetooth. Aplikacja webowa łączy
się przez kabel USB. Wgraj pasujący firmware companion: w
[flasherze](/firmware/flasher/) wybierzesz wersję dla Bluetooth albo dla USB.
Strona [Pierwsze kroki](/get-started/) poprowadzi cię od nowej płytki do
pierwszej wiadomości.

## Ile to kosztuje {#cost}

Aplikacja jest darmowa, a do wysyłania wiadomości nic nie musisz kupować. Na
Androidzie i iOS jeden zakup w aplikacji usuwa czas oczekiwania, gdy
zarządzasz przekaźnikiem lub room serverem przez radio. W wersjach na Windowsa
i macOS ta funkcja jest odblokowana za darmo.

Oficjalna aplikacja nie ma otwartego kodu. Firmware jest otwarty, na licencji MIT.

## Inne aplikacje {#others}

Te aplikacje tworzą inni autorzy. Każda ma własną stronę z plikami do
pobrania i wsparciem. Wszystkie komunikują się z companion MeshCore.

### Do wysyłania wiadomości {#messaging}

- [KiekR](https://kiekr.app/) to aplikacja na telefon do wysyłania wiadomości.
  Tworzy też mapy zasięgu i może przesyłać to, co słyszy, do analizatorów.
  Jest w fazie beta: na Androida w Google Play, na iPhone'a przez TestFlight.
- [MeshCore Open](https://github.com/zjs81/meshcore-open) to aplikacja
  open source na Androida, iOS, Windowsa, macOS i Linuksa. Jej wersja webowa
  działa tylko przez USB.
- [MeshCore One](https://github.com/Avi0n/MeshCoreOne) to natywna aplikacja
  na iPhone'a, iPada i Maca.
- [mesh-client](https://github.com/Colorado-Mesh/mesh-client) to aplikacja
  desktopowa na macOS, Linuksa i Windowsa. Obsługuje też radia Meshtastic
  i Reticulum.
- [mc-webui](https://github.com/MarekWo/mc-webui) dodaje interfejs webowy do
  meshcore-cli, więc wiadomości wysyłasz z przeglądarki.

### Do jednego zadania {#tasks}

- [Mesh-Hunter](https://mesh-hunter.eu/) zapisuje każdy pakiet, który słyszy
  twój companion, razem z twoją pozycją GPS. Idziesz lub jedziesz w stronę
  źródła niechcianego ruchu.
- [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  tworzy na Androidzie mapę zasięgu, gdy idziesz lub jedziesz.
- [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) to aplikacja offline
  dla zespołów poszukiwawczo-ratowniczych. Ma wiadomości, głos, zdjęcia, mapy
  i udostępnianie lokalizacji.
- [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) wysyła i czyta
  wiadomości z wiersza poleceń, przez Bluetooth, USB lub TCP.
- [Integracja z Home Assistant](https://github.com/meshcore-dev/meshcore-ha)
  łączy twój companion z Home Assistant przez USB, Bluetooth lub TCP.

Więcej narzędzi opartych na MeshCore znajdziesz w [projektach](/projects/).

## Coś nie działa? {#help}

Aplikacja nie znajduje twojego węzła albo parowanie się nie udaje: zajrzyj na
stronę [aplikacja nie znajduje lub nie utrzymuje twojego węzła](/support/bluetooth/).
