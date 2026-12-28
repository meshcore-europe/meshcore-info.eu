---
title: Regio's en scopes
lead: Een regio houdt een bericht in het gebied waarvoor het bedoeld is. Stel de regio in die jouw gebied gebruikt, op je companion en op je repeater, anders komen je berichten misschien niet aan.
description: Wat een MeshCore-regio is, welke je instelt op je companion en repeater, waar je dat doet, wat region denyf * doet en hoe je iemand in een andere regio bereikt. Gecontroleerd met firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'fd0a4324'
  seeded: '2026-12-28'
  fields: {title: '72142362', lead: 'cf6eae66', description: '2c6ed987'}
  sections: ['1544cbf9', '9cd04f36', '403063ee', 'aa902cfc', '02e0ff44', '8bbc4f99', 'b479375e', '4bd29838', '97683d9b', '795ab083']
  blocks: ['35e7ce38', 'a1fe1bd2', 'a47ab996', '270afe28', '7ba94191', '1e38985f', '6bf23bf6', '91eb9388', 'cc8ca1ba', 'e6dc8279', 'a4de639a', '4444a224', '7e24cc15', 'a7f9aa04', '6b97f1dd', '375c63d6', 'f2ee649c', '6d8ac922', '5fd6cd3b', 'edae5a56', 'd88677d3', '9a21b9bb', 'd6ccdf54', '13b3f10e', 'cbb15f0d', 'b0f3f0e7', '28c064ec', 'cc9e22b2', 'b8f28f11', '13e7b9a0', '11866deb', 'df499c97', '6f405072', '67c8bbf5', 'f0cc0334', '958dfa03', '17a30876', '56f405b8', '8db25f7a', '614c6d31', 'f450b4ba', '5b5aed36', '141d2e23', 'ff356cee', 'f1812a52', '7e000594']
---

Deze pagina volgt MeshCore-firmware 1.19.0. Menunamen in de app kunnen per versie een beetje verschillen.

Een regio is een korte code voor een gebied, zoals `nl` voor Nederland of `nl-nh` voor Noord-Holland. Een bericht kan er een meedragen. Een repeater, een node die berichten doorgeeft, geeft het dan alleen door als hij die regio heeft. Zo blijft het bericht in zijn gebied, en blijft de zendtijd overal elders vrij.

## Waar regio's voor zijn {#what}

Zonder regio's reist een kanaalbericht zo ver als repeaters het doorgeven. Elke repeater onderweg besteedt er zendtijd aan, ook ver van de mensen voor wie het bedoeld is. Een bericht met een regio stopt aan de rand van die regio.

**Regio en scope zijn 2 woorden voor hetzelfde.** De regio is het gebied en de code ervan. De scope van een bericht is de regio die het meedraagt. De app gebruikt beide woorden.

**Een repeater heeft een standaardregio en een thuisregio.**

- De standaardregio komt op de floodpakketten die de repeater zelf verstuurt, zoals zijn adverts. Je stelt hem in met `region default <name>`.
- De thuisregio geeft aan in welke regio de repeater staat. In de regiolijst staat er een `^` bij. In de standaardfirmware 1.19.0 verandert hij niet wat de repeater doorgeeft. Je stelt hem in met `region home <name>`.

Een companion, de node waarmee je berichten stuurt, heeft alleen een standaardregio.

### De lagen van een regio {#layers}

`region put nl-nh nl` zet `nl-nh` binnen `nl`. De standaardfirmware controleert elke regio apart, dus daar ordenen de lagen alleen de lijst. Een repeater die `nl` heeft, geeft `nl-nh` niet alleen daarom door.

De Dutch MeshCore-firmware gebruikt de lagen wel. De region gate daarvan, uit tot de eigenaar hem aanzet, houdt bij hoeveel van de tijd de repeater zendt. Wordt dat te veel, dan stopt de repeater eerst met het doorgeven van de breedste laag: berichten zonder regio, dan het land, dan de volgende laag naar binnen. De binnenste laag en zijn thuisregio laat hij nooit vallen. Nest op die firmware dus je regio's en stel de thuisregio in. Dit volgt de branch `dmc-dev` van 27 december 2026.

## Welke regio je instelt {#which}

Stel de regio in die jouw gebied gebruikt, op je companion en op je repeater. Bij [Aanbevolen instellingen](/guides/settings/) staan de regio's per gebied. Staat jouw gebied er niet bij? Vraag het je [lokale groep](/community/). Gebruikt niemand om je heen regio's? Laat het veld dan leeg.

Een nieuwe companion heeft geen regio. Stel er 1 standaardregio op in. Die komt op elk kanaalbericht dat je stuurt, op je flood-adverts en op je eerste bericht aan een contact.

Op een repeater voeg je elke regio toe die hij bedient, en geen andere. Je lokale groep weet welke dat zijn. Voeg ze genest toe: eerst het land, dan de provincie daarbinnen, zoals in `region put nl-nh nl`.

