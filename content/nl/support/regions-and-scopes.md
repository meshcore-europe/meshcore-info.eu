---
title: Regio's en scopes
lead: 'Veelgestelde vragen over regio''s in MeshCore: welke je instelt, wat een scope is, wat region denyf doet, wat je nog ontvangt en hoe je een andere regio bereikt. Onder elke vraag staat het antwoord, en de pagina die meer uitlegt.'
description: 'Veelgestelde vragen over regio''s en scopes in MeshCore: welke regio je instelt op je companion en repeater, region denyf, berichten van buiten je regio, andere landen, IATA-codes en een eigen regio maken. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '2d3c6033'
  seeded: '2026-12-28'
  fields: {title: '72142362', lead: '3511b26f', description: '8398bdea'}
  sections: ['83a99ea7', '92f74f3e', '90b85b40', 'ba3d849d', '6e925390', 'f96a1ed7', '64941f65', '34f42e73', '62f1f5b4', '6d129e67']
  blocks: ['83a99ea7', 'b67991a9', '9dd20a62', '1b8b697f', '6d253f4c', 'cd294716', '034d0d8d', 'dcfadf0a', '520569c0', '69447622', '7e23bfd0', '502ccb93', '8b576137', 'de5a7c1e', '6c57859f', '656337c0', 'f3508808', 'bc94cc9a', '8d624d27', 'f5af6793', '374f51db', 'b02f64d4', 'cf9a4b2b', '45db6642', '57453182', 'd23bac96', 'f4a23039', '1707f6ee', '20293423', '04d8014f', '2c027670', 'b96e4b7e', '36466284', '0b618108', '932c07e4', '9f4bcf0c', 'a5da7bf5', '40c927c7', '83204c11', '76855692', '50d612c3', '7e000594', '42eea994']
---

Deze pagina volgt MeshCore-firmware 1.19.0.

## Welke regio stel ik in, en ook op mijn companion? {#which-region}

