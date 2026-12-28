---
title: Er verschijnen geen nodes of contacten
lead: Je companion staat aan, de app is verbonden en je contactenlijst blijft leeg. Controleer deze 4 dingen, de meest waarschijnlijke eerst.
description: Zie je in MeshCore geen nodes of contacten? Controleer de radiopreset, stuur een flood-advert, zoek een repeater binnen bereik en controleer de klok. Gecontroleerd met firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '2a6e875a'
  seeded: '2026-12-28'
  fields: {title: 'f2065b3e', lead: 'c6cf143e', description: '9a6d88cf'}
  sections: ['31f49b96', '6e8d955f', '2697fe93', 'e7d1fd3c', '0e4e6163', 'c4963153']
  blocks: ['83a99ea7', '2bfbadae', '55d07a06', '8852436b', 'b48d4393', '7b901d1b', '2b8e3c89', '7b43ed6d', 'cdf7970e', '51486804', 'c545c4d1', 'd8fb9e38', 'ec98b4ee', '7a403f9b', '60c35995', 'ed578a03']
---

Deze pagina gaat uit van MeshCore-firmware 1.19.0.

**Kijk eerst in de RX-log.** In de RX-log in de app staat elk pakket dat je node ontvangt terwijl de app verbonden is. Blijft die leeg? Dan hoort je node niets: begin bij stap 1. Komen er pakketten binnen terwijl je lijst leeg blijft? Dan werkt de radio: ga naar stap 2.

## 1. Controleer je preset {#preset}

Twee nodes horen elkaar alleen als ze dezelfde frequentie, bandbreedte, spreading factor en coding rate gebruiken. Samen vormen die de radiopreset. Wijkt de frequentie, de bandbreedte of de spreading factor af, dan hoort je node helemaal niets, hoe dichtbij de anderen ook zijn.

Zoek in de [instellingen voor je omgeving](/guides/settings/) op welke preset je
omgeving gebruikt. Stel in de app dezelfde preset in. Alleen de naam van de preset
is niet genoeg: controleer de 4 waarden.

## 2. Stuur een advert {#advert}

Met een advert laat een node de mesh weten wat zijn naam en sleutel zijn.
Een companion is de node waarmee je berichten verstuurt. Die stuurt alleen een
advert als jij in de app op de advert-knop drukt. Kies de flood-advert:
repeaters geven die door, zodat nodes verder weg je leren kennen. Hun
antwoorden komen dan bij jou terug.

Repeaters sturen zelf een flood-advert, maar standaard maar elke 47 uur, en sommige eigenaren zetten dat uit. Je lijst kan dus 2 dagen leeg blijven nadat je bent begonnen. Wil je een repeater eerder zien, vraag dan de eigenaar of je [lokale groep](/community/) om een advert te sturen.

## 3. Zoek een repeater binnen bereik {#reach}

Je companion geeft geen berichten door. Zonder repeater binnen bereik hoor je
alleen de radio's vlak bij je. Binnenshuis verkleinen muren het bereik.

- Neem de node mee naar buiten of naar een hoog raam, en stuur opnieuw een
  flood-advert.
- Zoek op de [kaarten](/map/) naar repeaters bij jou in de buurt, of vraag je
  [lokale groep](/community/) waar de dichtstbijzijnde repeater staat.
- Controleer of de antenne vastgeschroefd zit. Een radio die zonder antenne
  zendt, kan kapotgaan.

## 4. Laat de app nieuwe contacten toevoegen {#auto-add}

In de app kun je instellen dat hij nieuwe contacten zelf toevoegt. Staat die
instelling uit, dan komen nodes die je hoort niet in je lijst. De app voegt ook
alleen nodes toe binnen zijn hoplimiet. Controleer beide in de instellingen
van de app.

## Controleer ook {#also}

**Een contact toont "laatst gezien" dagen geleden terwijl die persoon actief is.** Een van de 2 nodes heeft de verkeerde tijd. Een companion neemt de tijd over van je telefoon. Een repeater of room server krijgt zijn tijd van zijn eigenaar: `clock sync` via een login op afstand, of `time` via USB. De klok gaat alleen vooruit: de firmware weigert een tijd die eerder is dan zijn eigen tijd. Loopt de klok voor op een board zonder klokchip? Haal de stroom eraf, ook de batterij, en stel de tijd opnieuw in.

**Kom je er nog niet uit?** Vraag het je [lokale groep](/community/), of bekijk de
andere [problemen](/support/).
