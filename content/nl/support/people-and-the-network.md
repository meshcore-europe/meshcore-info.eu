---
title: Mensen en het netwerk vinden
lead: 'Veelgestelde vragen over de mesh om je heen: wie er bij jou in de buurt actief is, van wie een repeater is, waar je een vraag stelt, bijeenkomsten en hoe je helpt. Onder elke vraag staat het antwoord, en de pagina die meer uitlegt.'
description: 'Veelgestelde vragen over de MeshCore-mesh om je heen: dekking en mensen bij jou in de buurt, van wie een repeater is, waar je vragen stelt, bijeenkomsten, projecten en hoe je helpt. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'e2cd270d'
  seeded: '2026-12-29'
  fields: {title: '9345e0f9', lead: '8467e656', description: '73ce1e16'}
  sections: ['83a99ea7', '02b13651', '6f1b74c9', '6ac5611f', '33c18810', 'c2a5d9b3', 'ab42c239', '47ebec06', '077bd593', 'efeee8e6']
  blocks: ['83a99ea7', 'b2c9b4f9', '8777c9a8', '1c71a768', 'f7652cf5', 'a93b9822', 'c18e6c36', 'ec43ea66', '93510fbd', 'c1544a34', '83f2b84e', '8d9285ee', '7bb69d9e', 'ce469e93', '2bddafaa', '5f62b588', '85e92957', 'cc8701b8', 'd66319c3', '1b3a97e8', '9335d1dd', '2b10b6b1', 'f52525ce', '008732d7', 'a223a860', '2b27584a', '8de7a3c9', 'd5eb1b15', '45c6b872', 'b2213e08', '312386e6', '82e5b59a', '6745e3b8', '01f11977', '8d3ebc92', 'd4ff8105', '725c54df', 'e4479cf8', 'c3dfa08a']
---

Deze pagina volgt MeshCore-firmware 1.19.0.

## Is er iemand actief bij mij in de buurt, en is er dekking? {#around-me}

