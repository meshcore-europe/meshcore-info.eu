---
title: Wat is MeshCore?
lead: MeshCore verstuurt tekstberichten via de radio, van node naar node. Je hebt geen internet of abonnement nodig.
description: MeshCore verstuurt tekstberichten via LoRa-radio, van node naar node, zonder internet of abonnement. Soorten nodes, routering, versleuteling en de 868 MHz-band.
eyebrow: MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6097329d'
  seeded: '2026-12-18'
  fields: {title: '06eda66b', lead: 'c0174569', description: '545865a8', eyebrow: '559ddc16'}
  sections: ['665d8e7c', '9e1e2d85', '0a55792c', 'f5ffff93', '84186b5b', '99466d49', 'f8008f48', 'e6b1bf13', 'be4643ed']
  blocks: ['b44e13e7', '55e4248c', 'c0324d05', 'b20e61c3', 'b7b981e6', '68ed3005', 'cabeb32d', 'b2ca68ba', '681d55b9', '4d086e7e', '0d0e2a8b', '0596f602', 'eec63bed', '183a79e4', '47910535', '1decc88c', 'deaadc06', '523a2859', 'da56063f', 'fad1588e', '431021a0', '83c03732', 'e908ca85', '8f79fbf9', 'd4b49252', '3323d83e', '857c37dc', '0c4d0dd2', 'bd238f09', '794792be', 'd0a691ed', '1a490368', '8bfa5fee', '053d85bc', '02f1fe2f', '875afc9c']
---

MeshCore is gratis software voor kleine LoRa-radio's. LoRa is een radiotechniek die kleine hoeveelheden data over grote afstanden verstuurt, met heel weinig stroom. Een radio met MeshCore heet een *node*. Je koppelt hem aan de app op je telefoon of laptop, of je gebruikt zijn eigen scherm en toetsenbord. Zo stuur je tekst naar mensen die kilometers verderop zitten. Er zit geen zendmast, router of provider tussen.

De software is open source. De ontwikkeling gebeurt op
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore), onder de
MIT-licentie.

## Wat MeshCore niet is {#not}

Heb je nog geen ervaring met radio? Dit zijn de dingen die mensen het vaakst van MeshCore
verwachten, maar die het niet doet.

- **Het is geen internet en geen telefoon.** MeshCore verstuurt korte tekstberichten,
  ongeveer zo lang als een sms op je telefoon. Geen spraak, foto's, video
  of websites, en je kunt geen gewoon telefoonnummer bereiken.
- **Het is geen hulpdienst.** Geen enkele hulpdienst belooft mee te
  luisteren op de mesh. We weten dat de mesh kan werken. Of hij in een
  noodsituatie werkt, weet niemand.
- **Het werkt niet meteen, en niet overal.** Een bericht springt van radio naar
  radio en kan een paar seconden duren, of helemaal niet aankomen. Of het
  aankomt, hangt af van de repeaters om je heen, van hoogte, gebouwen en je
  antenne. Een kleine radio binnenshuis bereikt vaak niemand. Een repeater op
  een dak reikt kilometers ver.
- **Het is geen dienst die iemand voor je draait.** Er is geen provider, geen
  helpdesk en geen garantie op dekking. De mesh bestaat waar mensen uit de
  community repeaters hebben geplaatst.
