---
title: Mensen en het netwerk vinden
lead: 'Veelgestelde vragen over de mesh om je heen: wie er bij jou in de buurt actief is, van wie een repeater is, waar je een vraag stelt, bijeenkomsten en hoe je helpt. Onder elke vraag staat het antwoord, en de pagina die meer uitlegt.'
description: 'Veelgestelde vragen over de MeshCore-mesh om je heen: dekking en mensen bij jou in de buurt, van wie een repeater is, waar je vragen stelt, bijeenkomsten, projecten en hoe je helpt. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '0f3e9724'
  seeded: '2026-12-30'
  fields: {title: '9345e0f9', lead: '8467e656', description: '73ce1e16'}
  sections: ['83a99ea7', '70118670', '6510a7af', '6ac5611f', '33c18810', 'c2a5d9b3', 'ab42c239', '47ebec06', '077bd593', 'efeee8e6']
  blocks: ['83a99ea7', 'b2c9b4f9', '8777c9a8', '1c71a768', 'd58b35a2', 'a93b9822', 'c18e6c36', 'ec43ea66', '3b8af7ad', 'c1544a34', '83f2b84e', '8d9285ee', '7bb69d9e', 'ce469e93', '2bddafaa', '5f62b588', '85e92957', 'cc8701b8', 'd66319c3', '1b3a97e8', '9335d1dd', '2b10b6b1', 'f52525ce', '008732d7', 'a223a860', '2b27584a', '8de7a3c9', 'd5eb1b15', '45c6b872', 'b2213e08', '312386e6', '82e5b59a', '6745e3b8', '01f11977', '8d3ebc92', 'd4ff8105', '725c54df', 'e4479cf8', 'c3dfa08a']
---

Deze pagina volgt MeshCore-firmware 1.19.0.

## Is er iemand actief bij mij in de buurt, en is er dekking? {#around-me}

