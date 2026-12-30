---
title: De basis
lead: 'Wat MeshCore is en wat de woorden betekenen: node, repeater, companion, observer, kanaal, preset en flood. Onder elke vraag staat het antwoord, en de pagina die meer uitlegt.'
description: 'De basis van MeshCore in korte antwoorden: wat MeshCore is, en wat een repeater, een companion, een observer, een kanaal, een radiopreset en een flood zijn. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5b1cc5c2'
  seeded: '2026-12-28'
  fields: {title: '4dde0394', lead: '61ca7cd1', description: 'ed5b3720'}
  sections: ['83a99ea7', '2a7e9180', 'b4d4129a', 'd68109cb', '4f397216', '4f4d119c', 'bfb540a7', '59f9e9e0', 'c18151c9']
  blocks: ['83a99ea7', '432d0f0b', '2e2792ed', '958d67af', 'd868d3f7', '166957e9', 'ba3bb51f', 'a7ce02d6', 'a1f80426', '104ef3d6', 'dbc215ac', '996d00b3', '9ad5b437', '6f2313a8', 'd302ec41', '9f210737', '00223886', 'f08cdd44', '4556ff3a', '63d7658e', '13a8b300', '9e785ec4', '7f0aa067', '6a174c3d', '4400de51', '9ae25082', 'a1ea5198', '293da383', 'ac6f1ae5', 'ed42195e', '0c9b4af0', 'eafe8bc9', 'e5b7616c']
---

Deze pagina volgt MeshCore-firmware 1.19.0.

## Wat is MeshCore? {#what-is-meshcore}

Met MeshCore stuur je tekstberichten zonder internet en zonder abonnement. Je bericht gaat via de radio van node naar node, net zo lang tot het bij de ander is. Je hebt er een kleine LoRa-radio voor nodig. Dat is een radio die korte berichten ver weg stuurt en weinig stroom gebruikt. Zet je MeshCore erop, dan heet hij een node. De software is gratis.

Eén radio komt in de stad een paar kilometer ver, en vanaf een dak of een heuvel een stuk verder. Daarna nemen andere radio's het over en geven ze je bericht door. Al die radio's samen heten de mesh. Er zit geen bedrijf achter: elke node is van iemand uit de community. Waar hun repeaters staan, daar kun je berichten sturen.

Lees meer: [wat is MeshCore?](/about/)

## Wat is een repeater? {#what-is-a-repeater}

Je eigen radio komt niet zo ver, en daarom staan er repeaters. Een repeater is een radio op een hoge plek die elk bericht dat hij hoort opnieuw uitzendt. Van repeater naar repeater kan je bericht zo een hele regio door. Er zit geen app bij een repeater. De eigenaar stelt hem in met een USB-kabel, of logt met een wachtwoord in via de radio.

Zelf heb je er pas een nodig als je op een plek woont waar de mesh nog niet komt.

Lees meer: [de soorten nodes](/about/#roles) en de [repeatergids](/repeater-guide/).

## Wat is een companion? {#what-is-a-companion}

Een companion is de radio die je zelf gebruikt, en daar begin je mee. Je koppelt hem via Bluetooth of USB aan de MeshCore-app op je telefoon of laptop. In die app lees en typ je je berichten. Er zijn ook companions met een eigen scherm en toetsenbord.

Je kunt de app gerust een tijdje dicht laten. Je companion bewaart je contacten en je kanalen, en ook de berichten die ondertussen binnenkomen. Berichten van anderen doorgeven doet hij niet, want dat is het werk van een repeater.

Lees meer: [de soorten nodes](/about/#roles) en [aan de slag](/get-started/).

## Wat is een observer? {#what-is-an-observer}

Wat er op de mesh gebeurt, zie je alleen als iemand meeluistert en het doorgeeft aan internet. Dat doet een observer: een node die alles wat hij hoort ook over wifi doorstuurt, met een techniek die MQTT heet. De [dekkingskaarten](/map/) en de MeshCore Analyzer zijn daarvan gemaakt. Je vindt alle observers bij [Observers](https://meshcore-analyzer.eu/#observers) op meshcore-analyzer.eu. Komt er een bij, dan zie je daar weer een stukje meer van de mesh.

Voor een observer heb je andere firmware nodig, want in de standaardfirmware van MeshCore zit geen MQTT. Is je observer ook een repeater, dan blijft hij gewoon berichten doorgeven. Hij stuurt alleen naar internet toe. Van internet komt er niets terug op de mesh.

Lees meer: [MQTT op je observer](/guides/mqtt/).

## Wat is een kanaal? {#what-is-a-channel}

Een kanaal is een groepschat op de mesh. Je doet mee als je de naam en de sleutel van het kanaal hebt. Public staat al in de app, dus daar kun je meteen lezen en schrijven. Bij een hashtagkanaal zoals `#nl` typ je alleen de naam. De sleutel volgt daaruit, dus iedereen met dezelfde naam zit bij elkaar.

Wil je onder elkaar blijven, maak dan een privékanaal. Dat krijgt een willekeurige sleutel, en alleen wie die van je krijgt kan meelezen. Een kanaalbericht komt aan bij iedereen die op dat moment bereik heeft. Je krijgt daar geen bevestiging van, en wie net geen bereik heeft, mist het.

Lees meer: [kanalen vinden](/guides/channels/).

## Wat is een radiopreset? {#what-is-a-preset}

Je radio hoort andere nodes alleen als hij op dezelfde waarden staat. Het zijn er 4: de frequentie, de bandbreedte, de spreading factor en de coding rate. Een preset zet ze in één keer goed. Staat een van de eerste drie verkeerd, dan hoor je niets, ook niet van een node die naast je ligt.

Elk gebied kiest zijn eigen preset. Zoek dus op welke ze bij jou in de buurt gebruiken en kies die in de app. Kijk daarna nog even of alle 4 waarden kloppen, want aan de naam alleen zie je dat niet.

Lees meer: [aanbevolen instellingen](/guides/settings/).

## Wat is een flood? {#what-is-a-flood}

Als je iemand voor het eerst een bericht stuurt, weet je node nog niet via welke repeaters dat moet. Daarom geeft elke repeater die het hoort het één keer door. Dat heet een flood. Onderweg zet elke repeater zijn eigen korte ID erbij, en met het antwoord krijgt jouw node die lijst terug. Je volgende berichten gaan over die route, en dan zenden alleen de repeaters op die route nog. Kanaalberichten gaan altijd als flood.

Een flood houdt elke repeater die hem hoort even bezig. Geef je bericht daarom een regio mee, dan blijft het binnen dat gebied. Repeaters doen zelf ook iets: ze stellen een grens aan hoe ver ze een flood doorgeven.

Lees meer: [hoe een bericht zijn weg vindt](/about/#routing).

## Ik heb een kastje met een antenne gevonden: wat is het? {#found-a-box}

Je hebt waarschijnlijk een repeater van MeshCore gevonden. Een vrijwilliger heeft hem daar opgehangen om korte tekstberichten door te geven voor mensen in de buurt, zonder internet. Het kastje filmt niet, neemt niets op en gebruikt geen wifi.

Zit het niemand in de weg, laat het dan gewoon hangen. Is het gevallen of beschadigd, of hangt het op een plek waar dat niet kan, meld het dan. Op het label staat bij wie. Is er geen label, vraag het dan in de lokale groep van je gebied. Maak het kastje niet open en neem het niet mee.

Lees meer: [een kastje met een antenne gevonden?](/found-a-repeater/)
