---
title: Er verschijnen geen nodes of contacten
lead: Je companion staat aan, de app is verbonden en je contactenlijst blijft leeg. Controleer deze 4 dingen, de meest waarschijnlijke eerst.
description: Zie je in MeshCore geen nodes of contacten? Controleer de radiopreset, stuur een flood-advert, zoek een repeater binnen bereik en controleer de klok. Gecontroleerd met firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'df4a3078'
  seeded: '2026-12-12'
  fields: {title: 'f2065b3e', lead: 'c6cf143e', description: '9a6d88cf'}
  sections: ['83a99ea7', 'b9e83500', '6685312e', 'e5022857', '6c90aa03', 'eb515a45']
  blocks: ['83a99ea7', 'b94e1928', '581cdc25', 'b48d4393', 'ffb1cdc7', '2b8e3c89', '2290e84b', 'b762c6c1', '51486804', 'c545c4d1', '13154768', 'ec98b4ee', '7a403f9b', '198356de', 'ed578a03']
---

Deze pagina gaat uit van MeshCore-firmware 1.19.0.

## 1. Je preset past bij je omgeving {#preset}

Twee nodes horen elkaar alleen als ze dezelfde frequentie, bandbreedte,
spreading factor en coding rate gebruiken. Samen heet dat de radiopreset. Wijkt
één waarde af, dan hoort je node helemaal niets, hoe dichtbij de andere nodes ook zijn.

Zoek in de [instellingen voor je omgeving](/guides/settings/) op welke preset je
omgeving gebruikt. Stel in de app dezelfde preset in. Alleen de naam van de preset
is niet genoeg: controleer de 4 waarden.

## 2. Je hebt een advert gestuurd {#advert}

Met een advert laat een node de mesh weten wat zijn naam en sleutel zijn.
Een companion is de node waarmee je berichten verstuurt. Die stuurt alleen een
advert als jij in de app op de advert-knop drukt. Kies de flood-advert:
repeaters geven die door, zodat nodes verder weg je leren kennen. Hun
antwoorden komen dan bij jou terug.

Repeaters sturen uit zichzelf een flood-advert, maar standaard slechts één keer per 47 uur.
Een rustige mesh kan er na je aansluiten een dag lang leeg uitzien. Om een
repeater eerder te zien, vraag je de eigenaar of je [lokale groep](/community/)
om een advert te sturen.

## 3. Er is een repeater binnen bereik {#reach}

Je companion geeft geen berichten door. Zonder repeater binnen bereik hoor je
alleen de radio's vlak bij je. Binnenshuis verkleinen muren het bereik.

- Neem de node mee naar buiten of naar een hoog raam, en stuur opnieuw een
  flood-advert.
- Zoek op de [kaarten](/map/) naar repeaters bij jou in de buurt, of vraag je
  [lokale groep](/community/) waar de dichtstbijzijnde repeater staat.
- Controleer of de antenne vastgeschroefd zit. Een radio die zonder antenne
  zendt, kan kapotgaan.

## 4. De app voegt nieuwe contacten toe {#auto-add}

In de app kun je instellen dat hij nieuwe contacten zelf toevoegt. Staat die
instelling uit, dan komen nodes die je hoort niet in je lijst. De app voegt ook
alleen nodes toe binnen zijn hoplimiet. Controleer beide in de instellingen
van de app.

## Controleer ook {#also}

**Bij een contact staat 'laatst gezien' dagen terug, terwijl hij actief is.** Bij
één van de 2 nodes staat de tijd verkeerd. Een companion neemt de tijd over van
je telefoon. Bij een repeater of room server stelt de eigenaar de tijd in: met
`clock sync` via een remote login, of met `time` via USB.

**Kom je er nog niet uit?** Vraag het je [lokale groep](/community/), of bekijk de
andere [problemen](/support/).