Dat zie je op een [dekkingskaart](/map/). Zoek je eigen buurt op, dan zie je welke nodes er staan en tot waar de mesh komt. Er zijn kaarten voor heel Europa en per land. [Nodes en verbindingen](https://meshcore-analyzer.eu/#links) op meshcore-analyzer.eu is er ook zo een.

Is het bij jou leeg op de kaart, dan kan er best iemand zitten. Een node komt er pas op als de eigenaar hem erop zet, of als een observer hem hoort. Een observer is een node die alles wat hij hoort doorstuurt naar internet, en die staat niet overal.

Vraag het daarom ook in je lokale groep. Die weet waar de repeaters staan en waar veel wordt geschreven. Heb je al een node, open dan Discover nearby nodes in de MeshCore-app. Die vraagt de repeaters die je direct kunt bereiken om te antwoorden, dus je ziet meteen welke dat zijn. Stuur daarna een bericht in een testkanaal en kijk of je antwoord krijgt.

Lees meer: [dekkingskaarten](/map/).

## Van wie is deze repeater, en is hij nog in de lucht? {#who-runs-repeater}

Zoek de repeater op naam op bij [Nodes](https://meshcore-analyzer.eu/#nodes) op meshcore-analyzer.eu. Op zijn pagina staat wanneer hij voor het laatst is gehoord, dus je ziet meteen of hij het nog doet. Je ziet er ook of de eigenaar hem heeft geclaimd.

Staat er geen eigenaar bij, vraag het dan in de lokale groep van dat gebied en zet de naam van de repeater erbij. Woon je dichtbij, dan kun je zelf testen of hij aanstaat. Log met je companion in als gast. Krijg je antwoord, dan doet hij het. Blijft het stil, dan weet je nog niets. Heeft de repeater een gastwachtwoord en vul je dat niet in, dan antwoordt hij ook niet.

Heb je er zelf een, maak het anderen dan makkelijk. Zet met `set owner.info` op je repeater hoe je te bereiken bent, en claim hem op de Analyzer. Dan hoeft niemand te zoeken.

Lees meer: [van wie is een repeater](/support/reach-repeater/#owner).

## Waar staat een handleiding voor beginners? {#beginners-guide}

Begin bij [Aan de slag](/get-started/). In 6 stappen kom je van een nieuw board bij je eerste bericht. Je kiest een board, zet MeshCore erop en installeert de app. Daarna koppel je je node, stel je de preset en de regio van je gebied in, en zeg je hallo.

Je kunt elke stap afvinken, dus stoppen en later verdergaan kan ook. Loop je ergens vast, dan staat in het laatste stuk van die pagina wat je kunt nakijken.

Lees meer: [aan de slag](/get-started/).

## Waar stel ik mijn vraag? {#where-to-ask}

Stel hem in je lokale groep. Ze kennen daar de instellingen van jouw gebied, ze weten waar de repeaters staan en je kunt er in je eigen taal terecht. Bij [Lokale groepen](/community/) vind je per land hun chats en forums.

Is er bij jou nog geen groep, of gaat je vraag over een ander land? Dan kun je naar de Discord van meshcore-info.eu. Kijk wel eerst bij [Hulp](/support/), want misschien staat het antwoord daar al.

Lees meer: [lokale groepen](/community/).

## Is er een bijeenkomst bij mij in de buurt? {#meeting-near-me}

Kijk bij [Bijeenkomsten](/meetings/). Daar staan de bijeenkomsten van lokale groepen in heel Europa, met de eerste bovenaan. Soms spreek je ergens af, soms is het online of in een kanaal. Je kunt altijd aansluiten.

Wil je er geen missen, zet ze dan in je eigen agenda. Er is een agendafeed voor heel Europa, voor je land en voor 1 groep. De tijden zijn de lokale tijden van de plek zelf. Staat er niets bij jou in de buurt, vraag dan in je lokale groep wanneer ze weer afspreken.

Lees meer: [bijeenkomsten](/meetings/).

## Hoe groot is de mesh, en hoe zie je dat? {#how-big-is-the-mesh}

Niemand weet precies hoe groot de mesh is. Er is geen centrale plek waar nodes zich melden, en een bericht is weg zodra het is aangekomen. Wat we wel weten, komt van observers. Dat zijn nodes die alles wat ze horen doorsturen naar internet.

Wat zij horen, zie je live bij [Het netwerk](/network/). In het echt is de mesh groter, want waar geen observer staat, tellen we niets. Komt er een observer bij, dan worden de cijfers vanzelf weer iets completer.

Lees meer: [het netwerk](/network/).

## Welke projecten bouwen op MeshCore? {#projects-on-meshcore}

Best veel: apps, analyzers, koppelingen met MQTT en Home Assistant, bibliotheken, aangepaste firmware en ontwerpen voor hardware. Bij [Projecten](/projects/) staat een selectie, met bij elk project een link naar de site of de code.

De makers zijn mensen uit de community, en elk project is van henzelf. Heb je ergens hulp bij nodig, dan moet je dus bij het project zelf zijn. Kies je voor aangepaste firmware, houd er dan rekening mee dat die anders kan werken dan de officiële MeshCore.

Lees meer: [projecten](/projects/).

## Hoe kan ik helpen? {#how-to-help}

Je kunt meehelpen aan de site en aan de mesh. Vrijwilligers maken meshcore-info.eu, en je kunt zo meedoen. Voeg je lokale groep toe, stel een apparaat of project voor, lees een vertaling na of maak een handleiding beter. Kleine dingen geef je door via een formulier op GitHub. Heb je daar geen account, zet het dan op Discord, dan pakt iemand het op.

De mesh help je het meest met een observer, want dan zien we op de kaarten wat er bij jou gebeurt. Een repeater helpt ook, maar alleen op een plek waar de mesh nog niet komt.

Lees meer: [meedoen](/contribute/).

## Helpt een backbone van snelle verbindingen de mesh? {#backbone}

Het klinkt logisch: een paar hoge repeaters met snelle verbindingen, en daaromheen kleine groepjes companions. Maar MeshCore kan dat niet in firmware 1.19.0. Een node heeft maar 1 radio, die op 1 frequentie staat. Met een bridge koppel je er 2 aan elkaar, maar die geeft alles door en maakt het dus niet rustiger.

Je komt wel een heel eind met wat er al staat. Zet minder repeaters neer en gebruik meer companions. Geef elke repeater alleen de regio's waar hij voor is, en stel een grens in aan het aantal hops.

Lees meer: [hub and spoke](/guides/hub-and-spoke/).
