---
title: Je repeater hoort niets
lead: Je repeater draait, maar geen enkele node in de buurt staat in zijn lijst. Controleer in deze volgorde de preset, de ontvangstversterking, de antenne, de ruisvloer en storing.
description: Hoort je MeshCore-repeater niets? Controleer de radiopreset, de verhoogde ontvangstversterking, de antenne, de ruisvloer en storing rond de frequentie, met de commando's voor elke stap. Gecontroleerd met firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-12'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

Deze pagina gaat uit van MeshCore-firmware 1.19.0. Je typt de commando's in de
[seriële console](/firmware/console/) via USB, of via een remote login vanaf je
companion. Op de pagina [CLI-commando's](/guides/cli/) staat elk commando uitgelegd.

## 1. Kijk wat hij hoort {#check}

`neighbors` toont de repeaters die hij rechtstreeks heeft gehoord, op basis van hun laatste 8 adverts.
`stats-radio` werkt alleen via USB. Het toont de ruisvloer, de laatste signaalsterkte
en de ontvangstfouten.

## 2. De preset past bij je omgeving {#preset}

```
get radio
```

De 4 waarden (frequentie, bandbreedte, spreading factor en coding rate) moeten
overeenkomen met de preset in de [instellingen voor je omgeving](/guides/settings/). Wijkt er
één af, dan hoort de repeater niets.

## 3. De verhoogde ontvangstversterking staat aan {#rxgain}

```
get radio.rxgain
```

Hier hoort `on` te staan. Als je een repeater naar 1.14.1 of later hebt bijgewerkt zonder het
flashgeheugen te wissen, kan de instelling op `off` staan. Zet hem aan met `set radio.rxgain on`.

## 4. De antenne {#antenna}

Controleer of de antenne stevig vastgeschroefd zit en geschikt is voor 868 MHz. Kijk ook
of de kabel niet geplet of nat is. In de [antennegids](/guides/antenna/) lees je meer over
connectoren en kabelverlies.

## 5. Lees de ruisvloer af {#noise}

`stats-radio` toont de ruisvloer in dBm: de radioruis die je repeater hoort als niemand
zendt. Hoe lager, hoe stiller. Op 2 december 2026 mat de helft van de 1.543 observers op de
[MeshCore Analyzer](https://meshcore-analyzer.eu/#observers) -109 dBm of lager.
Het stilste kwart mat -115 of lager, het luidste tiende -91 of hoger.

- **-110 of lager:** een stille locatie. Hoort de repeater dan nog steeds niets, dan
  ligt de oorzaak in stap 2 tot en met 4.
- **Boven -100:** je repeater is half doof. Elke dB boven -110 betekent dat een
  node een dB meer signaal nodig heeft om hem te bereiken. Zo mist hij de zwakke nodes
  die een stille repeater wel hoort. Zoek naar een sterke zender vlak bij de
  antenne, zoals een gsm-mast op hetzelfde dak. Probeer daarna stap 6, en een filter
  als dat niet helpt.

**Kies het filter.** Een filter tussen de radio en de antenne laat je band door en houdt
de rest tegen. Voor een node op laag vermogen volstaat een klein SAW-filter. Op een
mast met gsm-antennes, of boven het toegestane vermogen van het SAW-filter, gebruik je
een caviteitsfilter: dat verliest minder en kan meerdere watt aan.
In de [antennegids](/guides/antenna/#filters) vind je een vergelijking van de twee en lees je
waar je in de datasheet op moet letten.

Als je repeater ook een observer is, toont zijn pagina op de MeshCore Analyzer de ruisvloer
per uur in een grafiek. Springt de ruisvloer op vaste tijden omhoog, dan wijst dat op een
zender die op die tijden aanstaat.

## 6. Storing maakt de radio doof {#agc}

Een sterke zender vlak bij de frequentie van je repeater kan de radio doof maken voor
zwakke signalen. Het helpt als je de versterkingsregeling van de radio om de paar seconden reset:

```
set agc.reset.interval 4
```

De waarde is in seconden en wordt naar beneden afgerond op een veelvoud van 4. Met `0`
zet je het uit, en dat is de standaardinstelling.

**Kom je er nog niet uit?** Vraag het je [lokale groep](/community/), of bekijk de andere
[problemen](/support/).