Open een [dekkingskaart](/map/) en zoek je eigen omgeving op. Op de kaartenpagina vind je de kaarten voor heel Europa en per land. Daarop zie je welke nodes er bij jou in de buurt staan en tot waar de mesh reikt. [Nodes en verbindingen](https://meshcore-analyzer.eu/#links) op meshcore-analyzer.eu is er een van.

Geen enkele kaart is compleet. Een node staat er pas op als de eigenaar hem heeft gepubliceerd, of als een observer hem heeft gehoord. Een observer is een node die via internet doorgeeft wat hij hoort. Een lege plek op de kaart betekent dus niet dat daar niemand zit.

Je lokale groep weet waar de repeaters staan en in welke kanalen het druk is. Heb je al een node? Stuur dan een bericht in een testkanaal en kijk wie er reageert.

Lees meer: [dekkingskaarten](/map/).

## Van wie is deze repeater, en is hij nog in de lucht? {#who-runs-repeater}

Zoek de repeater op naam bij [Nodes](https://meshcore-analyzer.eu/#nodes) op meshcore-analyzer.eu. Op zijn pagina zie je wanneer hij voor het laatst is gehoord, en dus of hij nog in de lucht is. Heeft de eigenaar de repeater daar geclaimd, dan staat dat er ook bij. Zo niet, dan staat er dat hij niet geclaimd is.

Staat er geen eigenaar bij? Vraag het dan in de lokale groep van dat gebied en noem de naam van de repeater. Met je eigen companion kun je ook zelf kijken of een repeater het doet. Log in als gast: krijg je antwoord, dan is hij in de lucht.

Heb je zelf een repeater staan? Zet dan in `set owner.info` hoe mensen je kunnen bereiken en claim hem op de Analyzer. Dan hoeft niemand naar je te zoeken.

Lees meer: [van wie is een repeater](/support/reach-repeater/#owner).

## Waar staat een handleiding voor beginners? {#beginners-guide}

Met [Aan de slag](/get-started/) ga je in 6 stappen van een nieuw board naar je eerste bericht. Je kiest een board, zet MeshCore erop en installeert de app. Daarna koppel je je node, stel je de preset en de regio van je gebied in, en zeg je hallo.

Lukt een stap niet, dan staat in het laatste deel van die pagina wat je kunt nakijken.

Lees meer: [aan de slag](/get-started/).

## Waar stel ik mijn vraag? {#where-to-ask}

Stel je vraag in je lokale groep. Daar kennen ze de radio-instellingen van je gebied, en ze weten waar de repeaters staan en welke kanalen actief zijn. Je krijgt bovendien antwoord in je eigen taal. Op de pagina [Lokale groepen](/community/) vind je de groepen per land, met hun chats en forums.

Speelt je vraag over de grens, of heeft je gebied nog geen groep? Stel hem dan op de Discord van meshcore-info.eu. Kijk wel eerst bij [Hulp](/support/), want misschien staat je vraag daar al met het antwoord erbij.

Lees meer: [lokale groepen](/community/).

## Is er een bijeenkomst bij mij in de buurt? {#meeting-near-me}

Op de pagina [Bijeenkomsten](/meetings/) staan de komende bijeenkomsten van lokale groepen in heel Europa, met de eerstvolgende bovenaan. Sommige zijn op locatie, andere online of in een kanaal. Iedereen kan meedoen.

De pagina heeft een agendafeed voor heel Europa, voor je land of voor 1 groep. Die kun je aan je eigen agenda toevoegen. Elke tijd die je ziet, is de lokale tijd van de bijeenkomst. Staat er niets bij jou in de buurt? Vraag dan in je lokale groep wanneer ze weer bij elkaar komen.

Lees meer: [bijeenkomsten](/meetings/).

## Hoe groot is de mesh, en hoe zie je dat? {#how-big-is-the-mesh}

De mesh houdt zelf niets bij. Een bericht gaat van node naar node en daarna is het weg. Wat je op kaarten en in cijfers ziet, komt van observers. Een observer is een node die ook via internet doorgeeft wat hij hoort.

Op de pagina [Het netwerk](/network/) staan live cijfers van de mesh in Europa, gemaakt van wat observers doorgeven. Die cijfers tellen alleen wat observers hebben gehoord, dus de echte mesh is groter. Elke nieuwe observer laat er weer een stukje meer van zien.

Lees meer: [het netwerk](/network/).

## Welke projecten bouwen op MeshCore? {#projects-on-meshcore}

Community's bouwen van alles op MeshCore: apps, analyzers, bridges naar MQTT en Home Assistant, bibliotheken, firmware-forks en hardware-ontwerpen. Op de pagina [Projecten](/projects/) staat een selectie, elk met een link naar de code of de site.

Elk project is van zijn eigen makers. De documentatie en de ondersteuning vind je dus op de pagina van het project zelf. Een firmware-fork is een aangepaste kopie van MeshCore en kan zich anders gedragen dan de officiële firmware.

Lees meer: [projecten](/projects/).

## Hoe kan ik helpen? {#how-to-help}

Vrijwilligers schrijven, controleren en vertalen meshcore-info.eu. Je kunt je lokale groep toevoegen, een apparaat of een project voorstellen, een vertaling nalezen of een handleiding verbeteren. Kleine wijzigingen geef je door via een formulier op GitHub. Heb je geen GitHub-account, meld het dan op Discord, dan pakt een vrijwilliger het op.

De mesh zelf help je met een observer, want daarmee komt er meer van de mesh op de kaarten. Een repeater helpt alleen op plekken waar de mesh nog niet komt.

Lees meer: [meedoen](/contribute/).

## Helpt een backbone van snelle verbindingen de mesh? {#backbone}

Het idee is een backbone van een paar hoge repeaters, met kleine cellen van companions eromheen. Dat kan MeshCore niet in firmware 1.19.0. Een node heeft 1 radio op 1 frequentie, en een bridge tussen 2 boards geeft alles door.

Je komt er wel dicht bij met wat je al hebt staan. Gebruik minder repeaters en meer companions, zet elke repeater alleen in de regio's die hij bedient, en stel hoplimieten in.

Lees meer: [hub and spoke](/guides/hub-and-spoke/).
