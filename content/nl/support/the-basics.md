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

Met MeshCore stuur je tekstberichten via radio, van node naar node. Daar heb je geen internet en geen abonnement voor nodig. Het is gratis software voor kleine LoRa-radio's, en zo'n radio met MeshCore erop heet een node. LoRa is een radiotechniek die kleine beetjes data over grote afstanden stuurt en daar heel weinig stroom voor gebruikt.

Eén radio komt in een stad een paar kilometer ver, en vanaf een heuvel of een dak veel verder. Om nog verder te komen geven de radio's elkaars berichten door, en dat is de mesh. Die mesh is van niemand. Elke node is van iemand uit de community, en de mesh reikt zo ver als hun repeaters reiken.

Lees meer: [wat is MeshCore?](/about/)

## Wat is een repeater? {#what-is-a-repeater}

Een repeater is een radio op een hoge plek die berichten doorgeeft voor iedereen in de buurt. Hoort hij een bericht, dan zendt hij het opnieuw uit, en zo kan een bericht een hele regio door. Een repeater heeft geen eigen app. De eigenaar stelt hem in via USB, of logt in met een wachtwoord en beheert hem via de radio.

Een eigen repeater heb je alleen nodig op plekken waar de mesh nog niet komt.

Lees meer: [de soorten nodes](/about/#roles) en de [repeatergids](/repeater-guide/).

## Wat is een companion? {#what-is-a-companion}

Een companion is je eigen radio: de node waarmee je zelf berichten stuurt. Je koppelt hem via Bluetooth of USB aan de MeshCore-app op je telefoon of laptop, en sommige hebben zelf een scherm en een toetsenbord. Lezen en typen doe je in de app.

Je companion bewaart je contacten, je kanalen en de berichten die binnenkwamen toen de app niet verbonden was. Berichten van anderen geeft hij niet door. Je eerste node is een companion.

Lees meer: [de soorten nodes](/about/#roles) en [aan de slag](/get-started/).

## Wat is een observer? {#what-is-an-observer}

Een observer is een node die ook via MQTT doorstuurt wat hij hoort, over wifi. De [dekkingskaarten](/map/) en de MeshCore Analyzer zijn opgebouwd uit wat observers doorsturen. Bij [Observers](https://meshcore-analyzer.eu/#observers) op meshcore-analyzer.eu staan ze in een lijst, en elke observer erbij laat daar een stukje meer van de mesh zien.

In de standaardfirmware van MeshCore zit geen MQTT, dus op een observer draait firmware die dat toevoegt. Een repeater die ook observer is, blijft intussen berichten doorgeven. Het doorsturen gaat maar één kant op, en er komt niets terug op de mesh.

Lees meer: [MQTT op je observer](/guides/mqtt/).

## Wat is een kanaal? {#what-is-a-channel}

Een kanaal is een groepschat op de mesh. Het bestaat uit een naam en een sleutel. Public staat al in de app. Bij een hashtagkanaal zoals `#nl` volgt de sleutel uit de naam, dus wie dezelfde naam intypt, zit in hetzelfde kanaal.

Een privékanaal krijgt een willekeurige sleutel, en alleen de mensen aan wie jij die geeft kunnen meelezen. Een kanaalbericht komt aan bij wie op dat moment binnen bereik is. Niemand bevestigt de ontvangst, en een node die buiten bereik is, mist het bericht.

Lees meer: [kanalen vinden](/guides/channels/).

## Wat is een radiopreset? {#what-is-a-preset}

Een radiopreset is een set van 4 waarden: de frequentie, de bandbreedte, de spreading factor en de coding rate. Twee nodes horen elkaar alleen als de frequentie, de bandbreedte en de spreading factor gelijk zijn. Staat een van die anders, dan hoort je node niets, ook al staan de anderen vlak naast je.

Elk gebied kiest zijn eigen preset. Zoek dus op welke ze in jouw gebied gebruiken en stel die in de app in. Alleen de naam van de preset is niet genoeg, dus controleer de 4 waarden.

Lees meer: [aanbevolen instellingen](/guides/settings/).

## Wat is een flood? {#what-is-a-flood}

Een flood is een bericht dat elke repeater één keer doorgeeft. Je eerste bericht aan een contact gaat als flood, en elk kanaalbericht ook. Onderweg zet elke repeater zijn eigen korte ID erbij, en met het antwoord komt die lijst bij je terug. Je volgende berichten aan dat contact gaan dan over die route, en alleen de repeaters op die route zenden nog.

Elke flood kost zendtijd op elke repeater die hem hoort. Daarom kun je een bericht een regio meegeven, zodat het binnen dat gebied blijft. En daarom beperken repeaters hoe ver ze een flood doorgeven.

Lees meer: [hoe een bericht zijn weg vindt](/about/#routing).

## Ik heb een kastje met een antenne gevonden: wat is het? {#found-a-box}

Dat is waarschijnlijk een MeshCore-repeater: een radio die korte tekstberichten doorgeeft voor mensen in de buurt, zonder internet. Een vrijwilliger heeft hem daar neergezet. Meer dan berichten doorgeven doet het kastje niet. Het filmt niet, het neemt niets op en het werkt zonder wifi.

Doet het kastje geen kwaad, laat het dan staan. Is het beschadigd, gevallen of staat het in de weg, meld dat dan. Maak het niet open en neem het niet mee. Op het label staat wie ervoor zorgt. Zit er geen label op, vraag het dan in de lokale groep van je gebied.

Lees meer: [een kastje met een antenne gevonden?](/found-a-repeater/)
