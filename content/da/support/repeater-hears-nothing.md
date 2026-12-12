---
title: Din repeater hører ingenting
lead: Din repeater kører, men ingen node i nærheden dukker op på dens liste. Tjek forudindstillingen, modtageforstærkningen, antennen, støjgulvet og interferens, i den rækkefølge.
description: Hører din MeshCore-repeater ingenting? Tjek radioens forudindstilling, den forstærkede modtagning, antennen, støjgulvet og interferens nær frekvensen, med kommandoerne til hvert trin. Kontrolleret mod firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-12'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

Denne side følger MeshCore-firmware 1.19.0. Du skriver kommandoerne i
[den serielle konsol](/firmware/console/) over USB eller via et fjernlogin fra din
companion. Siden [CLI-kommandoer](/guides/cli/) forklarer hver enkelt.

## 1. Tjek, hvad den hører {#check}

`neighbors` viser de repeatere, den har hørt direkte, ud fra deres seneste 8 adverts.
`stats-radio` virker kun over USB og viser støjgulvet, den seneste signalstyrke
og modtagefejlene.

## 2. Forudindstillingen passer til dit område {#preset}

```
get radio
```

De 4 værdier (frekvens, båndbredde, spreading factor og coding rate) skal
stemme med forudindstillingen i [indstillingerne for dit område](/guides/settings/).
Afviger én af dem, hører repeateren ingenting.

## 3. Den øgede modtageforstærkning er slået til {#rxgain}

```
get radio.rxgain
```

Svaret skal være `on`. Har du opdateret en repeater til 1.14.1 eller nyere uden
at slette flashen, kan den stå på `off`. Du slår den til med `set radio.rxgain on`.

## 4. Antennen {#antenna}

Tjek, at antennen sidder godt fast og passer til 868 MHz. Se også efter, at
kablet ikke er klemt eller vådt. [Antenneguiden](/guides/antenna/) gennemgår
stik og kabeltab.

## 5. Aflæs støjgulvet {#noise}

`stats-radio` viser støjgulvet i dBm: den radiostøj, din repeater hører, når
ingen sender. Jo lavere, jo mere stille. Den 2. december 2026 målte halvdelen
af de 1.543 observers på [MeshCore Analyzer](https://meshcore-analyzer.eu/#observers)
-109 dBm eller lavere. Den stilleste fjerdedel målte -115 eller lavere, den
mest støjende tiendedel -91 eller højere.

- **-110 eller lavere:** et stille sted. Hører repeateren stadig ingenting,
  ligger årsagen i trin 2 til 4.
- **Over -100:** din repeater er halvdøv. For hver dB over -110 skal en node
  bruge en dB mere signal for at nå den. Derfor går den glip af de svage
  noder, som en stille repeater hører. Led efter en kraftig sender nær
  antennen, fx en mobilmast på samme tag. Prøv derefter trin 6, og et filter,
  hvis det ikke hjælper.

**Vælg filteret.** Et filter mellem radioen og antennen lukker dit bånd igennem
og blokerer resten. Et lille SAW-filter er nok til en node med lav effekt.
Står noden i en mast med mobilantenner eller over SAW-filtrets nominelle effekt,
så brug et kavitetsfilter: det taber mindre og tåler flere watt.
[Antenneguiden](/guides/antenna/#filters) sammenligner de to og fortæller,
hvad du skal tjekke i databladet.

Er din repeater også en observer, viser dens side på MeshCore Analyzer
støjgulvet time for time. Springer gulvet op på faste tidspunkter, peger det
på en sender, der er tændt på de tidspunkter.

## 6. Interferens gør radioen døv {#agc}

En kraftig sender nær din repeaters frekvens kan gøre radioen døv for svage
signaler. Det hjælper at nulstille radioens forstærkningsregulering med få
sekunders mellemrum:

```
set agc.reset.interval 4
```

Værdien er i sekunder og rundes ned til et multiplum af 4. `0` slår funktionen
fra, og det er standard.

**Sidder du stadig fast?** Spørg din [lokale gruppe](/community/), eller se de
andre [problemer](/support/).
