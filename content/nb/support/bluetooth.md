---
title: Appen finner ikke noden din eller mister den
lead: 'MeshCore-appen ser ikke noden din over Bluetooth, paringen mislykkes, eller tilkoblingen faller ut hele tiden. Sjekk firmwaren først: det er den vanligste årsaken.'
description: Finner ikke MeshCore-appen noden din over Bluetooth? Sjekk firmwaren du flashet, paringskoden, den gamle paringen på telefonen og redningsmodusen. Kontrollert mot firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Denne siden gjelder MeshCore-firmware 1.19.0.

## 1. Sjekk at du flashet Bluetooth-companion {#firmware}

Bare companion-firmwaren for Bluetooth kommuniserer med appen over Bluetooth.

- **Companion USB** fungerer bare via kabel.
- **Repeater og room server** har ikke Bluetooth i det hele tatt. Du når dem
  over meshen fra companionen din, eller over USB i
  [seriekonsollen](/firmware/console/).

Flash på nytt med [flasheren](/firmware/flasher/), og velg companion for
Bluetooth.

## 2. Paringskoden {#pin}

Appen ber om en PIN-kode. Et kort med skjerm viser koden. Uten skjerm er
standardkoden `123456`.

## 3. Paringen mislykkes hele tiden {#pairing}

Telefonen din kan fortsatt ha en gammel paring lagret, for eksempel etter at du
har flashet kortet på nytt. Fjern noden i Bluetooth-innstillingene på
telefonen, slå Bluetooth av og på, og par på nytt.

## 4. Forbindelsen brytes hele tiden {#drops}

Hold telefonen nær noden. På Heltec V3 er den innebygde Bluetooth-antennen
liten og når bare noen få meter.

## 5. Ingenting hjelper {#rescue}

**Noen kort har en brukerknapp**, for eksempel enkelte RAK-kort og Heltec T114.
Hold den inne i løpet av de første 8 sekundene etter at kortet starter. Da
åpner companionen en redningskonsoll over USB. I konsollen på
[flasher.meshcore.io](https://flasher.meshcore.io) setter du en ny
Bluetooth-PIN med `set pin <pin>`, og med `erase` sletter du enheten.

**Start på nytt.** Slett flashminnet i flasheren, og flash companion for
Bluetooth på nytt. Da sletter du også nøkkelen og kontaktene dine. Kobler
appen seg fortsatt til, bør du eksportere innstillingene først og importere dem
etterpå.

**Står du fortsatt fast?** Spør den [lokale gruppen din](/community/), eller se
de andre [problemene](/support/).
