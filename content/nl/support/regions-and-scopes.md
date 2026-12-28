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

Stel de regio in die ze in jouw gebied gebruiken, op je companion en ook op je repeater. Welke dat is, staat per gebied bij [Aanbevolen instellingen](/guides/settings/), en bij [Radio-instellingen en regio's](https://meshcore-analyzer.eu/#radio-settings) op meshcore-analyzer.eu zie je de regio's op een kaart. Je lokale groep weet het ook. Gebruikt niemand bij jou in de buurt regio's? Laat het veld dan leeg.

Een nieuwe companion heeft nog geen regio. Stel er 1 standaardregio op in. Die gaat dan mee met elk kanaalbericht dat je stuurt, met je flood-adverts en met je eerste bericht aan een contact. Op een repeater zet je elke regio die hij bedient, en verder geen.

Zonder regio kan je companion nog steeds alles lezen. Maar in een gebied waar repeaters berichten zonder regio niet doorgeven, hoort niemand jou.

Lees meer: [welke regio je instelt](/guides/regions/#which).

## Waar zijn regio's voor, en wat betekenen scope, home en default? {#what-are-regions}

Een regio is een korte code voor een gebied, zoals `nl` of `nl-nh`. Een bericht met een regio stopt aan de rand van die regio, want een repeater geeft het alleen door als hij die regio zelf ook heeft. Zo blijft er op andere plekken zendtijd vrij.

Regio en scope zijn 2 woorden voor hetzelfde. De regio is het gebied, en de scope van een bericht is de regio die het bericht heeft meegekregen.

Een repeater heeft er 2. De standaardregio komt op de floodpakketten die hij zelf verstuurt, zoals zijn adverts. De thuisregio zegt waar de repeater staat. In de standaardfirmware 1.19.0 verandert die niets aan wat de repeater doorgeeft. Een companion heeft alleen een standaardregio.

Lees meer: [waar regio's voor zijn](/guides/regions/#what).

## Wat doet region denyf *, en moet ik het instellen? {#region-denyf}

De ster in `region denyf *` staat voor berichten zonder regio. Na dat commando en `region save` geeft je repeater geen floodberichten zonder regio meer door. Berichten met een regio die hij heeft, gaan nog wel door, net als berichten op een geleerde route.

Stel het in als je lokale groep erom vraagt, en voeg eerst je regio's toe. Zonder regio's geeft je repeater daarna geen enkele flood meer door.

Het heeft wel een prijs. Iemand met een nieuwe companion heeft nog geen regio, en de berichten van die persoon geeft je repeater dan niet meer door. `set flood.max.unscoped 1` is milder: een bericht zonder regio komt dan nog langs 1 repeater en niet verder.

Lees meer: [berichten zonder regio](/guides/regions/#denyf).

## Krijg ik nog berichten van buiten mijn regio, en waarom zie ik berichten uit het buitenland? {#outside-my-region}

Ja. Je regio bepaalt hoe ver je eigen berichten komen. Wat je ontvangt, wordt er niet door gefilterd: je companion laat elk bericht zien dat bij hem aankomt, in elk kanaal dat je hebt.

Een bericht uit het buitenland komt bij je aan als de repeaters tussen jou en de afzender het doorgeven. Dat doen ze als het bericht een regio heeft die zij ook hebben, zoals `eu`. En ze doen het als het bericht geen regio heeft en zij zulke berichten doorlaten.

Lees meer: [wat je nog wel ontvangt](/guides/regions/#receive).

## Waar stel ik de regio in: in de app, op een T-Deck, op de repeater? {#where-to-set-region}

In de app open je de experimentele instellingen en vul je daar de standaardregio in.

Een T-Deck met de companion-firmware van MeshCore heeft in zijn eigen menu geen instelling voor de regio. Verbind de app één keer en stel de standaardregio daar in. De companion onthoudt hem, en berichten die je op het apparaat zelf typt krijgen hem mee.

Op een repeater doe je het met commando's, via USB of via een login op afstand. `region put <name>` voegt een regio toe, `region default <name>` stelt de standaardregio in, en `region save` slaat ze op. Bij [Aanbevolen instellingen](/guides/settings/) staan de commando's voor jouw gebied, klaar om te kopiëren.

Lees meer: [waar je hem instelt](/guides/regions/#where).

## Hoe bereik ik iemand in een andere regio of een ander land? {#other-region}

Bij een contact met wie je al berichten uitwisselt, verandert er niets. Je berichten volgen de route die al geleerd is, en op zo'n route kijkt een repeater niet naar de regio.

Een eerste bericht aan een nieuw contact gaat als flood en krijgt je standaardregio mee. Elke repeater tussen jou en de ander moet die regio hebben. Spreek dus een regio af waar jij en de ander allebei in vallen: de landcode binnen 1 land, of `eu` over de grens, als de repeaters onderweg die hebben. De ander stelt dezelfde regio in, want de bevestiging komt terug in de regio van de ander.

De radio houdt eerder op dan de regio's. Je bereikt je stad en je regio, en soms het buurland.

Lees meer: [iemand in een andere regio bereiken](/guides/regions/#reach).

## Welke IATA-code is van mij, en moet ik die instellen? {#iata-code}

Een IATA-code is de code van 3 letters van een luchthaven, zoals `AMS`. Alleen een observer heeft er een nodig, dus een repeater die aan de kaarten doorgeeft wat hij hoort. Aan de code zien de kaarten in welk gebied de observer staat. Neem de luchthaven die het dichtst bij je node ligt.

De code is geen regio en verandert niets aan welke berichten je node doorgeeft. Heb je alleen een companion, dan stel je er nooit een in.

Lees meer: [de instellingen van een observer](/guides/mqtt/#settings).

## Is er een lijst van alle regio's? {#list-of-regions}

Nee, er bestaat niet één lijst. Niemand deelt regio's uit, en elke lokale groep kiest zijn eigen codes.

De regio's die er voor jou toe doen, vind je op 3 plekken. Bij [Aanbevolen instellingen](/guides/settings/) staan de regio's per gebied, voor de gebieden die we kennen. Je lokale groep kent de regio's bij jou in de buurt. En met `region` op je eigen repeater zie je welke regio's hij heeft.

Lees meer: [vind de regio's om je heen](/guides/regions/#list).

## Kan ik een eigen regio maken, voor mijn dorp of voor een kanaal? {#own-region}

Ja. Een regio is alleen een naam, en een repeater leidt de sleutel af uit die naam. Je hoeft niets te registreren: met `region put my-village` en `region save` heb je hem gemaakt.

Een regio werkt alleen op de repeaters die hem hebben. Zet je hem op 1 repeater, dan komt een bericht met die regio daar niet verder. Spreek een nieuwe regio dus af met je lokale groep en zet hem op elke repeater in het gebied. Een repeater kan hoogstens 32 regio's hebben.

Een kanaal heeft in firmware 1.19.0 geen eigen regio op de companion. Wat je daar stuurt, krijgt je standaardregio mee.

Lees meer: [maak je eigen regio](/guides/regions/#own).
