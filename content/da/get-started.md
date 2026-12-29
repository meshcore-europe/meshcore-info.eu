---
title: Kom i gang
lead: Fra en ny radio til din første besked på meshen. Du skal bruge en lille LoRa-radio, en computer til at installere MeshCore på den og en telefon eller bærbar til appen.
description: Installer MeshCore på din radio fra browseren, par appen, indstil den radioforudindstilling og region, dit område bruger, og send din første besked.
eyebrow: 6 trin · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Disse trin følger firmware MeshCore 1.19.0. Menunavnene i appen kan variere lidt mellem versioner.

Disse ord går igen i hvert trin:

- Et **board** er den lille LoRa-radio, du køber. LoRa bærer korte beskeder langt med lidt strøm.
- **Firmware** er softwaren på boardet. At **flashe** er at installere den der.
- En **node** er et board, der kører MeshCore. Din bliver en **companion**: den node, du skriver fra.
- En **repeater** er en node, der sender andres beskeder videre.

## 1. Vælg et board {#device}

Vælg et board på [enhedssiden](/devices/), hvor der står companion. Du parrer det med din telefon eller bærbare via Bluetooth eller USB. Nogle boards har egen skærm og eget tastatur og virker uden telefon.

Tag 868 MHz-versionen. Antennen i æsken er fin.

Kører dit board Meshtastic nu? MeshCore erstatter det, og de 2 kan ikke tale sammen.

{{< callout type="warning" >}}
Sæt antennen på, før du tænder radioen. En LoRa-radio, der sender uden
antenne, kan ødelægge sin egen chip.
{{< /callout >}}

## 2. Installer MeshCore på det {#flash}

1. Slut boardet til computeren med et USB-datakabel. Nogle kabler lader kun, og så ser computeren ikke boardet.
2. Åbn [flasheren](/firmware/flasher/) i Chrome, Edge eller Opera.
3. Vælg dit board, og **Companion, Bluetooth** som rolle. Vælg **Companion, USB**, hvis du kun vil bruge det med kabel.
4. Vælg **Ny installation** til et nyt board, og tryk på **Forbind og flash**. Til nogle boards kopierer du i stedet en fil over på boardet; flasheren viser hvordan.

Vælg **Opdatering**, når du senere installerer en nyere version. Den beholder dine kontakter og din nøgle, som er det, andre genkender din node på. En ny installation sletter begge dele.

Stopper den halvvejs? Se [webflasheren virker ikke](/support/flasher/).

## 3. Installer appen {#app}

Den officielle MeshCore-app kører på Android, iOS, Windows, macOS og Linux. [MeshCore-apps](/apps/) linker til hver version og siger, hvad den koster. På en computer kan du også bruge [app.meshcore.nz](https://app.meshcore.nz) i Chrome eller Edge, med et USB-kabel.

Vi kan også godt lide [KiekR](https://kiekr.app/), en telefonapp til beskeder, som også kortlægger dækning. Den er i beta. De næste trin følger den officielle app.

## 4. Par din node {#pair}

Tænd din node, åbn appen og forbind til noden via Bluetooth. Når appen
beder om en PIN-kode:

- en node **med** skærm viser en PIN-kode, og den indtaster du;
- en node **uden** skærm bruger `123456`.

Giv derefter din node et navn. Alle på meshen kan se det, så udelad dit fulde navn og din adresse, medmindre du vil dele dem.

## 5. Indstil forudindstillingen og regionen for dit område {#preset}

**Forudindstillingen er påkrævet.** Den indstiller frekvensen og 3 andre radioværdier. Med andre værdier end noderne omkring dig hører du ingenting. Vælg den forudindstilling, dit område bruger, i appens radioindstillinger:

{{< presets >}}

Står dit land ikke på listen? Brug så **EU/UK (Narrow)**. Findes din forudindstilling ikke i appen? Skriv dens værdier ind i hånden.

**Indstil regionen, hvis dit område bruger en.** En region er en kort kode for det område, en besked er beregnet til, som `nl` for Holland. En ny companion har ingen, og i nogle områder kasserer repeatere en besked uden region. Så læser du andre, men dine egne beskeder kommer ikke igennem.

1. Find dit område i [anbefalede indstillinger](/guides/settings/), eller spørg din [lokale gruppe](/community/), hvilken kode du skal bruge.
2. Indtast den som standardregion, i appens eksperimentelle indstillinger.

Bruger dit område ikke regioner? Lad feltet stå tomt.

## 6. Sig hej {#hello}

1. **Annoncer dig selv.** Tryk på advert-knappen i appen, og vælg *flood*. En *advert* er en kort besked med din nodes navn. Repeatere sender en flood-advert videre, så folk længere væk kan tilføje dig.
2. **Skriv i Public.** Denne kanal er allerede i appen, og du behøver ingen kontakter for at bruge den. Alle, der modtager din besked, kan læse den.
3. **Giv din kontaktliste tid.** Nogen dukker op der, når deres advert når dig. Repeatere sender som standard en flood-advert hver 47. time, så en tom liste den første dag er normalt.
4. **Tilføj nogen i hånden.** Du behøver ikke vente på en advert: scan QR-koden for deres node med appen. [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) viser en på siden for hver node, den har hørt.
5. **Send en privat besked.** Åbn en kontakt, og skriv. Den anden person skal også have dig som kontakt.
6. **Tilføj en kanal.** Tryk på de 3 prikker øverst til højre i appen, vælg *Add Channel* og derefter *Join a Hashtag Channel*, og skriv navnet. Brug `#test` til at prøve dig frem. Din [lokale gruppe](/community/) ved, hvilke kanaler der er aktive i nærheden af dig, som `#nl`.

Vil du møde de andre ansigt til ansigt? Se [møderne](/meetings/) i nærheden af dig.

## Når noget ikke virker {#troubleshooting}

- **Appen finder ikke din node, eller parringen mislykkes.** Boardet har måske USB-versionen. Se [Bluetooth og parring](/support/bluetooth/).
- **Din kontaktliste er stadig tom efter 2 dage.** Se [ingen noder eller kontakter](/support/no-nodes/).
- **Du læser andre, og ingen svarer.** Din region er det første, du skal tjekke. Se [beskeder når ikke frem](/support/messages/#reach).
- **Noget andet.** [Hjælp](/support/) har en side for hvert problem, og din [lokale gruppe](/community/) kender meshen omkring dig.
