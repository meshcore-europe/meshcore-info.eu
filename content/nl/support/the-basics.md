---
title: De basis
lead: 'Wat MeshCore is en wat de woorden betekenen: node, repeater, companion, observer, kanaal, preset en flood. Onder elke vraag staat het antwoord, en de pagina die meer uitlegt.'
description: 'De basis van MeshCore in korte antwoorden: wat MeshCore is, en wat een repeater, een companion, een observer, een kanaal, een radiopreset en een flood zijn. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '24ea5d06'
  seeded: '2026-12-28'
  fields: {title: '4dde0394', lead: '61ca7cd1', description: 'ed5b3720'}
  sections: ['83a99ea7', '2a7e9180', 'b4d4129a', 'd68109cb', '0f423c39', '4f4d119c', 'bfb540a7', '59f9e9e0', 'c18151c9']
  blocks: ['83a99ea7', '432d0f0b', '2e2792ed', '958d67af', 'd868d3f7', '166957e9', 'ba3bb51f', 'a7ce02d6', 'a1f80426', '104ef3d6', 'dbc215ac', '996d00b3', '9ad5b437', '6f2313a8', '2198cd27', '9f210737', '00223886', 'f08cdd44', '4556ff3a', '63d7658e', '13a8b300', '9e785ec4', '7f0aa067', '6a174c3d', '4400de51', '9ae25082', 'a1ea5198', '293da383', 'ac6f1ae5', 'ed42195e', '0c9b4af0', 'eafe8bc9', 'e5b7616c']
---

Deze pagina volgt MeshCore-firmware 1.19.0.

## Wat is MeshCore? {#what-is-meshcore}

MeshCore verstuurt tekstberichten via radio, van node naar node. Het werkt zonder internet en zonder abonnement. Het is gratis software voor kleine LoRa-radio's, en een radio met MeshCore heet een node. LoRa is een radiotechniek die kleine hoeveelheden data over grote afstanden stuurt, met heel weinig stroom.

Eén radio haalt een paar kilometer in een stad, en veel verder vanaf een heuvel of een dak. Om verder te komen geven radio's berichten voor elkaar door: dat is de mesh. Die is van niemand. Elke node is van iemand uit de community, en de mesh komt zo ver als hun repeaters komen.

Lees meer: [wat is MeshCore?](/about/)

## Wat is een repeater? {#what-is-a-repeater}

Een repeater is een radio op een hoge plek die berichten doorgeeft voor iedereen eromheen. Een repeater die een bericht hoort, zendt het opnieuw, zodat het bericht een hele regio kan oversteken. Hij heeft geen eigen app: de eigenaar stelt hem in via USB, of logt in met een wachtwoord en beheert hem via de radio.

Een eigen repeater heb je alleen nodig waar de mesh nog niet komt.

Lees meer: [de soorten nodes](/about/#roles) en de [repeatergids](/repeater-guide/).

## Wat is een companion? {#what-is-a-companion}

Een companion is je eigen radio, de node waarmee je berichten stuurt. Hij koppelt met de MeshCore-app op je telefoon of laptop via Bluetooth of USB, en sommige hebben een eigen scherm en toetsenbord. In de app lees en typ je.

De companion bewaart je contacten en kanalen, en de berichten die binnenkwamen terwijl de app niet verbonden was. Hij geeft geen berichten door voor anderen. Je eerste node is een companion.

Lees meer: [de soorten nodes](/about/#roles) en [aan de slag](/get-started/).

## Wat is een observer? {#what-is-an-observer}

Een observer is een node die ook via MQTT meldt wat hij hoort, over wifi. De dekkingskaarten en de MeshCore Analyzer worden uit die meldingen opgebouwd. Elke observer laat daar een stukje meer van de mesh zien.

Standaard-MeshCore heeft geen MQTT: op een observer draait firmware die dat toevoegt. Een repeater blijft berichten doorgeven terwijl hij meldt. De melding gaat één kant op, en er komt niets terug op de mesh.

Lees meer: [MQTT op je observer](/guides/mqtt/).

## Wat is een kanaal? {#what-is-a-channel}

Een kanaal is een groepschat op de mesh. Het is een naam en een sleutel. Public staat al in de app. Bij een hashtagkanaal zoals `#nl` volgt de sleutel uit de naam, dus dezelfde naam geeft voor iedereen hetzelfde kanaal.

Een privékanaal krijgt een willekeurige sleutel, en alleen de mensen aan wie je die geeft kunnen meelezen. Een kanaalbericht bereikt de mensen die op dat moment binnen bereik zijn: niemand bevestigt het, en een node buiten bereik mist het.

Lees meer: [kanalen vinden](/guides/channels/).

## Wat is een radiopreset? {#what-is-a-preset}

Een radiopreset is 4 waarden samen: de frequentie, de bandbreedte, de spreading factor en de coding rate. Twee nodes horen elkaar alleen op dezelfde frequentie, bandbreedte en spreading factor. Wijkt een van die af, dan hoort je node niets, hoe dichtbij de anderen ook zijn.

Elk gebied kiest zijn preset, dus zoek op welke jouw gebied gebruikt en stel dezelfde in de app in. De naam van de preset alleen is niet genoeg: controleer de 4 waarden.

Lees meer: [aanbevolen instellingen](/guides/settings/).

## Wat is een flood? {#what-is-a-flood}

Een flood is een bericht dat elke repeater één keer doorgeeft. Je eerste bericht aan een contact gaat als flood, en elk kanaalbericht ook. Elke repeater voegt onderweg zijn eigen korte ID toe, en het antwoord brengt die lijst terug. Je volgende berichten aan dat contact volgen de vastgelegde route, en alleen de repeaters daarop zenden.

Elke flood kost zendtijd op elke repeater die hem hoort. Daarom kan een bericht een regio meedragen, die het in zijn gebied houdt. Daarom ook beperken repeaters hoe ver ze een flood doorgeven.

Lees meer: [hoe een bericht zijn weg vindt](/about/#routing).

## Ik heb een kastje met een antenne gevonden: wat is het? {#found-a-box}

Het is waarschijnlijk een MeshCore-repeater: een radio die korte tekstberichten doorgeeft voor mensen in de buurt, zonder internet. Een vrijwilliger heeft het daar neergezet. Berichten doorgeven is het enige wat het kastje doet. Het filmt niet en neemt niets op, en het werkt zonder wifi.

Een kastje dat geen kwaad doet, kan blijven waar het is. Meld het als het beschadigd is, is gevallen of in de weg zit, en maak het niet open en neem het niet mee. Op het label op het kastje staat wie ervoor zorgt. Zonder label vraag je het de lokale groep van je gebied.

Lees meer: [een kastje met een antenne gevonden?](/found-a-repeater/)