- **Niet alles op de mesh is privé.** Directe berichten zijn versleuteld. Maar
  Public en de hashtagkanalen kan iedereen lezen. De naam van je node en je
  gedeelde positie zijn zichtbaar voor iedereen binnen bereik.
  [Observers](/network/) geven wat ze horen door aan openbare kaarten. Het
  [deel over versleuteling](#encryption) legt uit wat privé blijft.
- **Het is niet onbeperkt.** Iedereen in een gebied deelt één radiokanaal, en
  de regels voor de [868 MHz-band](#band) beperken hoe lang elke radio mag zenden.
  Elk bericht gaat ten koste van de zendtijd van alle anderen. Bots, vaak
  verstuurde adverts en testberichten maken de mesh dus trager voor iedereen.
- **Het is geen Meshtastic.** Meshtastic is een ander systeem dat op
  grotendeels dezelfde boards draait. De twee kunnen niet met elkaar communiceren.

## De mesh in een minuut {#mesh}

Eén LoRa-radio reikt in een stad een paar kilometer, en vanaf een heuvel of dak
veel verder. Om verder te komen, geven radio's berichten aan elkaar door: dat
is een *mesh*. In MeshCore doen radio's die *repeaters* heten het doorgeven.
Een repeater die een bericht hoort, zendt het opnieuw uit. Zo kan het een hele
regio doorkruisen.

Niemand is eigenaar van de mesh. Elke node en elke repeater is van iemand uit
de community. De mesh reikt zo ver als hun repeaters.

## De 3 soorten node {#roles}

Je kiest wat voor node het wordt wanneer je de firmware erop zet. Je eerste node is een companion.

**Companion.** Je eigen radio. Hij maakt via Bluetooth of USB een koppeling met
de MeshCore-app op je telefoon of laptop. Sommige hebben een eigen scherm en
toetsenbord. In de app lees en typ je. De companion bewaart je contacten en
kanalen, en de berichten die binnenkwamen terwijl de app niet verbonden was.
Een companion geeft geen berichten voor anderen door.

**Repeater.** Een radio op een hoge plek die berichten voor iedereen doorgeeft.
De meeste werken op zonne-energie. Een eigen repeater heb je alleen nodig waar
de mesh nog niet komt. Hij heeft geen eigen app. Je stelt hem in via USB, of
je logt in met een wachtwoord en beheert hem via de radio. In de
[repeatergids](/repeater-guide/) lees je hoe.

**Room server.** Een klein prikbord op de mesh. Als je inlogt, krijg je de
berichten die je miste toen je buiten bereik was, tot de laatste 32. Hij
bewaart ze alleen in het geheugen. Na een herstart of stroomstoring zijn ze
dus weg. Een lokale groep gebruikt er een voor aankondigingen.

## Hoe een bericht zijn weg vindt {#routing}

Elke node heeft een geheime sleutel en een publieke sleutel. De publieke
sleutel is zijn identiteit. Een node maakt zich bekend met een *advert*:
een ondertekend pakket met zijn naam en, als je dat wilt, zijn positie. Iemand
verschijnt in je contacten zodra een van zijn adverts je bereikt heeft, of
als je zijn QR-code scant. In de app zit een knop om je eigen advert te
versturen.

Je eerste bericht aan een contact gaat als *flood* weg. Elke repeater die
het hoort, geeft het één keer door en voegt onderweg zijn eigen korte ID toe.
Het antwoord neemt die lijst met ID's mee terug. Vanaf dan volgen je berichten
aan dat contact de vastgelegde route, en zenden alleen de repeaters op die route.
Valt de route weg, dan doet de app opnieuw een flood. Elke richting heeft een
eigen route, dus je berichten en de antwoorden kunnen via verschillende
repeaters gaan.

De ontvanger bevestigt elk direct bericht. Bij een eerste bericht reist de
bevestiging mee met de route en gaat ze als flood terug. Daarna volgt ze de
route terug. Je app zet een bericht pas op aangekomen als de bevestiging
bij jou binnenkomt. De ander kan het dus al gelezen hebben terwijl je app nog wacht.
In dat geval is de bevestiging verloren gegaan, of was het signaal terug te zwak.

Adverts spelen geen rol bij de routering. Repeaters geven floods door en volgen routes
zonder ook maar één advert te hebben gehoord. Een advert, of een QR-code, zet je alleen
in iemands contacten. Die persoon heeft je publieke sleutel nodig om je een direct bericht te sturen.

Berichten in een kanaal zijn niet aan één adres gericht, dus ze gaan altijd als flood.
Niemand bevestigt ze: je ziet niet wie er een ontving, en een node buiten bereik mist
het voorgoed. Alleen een [room server](#roles) bewaart berichten voor later.

Repeaters onthouden wat ze kort geleden hebben doorgegeven. Komt een kopie via een andere route nog eens binnen, dan gooien ze die weg. Een bericht kan via maximaal 64 repeaters gaan, of 32 als de preset ID's van 2 bytes gebruikt.

## Versleuteling en privacy {#encryption}

Je directe berichten zijn end-to-end versleuteld: alleen jij en de ander
kunnen ze lezen. Van de ontvanger van een pakket ziet een repeater alleen een hint
van 1 byte.

Kanalen zijn versleuteld met een gedeelde sleutel. Wie ze kan lezen, hangt dus
af van wie die sleutel heeft:

- **Public** staat op elke companion ingesteld. De sleutel is openbaar, dus
  iedereen kan het lezen.
- **Hashtagkanalen**, zoals `#utrecht`, halen hun sleutel uit hun naam. Wie de
  naam kent, kan meedoen. Beschouw ze dus ook als openbaar.
- **Privékanalen** gebruiken een willekeurige sleutel die je zelf deelt,
  bijvoorbeeld als QR-code.

De naam van de afzender in een kanaalbericht is gewone tekst. Niets controleert die,
dus iedereen met de sleutel kan onder elke willekeurige naam schrijven. Een direct bericht is
ondertekend met de sleutel van de afzender, dus daar weet je wie het geschreven heeft.

Adverts zijn ondertekend, maar niet versleuteld. De naam van je node, en
zijn positie als je die deelt, ziet iedereen binnen bereik. Kies een naam die
niet meer zegt dan je wilt.

## De 868 MHz-band in Europa {#band}

In Europa gebruikt MeshCore een klein deel van de 868 MHz-band. Die band mag
iedereen zonder vergunning gebruiken. De Europese radiopreset, EU/UK (Narrow),
zit op 869.618 MHz met een kanaal van 62.5 kHz. Dat valt binnen de subband
869.40-869.65 MHz, die tot 500 mW e.r.p. toestaat. Een apparaat mag daar
hooguit 10% van de tijd zenden. Het
[juridische deel van de repeatergids](/repeater-guide/#legal) geeft de details
en de limieten per land.

Iedereen in een gebied gebruikt dezelfde preset, anders horen de radio's
elkaar niet. Sommige landen en regio's gebruiken een variant: je
[lokale groep](/community/) weet welke.

## Waar mensen het voor gebruiken {#uses}

- In contact blijven tijdens wandeltochten, op zee en op festivals waar het mobiele netwerk
  overbelast is of ontbreekt. Dit werkt ook
  [zonder repeater](/guides/without-a-repeater/).
- Een reservekanaal voor familie of buren als stroom of mobiele netwerken
  uitvallen. Op 28 april 2025 viel in Spanje en Portugal de stroom uit, op sommige plekken
  tot 20 uur lang. [Als de stroom dagenlang uitvalt](/guides/power-cut/)
  laat zien wat je vooraf regelt.
- Een reserve voor lokale overheden als hun gewone netwerken uitvallen. In
  Amsterdam testten [Waag en de gemeente](https://waag.org/en/project/nodenet/)
  dit van december 2025 tot mei 2026, met 30 MeshCore-nodes die
  bewoners thuis hadden staan.
  In Drenthe plaatsten [de veiligheidsregio en 2 bedrijven](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/) een
  repeater op de tv-toren bij Hoogersmilde om het te testen.
- Lokaal chatten op radio's die van mensen zelf zijn.
- Een zoek- en reddingsteam in contact houden waar geen mobiel netwerk is.
  MeshCore SAR, een community-app op [Projecten](/projects/), voegt kaarten en
  gedeelde locaties toe.
- Een afgelegen plek vanuit huis controleren. Repeaters en sensornodes geven hun
  accuspanning en andere metingen door als je erom vraagt.
- Een sensor in de gaten houden. Een sensornode draait de firmware van MeshCore om
  dingen te meten. Hij houdt een geschiedenis van zijn accuspanning bij. Log in als beheerder, dan
  waarschuwt hij je als de accu bijna leeg is. Waarschuwingen voor andere metingen
  voeg je toe met je eigen code.
- Iets op afstand schakelen, zoals een pomp. Dat voeg je met je eigen code toe aan de
  sensorfirmware.
- Experimenteren met radio, antennes, zonne-energie en opensourcesoftware.

Sommige overheden bouwen of testen een back-up op basis van MeshCore. We hebben deze voorbeelden in november 2026 gecontroleerd.

- Cycloon Gabrielle legde in Tairāwhiti, Nieuw-Zeeland, alle communicatie plat. In
  september 2025 noemde de crisisorganisatie van de regio MeshCore
  [een van minstens 6 reservemiddelen om te communiceren](https://www.scoop.co.nz/stories/AK2509/S00669.htm).
  Daarnaast bouwde ze repeaters op zonne-energie als ruggengraat.
- Het Duitse district Bad Kissingen
  [bouwt een tekstnetwerk op MeshCore](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html)
  voor overheden, hulpdiensten en vitale locaties. Brandweerkazernes
  sluiten als eerste aan.
- De gemeenteraad van Hilversum, in Nederland,
  [stemde met 34 tegen 1 voor een proef](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien)
  met een repeater op de raadhuistoren. De gemeente
  [evalueert die in het najaar van 2027](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/).
- 2 Nederlandse veiligheidsregio's, die de aanpak van een crisis organiseren,
  experimenteren met MeshCore:
  [Zuid-Limburg](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  en [Drenthe](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Volgens Drenthe is het te vroeg om te zeggen hoe of wanneer ze het kan gebruiken.
- In Dalfsen, ook in Nederland, voeren vrijwilligers
  [een pilot uit samen met de gemeenten](https://noodnetoverijssel.nl/).
  Ze zetten eerst spraakradio in en MeshCore als tweede laag voor tekst.

Of de mesh bij jou in de buurt werkt in een noodsituatie, weet niemand.

## Waar de gegevens vandaan komen {#data}

De zoekfunctie op de pagina [lokale groepen](/community/) zoekt plaatsen op in een kopie van
de gratis lijsten met plaatsen en postcodes van [GeoNames](https://www.geonames.org/),
met de licentie
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Die kopie staat op
deze site. Je zoekopdracht blijft altijd op je eigen apparaat, en er gaat geen verzoek naar
GeoNames.
