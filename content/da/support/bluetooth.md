---
title: Appen finder ikke din node eller mister forbindelsen
lead: 'MeshCore-appen kan ikke se din node over Bluetooth, parringen mislykkes, eller forbindelsen falder ud igen og igen. Tjek firmwaren først: det er den mest almindelige årsag.'
description: Finder MeshCore-appen ikke din node over Bluetooth? Tjek den firmware, du har flashet, parringskoden, den gamle parring på din telefon og nødtilstanden. Kontrolleret med firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Denne side følger MeshCore-firmware 1.19.0.

## 1. Tjek, at du flashede Bluetooth-companion {#firmware}

Kun companion-firmwaren til Bluetooth taler med appen via Bluetooth.

- **Companion USB** virker kun via et kabel.
- **Repeater og room server** har slet ikke Bluetooth. Du når dem over
  meshet fra din companion eller via USB i den
  [serielle konsol](/firmware/console/).

Flash igen med [flasheren](/firmware/flasher/), og vælg companion til
Bluetooth.

## 2. Parringskoden {#pin}

Appen beder om en PIN-kode. Et board med skærm viser koden. Uden skærm er
standardkoden `123456`.

## 3. Parringen mislykkes igen og igen {#pairing}

Din telefon kan stadig have en gammel parring gemt, for eksempel efter at du har
flashet boardet igen. Fjern noden i telefonens Bluetooth-indstillinger, slå
Bluetooth fra og til igen, og par på ny.

## 4. Forbindelsen falder ud igen og igen {#drops}

Hold telefonen tæt på noden. På Heltec V3 er den indbyggede
Bluetooth-antenne lille og rækker kun få meter.

## 5. Intet hjælper {#rescue}

**Nogle boards har en brugerknap**, for eksempel visse RAK-boards og Heltec T114.
Hold den inde inden for de første 8 sekunder efter boardet starter. Så åbner
din companion en nødkonsol via USB. I konsollen på
[flasher.meshcore.io](https://flasher.meshcore.io) sætter du en ny
Bluetooth-PIN med `set pin <pin>`, og med `erase` sletter du enheden.

**Start forfra.** Slet flashen i flasheren, og flash companion til Bluetooth
igen. Det sletter også din nøgle og dine kontakter. Kan appen stadig oprette forbindelse,
så eksportér dine indstillinger først, og importér dem bagefter.

**Sidder du stadig fast?** Spørg din [lokale gruppe](/community/), eller se de
andre [problemer](/support/).
