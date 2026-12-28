---
title: Je node staat niet op de kaart
lead: Je node werkt, maar een kaart toont hem niet. Elke kaart leert nodes op zijn eigen manier kennen. Zoek dus eerst uit naar welke kaart je kijkt.
description: Staat je MeshCore-node niet op de kaart? Op de MeshCore-kaart moet je je node zelf toevoegen. De MeshCore Analyzer heeft een observer nodig die zijn advert hoort. Beide hebben een locatie nodig. Gecontroleerd met firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'ae11b32f'
  seeded: '2026-12-28'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', 'ceb49881', '48d1bc24']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'b826b06a', 'a13b20c9', '18b0edca', '69bc4fe1', 'ee0db989', '60cf70ad', '9f6efd17']
---

Deze pagina gaat uit van MeshCore-firmware 1.19.0. Op de [kaartenpagina](/map/) vind
je de kaarten voor Europa en voor elk land.

## De MeshCore-kaart {#meshcore-map}

De [MeshCore-kaart](https://map.meshcore.io) toont alleen nodes die hun eigenaar
heeft toegevoegd. Uit zichzelf verschijnt er niets.

- **Je companion:** open in de app het menu rechtsboven, ga naar
  `Internet Map` en kies `Add me to the Map`.
- **Je repeater of room server:** open in de contactenlijst het menu ernaast,
  ga naar `Share` en kies `Upload to Internet Map`.

Met dezelfde companion haal je ze ook weer weg.

## De MeshCore Analyzer en andere livekaarten {#live}

Een livekaart toont een node zodra een observer zijn advert heeft gehoord. Een
observer is een repeater die via MQTT doorgeeft wat hij hoort.

- **Stuur een advert.** Standaard stuurt een repeater maar eens per 47 uur een
  flood-advert. Nadat je er een hebt geplaatst, stuur je één keer `advert`, via
  een remote login of via USB. Dan kent de kaart hem meteen.
- **Een observer moet hem horen.** Is er geen observer bij jou in de buurt, dan
  bereiken je adverts de kaart nooit. Op [het netwerk](/network/) zie je waar
  observers staan. In [MQTT op je observer](/guides/mqtt/) lees je hoe je van je
  eigen repeater een observer maakt.

**Is de repeater van jou?** Open zijn pagina op de [MeshCore Analyzer](https://meshcore-analyzer.eu/) en claim hem. De pagina neemt je mee door de stappen, en je hebt daar een account nodig. Wie de persoon achter een repeater zoekt, vindt er dan een.

## Elke kaart heeft een locatie nodig {#location}

Een node zonder locatie heeft op geen enkele kaart een plek. Op een companion stel je die in de app in. Een companion met GPS neemt zijn eigen positie zodra je de ontvanger aanzet: `gps on` in Command Line, in de instellingen van de app. Zijn advert draagt de positie alleen mee als delen aanstaat in de instellingen van de app.

Op een repeater of room server stel je die in met:

```
set lat 52.0907
set lon 5.1214
```

Gebruik de breedte- en lengtegraad van de plek van de repeater, niet die van
je huis.

**Kom je er nog niet uit?** Vraag het je [lokale groep](/community/), of bekijk
de andere [problemen](/support/).
