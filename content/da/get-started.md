---
title: Kom i gang
lead: Fra en ny radio til din første besked på meshen. Du skal bruge en lille LoRa-radio, en computer til at installere MeshCore på den og en telefon eller bærbar til appen.
description: Installer MeshCore på din radio fra browseren, par appen, indstil den radioforudindstilling og region, dit område bruger, og send din første besked.
eyebrow: 6 trin · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Trinene er skrevet til MeshCore-firmware 1.19.0. I din version af appen kan menuerne hedde noget lidt andet.

Disse ord går igen i hvert trin:

- Et **board** er den lille LoRa-enhed, du køber. LoRa er en radioteknik, der sender korte beskeder over lang afstand og bruger lidt strøm.
- **Firmware** er softwaren, der kører på boardet. At lægge den ind hedder at **flashe**.
- En **node** er et board med MeshCore på. Den node, du selv sender beskeder med, hedder en **companion**.
- En **repeater** er en node, der sender andres beskeder videre.

## 1. Vælg et board {#device}

På [enhedssiden](/devices/) står der for hvert board, hvad det egner sig til. Vælg et, hvor der står companion. Du parrer det med din telefon eller bærbare via Bluetooth eller USB. Der findes også boards med egen skærm og eget tastatur, og til dem behøver du ingen telefon.

Tag versionen til 868 MHz. Med antennen, der følger med, kan du bare gå i gang.

Er der Meshtastic på dit board nu? Så skifter du det ud med MeshCore. Derefter kan du ikke længere tale med Meshtastic-noder.

{{< callout type="warning" >}}
Sæt altid antennen på først, og tænd først boardet bagefter. Når en LoRa-radio sender uden antenne, kan chippen gå i stykker.
{{< /callout >}}

## 2. Installer MeshCore på det {#flash}

1. Slut boardet til computeren med et USB-kabel. Hvis computeren ikke ser boardet, så prøv et andet kabel. Nogle kabler kan kun lade.
2. Åbn [flasheren](/firmware/flasher/) i Chrome, Edge eller Opera.
3. Vælg dit board og derefter rollen **Companion, Bluetooth**. Skal du kun bruge det med kabel, så vælg **Companion, USB**.
4. Til et nyt board vælger du **Ny installation** og trykker på **Forbind og flash**. Til nogle boards kopierer du selv en fil over på boardet. Så viser flasheren, hvordan du gør.

Vil du senere have en nyere version, så vælg **Opdatering**. Så beholder du dine kontakter og også den nøgle, andre genkender din node på. Med en ny installation mister du begge dele.

Virker det ikke, så se [webflasheren virker ikke](/support/flasher/).

## 3. Installer appen {#app}

Den officielle MeshCore-app findes til Android, iOS, Windows, macOS og Linux. På [MeshCore-apps](/apps/) står alle versioner, og hvad de koster. På en computer behøver du ikke installere noget: åbn [app.meshcore.nz](https://app.meshcore.nz) i Chrome eller Edge, og tilslut din node med et USB-kabel.

Vi kan også godt lide [KiekR](https://kiekr.app/). Med den app sender du beskeder og ser på et kort, hvor du har dækning. KiekR er stadig i beta og kun til telefonen. De næste trin handler om den officielle app.

## 4. Par din node {#pair}

Tænd din node, åbn appen, og opret forbindelse via Bluetooth. Hvis appen beder om en PIN-kode, står den på din nodes skærm. Har din node ingen skærm, er den `123456`.

Giv derefter din node et navn. Alle på meshen ser det navn, så brug helst ikke dit fulde navn eller din adresse.

## 5. Indstil din forudindstilling og region {#preset}

Din radio skal have de samme værdier som noderne omkring dig, ellers hører du ingenting. Det er det, **forudindstillinger** er til: med 1 valg bliver alle værdier rigtige. Vælg i appens radioindstillinger den forudindstilling, de bruger i nærheden af dig.

{{< presets >}}

Står dit land ikke på listen, så vælg **EU/UK (Narrow)**. Mangler din forudindstilling i appen, kan du også selv skrive værdierne ind.

I nogle områder skal du også bruge en **region**. Det er en kort kode for det område, din besked skal hen til, som `nl` for Holland. En ny companion har ingen endnu. Så kan du godt læse, hvad andre skriver, men repeatere, der ser på regionen, sender ikke dine beskeder videre.

1. Find dit område i [anbefalede indstillinger](/guides/settings/), eller spørg din [lokale gruppe](/community/), hvilken kode du skal bruge.
2. Skriv koden ind i appen som standardregion. Feltet findes i de eksperimentelle indstillinger.

Bruger de ikke regioner i nærheden af dig, så lad feltet stå tomt.

## 6. Sig hej {#hello}

1. **Vis, at du er der.** Tryk på advert-knappen i appen, og vælg *flood*. En *advert* er en kort besked med din nodes navn. Repeatere sender den videre, så folk længere væk også kan tilføje dig.
2. **Skriv noget i Public.** Den kanal er allerede i din app. Du behøver ingen kontakter til den, og alle, der modtager din besked, kan læse den.
3. **Giv din kontaktliste lidt tid.** Du ser først nogen, når du har modtaget en advert fra deres node. Repeatere sender som standard en hver 47. time, så den første dag kan din liste stadig være tom.
4. **Tilføj selv nogen.** Det går også uden advert: scan nodens QR-kode med appen. På [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) står den på siden for hver node, der er hørt der.
5. **Send en privat besked.** Åbn en kontakt, og skriv din besked. Den anden person skal også have dig som kontakt.
6. **Tilføj en kanal.** Tryk på de 3 prikker øverst til højre, vælg *Add Channel* og så *Join a Hashtag Channel*, og skriv navnet. Til en test bruger du `#test`. Din [lokale gruppe](/community/) ved, hvilke kanaler der er i nærheden af dig, som `#nl`.

Vil du også gerne møde de andre i virkeligheden? Så se, om der er et [møde](/meetings/) i nærheden af dig.

## Når noget ikke virker {#troubleshooting}

- **Appen finder ikke din node, eller parringen mislykkes.** Måske har du lagt USB-versionen på dit board. Læs videre i [Bluetooth og parring](/support/bluetooth/).
- **Din kontaktliste er stadig tom efter 2 dage.** Læs videre i [ingen noder eller kontakter](/support/no-nodes/).
- **Du læser andre, men ingen svarer.** Tjek først, om din region er rigtig. Læs videre i [beskeder når ikke frem](/support/messages/#reach).
- **Noget andet.** Under [Hjælp](/support/) er der en side for hvert problem, og din [lokale gruppe](/community/) kender meshen omkring dig.