Zonder regio leest je companion nog steeds alles. In een gebied waar repeaters berichten zonder regio laten vallen, hoort niemand jou. Zie [je bericht komt niet weg](/support/messages/#reach).

## Waar je hem instelt {#where}

**In de app.** Open de experimentele instellingen en vul de standaardregio in.

**Op een companion met een eigen scherm**, zoals een T-Deck met de companion-firmware van MeshCore. Het eigen menu heeft geen instelling voor de regio. Verbind de app één keer en stel de standaardregio daar in. De companion bewaart hem, en berichten die je op het apparaat typt dragen hem mee. Andere firmware voor deze apparaten heeft eigen menu's: kijk op de pagina's van de maker.

**Op een repeater.** Typ de commando's via USB in de [seriële console](/firmware/console/), of via een login op afstand vanaf je companion:

```text
region put nl
region put nl-nh nl
region default nl-nh
region save
```

`region put nl-nh nl` voegt `nl-nh` toe binnen `nl`. Typ `region` om te zien wat je repeater heeft. Bij [Aanbevolen instellingen](/guides/settings/) staan de commando's voor jouw gebied, klaar om te kopiëren.

## Berichten zonder regio: region denyf {#denyf}

In `region denyf *` staat de `*` voor berichten zonder regio. Na deze 2 commando's geeft je repeater geen floodberichten meer door die er geen meedragen:

```text
region denyf *
region save
```

Berichten met een regio die je repeater heeft, gaan nog steeds door. Dat geldt ook voor berichten die een geleerde route volgen: een repeater controleert alleen de regio van een flood.

Stel het in als je lokale groep erom vraagt, en voeg eerst je regio's toe. Met `region denyf *` en zonder regio's geeft je repeater helemaal geen flood door.

Weet wat het kost. Iemand met een nieuwe companion heeft nog geen regio. Je repeater geeft die persoon dan niet meer door: die leest de anderen, en niemand hoort hem.

Er is een mildere instelling. Met `set flood.max.unscoped 1` gaat een bericht zonder regio door 1 repeater en niet verder. [Houd het verkeer laag](/guides/settings/#traffic) raadt dat voor elk gebied aan.

## Wat je nog wel ontvangt {#receive}

Je regio bepaalt hoe ver je eigen berichten reizen. Ze filtert niet wat je ontvangt: je companion toont elk bericht dat hem bereikt, in elk kanaal dat je hebt.

Een bericht uit het buitenland bereikt je als de repeaters tussen jou en de afzender het doorgeven. Dat doen ze als het een regio meedraagt die zij hebben, zoals `eu`. Ze doen het ook als het geen regio meedraagt en zij zulke berichten doorgeven. Bij een grens kan een repeater met opzet de regio van het buurland hebben.

## Iemand in een andere regio bereiken {#reach}

**Een contact met wie je al berichten wisselt.** Er verandert niets. Je berichten volgen de route die ze hebben geleerd, en daarvan controleert een repeater de regio niet.

**Een nieuw contact, of een route die is weggevallen.** Je bericht gaat als flood en draagt je standaardregio mee. Elke repeater tussen jou en de ander moet die regio hebben. Spreek dus een regio af die jou en de ander dekt: de landcode binnen één land, of `eu` over een grens, waar de repeaters onderweg die hebben. De ander stelt dezelfde in, want de bevestiging komt terug in de regio van diens companion.

**Een kanaal.** Een kanaalbericht draagt de standaardregio mee van de companion die het verstuurt. Iedereen in het kanaal stelt een regio in die de hele groep dekt.

De radio bepaalt de grens eerder dan de regio's. Zie [hoe ver een bericht komt](/about/#reach).

## Vind de regio's om je heen {#list}

Er is niet één lijst. Niemand deelt regio's uit: elke lokale groep kiest zijn eigen codes. Op deze 3 plekken vind je de regio's die voor jou tellen:

- Bij [Aanbevolen instellingen](/guides/settings/) staan de regio's per gebied, voor de gebieden die we kennen.
- Je [lokale groep](/community/) kent de regio's om je heen.
- `region` op je eigen repeater toont de regio's die hij heeft.

## Maak je eigen regio {#own}

Een regio is alleen een naam. Een repeater leidt de sleutel af van de naam, net als bij een hashtagkanaal, dus je registreert niets:

```text
region put my-village
region save
```

Een regio werkt alleen op de repeaters die hem hebben. Zet je hem op 1 repeater, dan stopt een bericht met die regio bij die repeater. Spreek nieuwe regio's dus af met je [lokale groep](/community/), en zet ze op elke repeater in het gebied.

Een repeater heeft hoogstens 32 regio's, en een naam is hoogstens 30 tekens lang.

Een kanaal heeft in firmware 1.19.0 geen eigen regio op de companion. Wat je daar stuurt, draagt je standaardregio mee.