Vul de regio in die ze in jouw gebied gebruiken, op je companion en ook op je repeater. Zoek hem op bij [Aanbevolen instellingen](/guides/settings/), of kijk op de kaart bij [Radio-instellingen en regio's](https://meshcore-analyzer.eu/#radio-settings) op meshcore-analyzer.eu. In je lokale groep weten ze het ook. Gebruikt niemand bij jou regio's, laat het veld dan leeg.

Op een nieuwe companion staat nog niets. Vul er 1 in als standaardregio. Die gaat dan mee met alles wat je in een kanaal schrijft, met je flood-adverts en met je eerste bericht aan iemand. Op een repeater zet je alle regio's waar hij voor is, en verder geen.

Vergeet je het, dan merk je dat niet meteen. Je kunt alles nog lezen, maar in een gebied waar repeaters berichten zonder regio tegenhouden, komt jouw bericht bij niemand aan.

Lees meer: [welke regio je instelt](/guides/regions/#which).

## Waar zijn regio's voor, en wat betekenen scope, home en default? {#what-are-regions}

Zonder regio kan een bericht heel ver doorgaan, ook naar plekken waar niemand er iets aan heeft. Met een regio blijft het in de buurt. Dat is een korte code voor een gebied, zoals `nl` of `nl-nh`. Een repeater geeft je bericht alleen door als hij die regio ook heeft, dus aan de rand stopt het. Zo is er ergens anders weer ruimte.

Je komt ook het woord scope tegen. Het zijn 2 woorden voor hetzelfde: de scope van een bericht is de regio die het heeft meegekregen.

Op een repeater stel je er 2 in. De standaardregio, of default, gaat mee met wat hij zelf verstuurt, zoals zijn adverts. De thuisregio, of home, zegt alleen waar hij staat. Voor wat hij doorgeeft maakt die in de standaardfirmware 1.19.0 niets uit. Op een companion heb je alleen de standaardregio.

Lees meer: [waar regio's voor zijn](/guides/regions/#what).

## Wat doet region denyf *, en moet ik het instellen? {#region-denyf}

Met `region denyf *` geeft je repeater geen berichten zonder regio meer door. De ster staat voor alles waar geen regio bij zit. Sla het op met `region save`. Berichten met een regio die hij heeft gaan nog gewoon door, en berichten over een bekende route ook.

Doe het alleen als je lokale groep dat zo heeft afgesproken. Zet eerst je regio's op de repeater, want anders geeft hij daarna geen enkele flood meer door.

Bedenk ook wie je ermee raakt. Iemand met een nieuwe companion heeft nog geen regio ingevuld, en komt dan niet meer langs jouw repeater. Wil je minder streng zijn, neem dan `set flood.max.unscoped 1`. Een bericht zonder regio komt dan nog langs 1 repeater, en daarna stopt het.

Lees meer: [berichten zonder regio](/guides/regions/#denyf).

## Krijg ik nog berichten van buiten mijn regio, en waarom zie ik berichten uit het buitenland? {#outside-my-region}

Ja, want je regio gaat alleen over wat je zelf verstuurt. Er wordt niets weggelaten uit wat je ontvangt. Alles wat bij je companion aankomt, zie je, in elk kanaal dat je hebt.

Een bericht uit het buitenland zie je als alle repeaters onderweg het hebben doorgegeven. Misschien had het een regio die zij ook hebben, zoals `eu`. Of het had geen regio, en houden die repeaters zulke berichten niet tegen.

Lees meer: [wat je nog wel ontvangt](/guides/regions/#receive).

## Waar stel ik de regio in: in de app, op een T-Deck, op de repeater? {#where-to-set-region}

In de app ga je naar de experimentele instellingen, en daar vul je de standaardregio in.

Op een T-Deck met de companion-firmware van MeshCore vind je het niet in het menu. Verbind hem één keer met de app en vul het daar in. Hij onthoudt het, ook voor berichten die je daarna op het apparaat zelf typt.

Op een repeater gebruik je commando's. Je typt ze via een USB-kabel of nadat je hebt ingelogd in de app. Met `region put <name>` voeg je een regio toe, met `region default <name>` kies je de standaardregio, en met `region save` sla je alles op. Bij [Aanbevolen instellingen](/guides/settings/) staan de commando's voor jouw gebied al klaar, dus je hoeft ze alleen te kopiëren.

Lees meer: [waar je hem instelt](/guides/regions/#where).

## Hoe bereik ik iemand in een andere regio of een ander land? {#other-region}

Heb je al contact, dan hoef je niets te doen. Je berichten gaan over een route die je node al kent, en daar kijkt geen repeater naar de regio.

Bij iemand nieuw ligt dat anders. Je eerste bericht gaat als flood, met jouw standaardregio erbij, en elke repeater onderweg moet die hebben. Spreek dus een regio af waar je allebei in zit. Binnen 1 land is dat de landcode, en over de grens `eu`, als de repeaters onderweg die hebben. De ander vult dezelfde in, want de bevestiging terug krijgt de regio van de ander mee.

Verwacht er niet te veel van, want de radio is eerder op dan de regio's. Je stad en je regio haal je, en soms het buurland.

Lees meer: [iemand in een andere regio bereiken](/guides/regions/#reach).

## Welke IATA-code is van mij, en moet ik die instellen? {#iata-code}

Heb je alleen een companion, dan hoef je hier niets mee. Je hebt zo'n code alleen nodig voor een observer: een repeater die ook aan de kaarten doorgeeft wat hij hoort. Het is de code van 3 letters van een luchthaven, zoals `AMS`. Aan die code zien de kaarten in welk gebied je observer staat. Neem de luchthaven die het dichtst bij je is.

Haal hem niet door elkaar met een regio. Voor welke berichten je node doorgeeft, maakt de code niets uit.

Lees meer: [de instellingen van een observer](/guides/mqtt/#settings).

## Is er een lijst van alle regio's? {#list-of-regions}

Nee, want niemand deelt ze uit. Elke lokale groep kiest zijn eigen codes, dus één lijst voor alles bestaat niet.

Welke jij nodig hebt, vind je op 3 plekken. Kijk eerst bij [Aanbevolen instellingen](/guides/settings/). Daar staan de regio's per gebied, voor zover wij ze kennen. Staat jouw gebied er niet bij, vraag het dan in je lokale groep. En heb je zelf een repeater, dan zie je met `region` welke erop staan.

Lees meer: [vind de regio's om je heen](/guides/regions/#list).

## Kan ik een eigen regio maken, voor mijn dorp of voor een kanaal? {#own-region}

Ja, je kunt er zo een maken, want een regio is niet meer dan een naam. Je hoeft hem nergens aan te vragen. Typ `region put my-village` op je repeater en daarna `region save`, en hij is er.

Je hebt er alleen pas iets aan als de repeaters om je heen hem ook hebben. Zet je hem op 1 repeater, dan stopt je bericht daar. Spreek het dus af met je lokale groep. Er passen hoogstens 32 regio's op een repeater.

Voor een kanaal kun je op je companion geen eigen regio kiezen, tenminste niet in firmware 1.19.0. Wat je in een kanaal schrijft, krijgt altijd je standaardregio mee.

Lees meer: [maak je eigen regio](/guides/regions/#own).
