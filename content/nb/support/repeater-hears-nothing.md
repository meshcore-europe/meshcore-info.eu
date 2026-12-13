---
title: Repeateren din hører ingenting
lead: Repeateren din er i gang, men ingen node i nærheten dukker opp i lista. Sjekk forhåndsinnstillingen, mottaksforsterkningen, antennen, støygulvet og interferens, i den rekkefølgen.
description: Hører MeshCore-repeateren din ingenting? Sjekk radioens forhåndsinnstilling, den forsterkede mottaksforsterkningen, antennen, støygulvet og interferens nær frekvensen, med kommandoene for hver del. Kontrollert mot firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-12'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

Denne siden gjelder MeshCore-firmware 1.19.0. Du skriver kommandoene i
[seriekonsollen](/firmware/console/) over USB, eller via fjerninnlogging fra
companion-enheten din. Siden [CLI-kommandoer](/guides/cli/) forklarer hver av dem.

## 1. Sjekk hva den hører {#check}

`neighbors` viser repeaterne den har hørt direkte, ut fra de siste 8 advertene deres.
`stats-radio` virker bare over USB. Den viser støygulvet, siste signalstyrke
og mottaksfeilene.

## 2. Forhåndsinnstillingen passer til området ditt {#preset}

```
get radio
```

De 4 verdiene er frekvens, båndbredde, spredningsfaktor og kodingsrate. De må
stemme med forhåndsinnstillingen i [innstillingene for området ditt](/guides/settings/).
Hvis én av dem er ulik, hører repeateren ingenting.

## 3. Økt mottaksforsterkning er på {#rxgain}

```
get radio.rxgain
```

Svaret skal være `on`. Har du oppdatert en repeater til 1.14.1 eller nyere uten å
slette flashminnet, kan den stå på `off`. Slå den på med `set radio.rxgain on`.

## 4. Antennen {#antenna}

Sjekk at antennen er skrudd godt fast og passer til 868 MHz. Se også at kabelen
ikke er klemt eller våt. [Antenneguiden](/guides/antenna/) tar for seg kontakter og
kabeltap.

## 5. Les av støygulvet {#noise}

`stats-radio` viser støygulvet i dBm: radiostøyen repeateren din hører når
ingen sender. Lavere betyr roligere. Den 2. desember 2026 målte halvparten av
de 1 543 observatørene på [MeshCore Analyzer](https://meshcore-analyzer.eu/#observers)
-109 dBm eller lavere. Den roligste fjerdedelen målte -115 eller lavere, den mest
støyende tiendedelen -91 eller høyere.

- **-110 eller lavere:** et rolig sted. Hører den fortsatt ingenting, ligger
  årsaken i trinn 2 til 4.
- **Over -100:** repeateren din er halvt døv. For hver dB over -110 trenger en
  node en dB sterkere signal for å nå den. Derfor går den glipp av de svake nodene
  en rolig repeater hører. Se etter en sterk sender nær antennen, for eksempel en
  mobilmast på samme tak. Prøv så trinn 6, og et filter hvis det ikke hjelper.

**Velg filteret.** Et filter mellom radioen og antennen slipper gjennom båndet
ditt og stopper resten. Et lite SAW-filter holder for en node med lav effekt.
Står noden på en mast med mobilantenner, eller sender den med mer enn SAW-filterets
oppgitte effekt, bruker du et kavitetsfilter: det har mindre tap og tåler flere watt.
[Antenneguiden](/guides/antenna/#filters) sammenligner de to og forteller hva du
bør sjekke i databladet.

Er repeateren din også observatør, viser siden dens på MeshCore Analyzer
støygulvet per time i et diagram. Hopper støygulvet opp på faste tidspunkter, tyder det på
en sender som står på i de timene.

## 6. Interferens gjør radioen døv {#agc}

En sterk sender nær frekvensen til repeateren kan gjøre radioen døv for
svake signaler. Det hjelper å nullstille radioens forsterkningskontroll med noen
sekunders mellomrom:

```
set agc.reset.interval 4
```

Verdien er i sekunder og rundes ned til et multiplum av 4. `0` slår funksjonen av,
og det er standard.

**Står du fortsatt fast?** Spør [den lokale gruppen din](/community/), eller se de andre
[problemene](/support/).
