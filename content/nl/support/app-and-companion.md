---
title: App en companion
lead: 'Veelgestelde vragen over de MeshCore-app en de node waarmee je berichten stuurt: welke app, de klok, je sleutel, GPS, contacten, Bluetooth, de piep, stroom en meer. Onder elke vraag staat het antwoord, en de pagina die meer uitlegt.'
description: 'Veelgestelde vragen over de MeshCore-app en je companion: welke app je installeert, de klok, je sleutel meenemen, GPS, contacten, Bluetooth, de piep, stroom sparen en uitzetten. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '2a76ccd2'
  seeded: '2026-12-28'
  fields: {title: 'e16b55fe', lead: '375b6d1b', description: '6f6ad5a2'}
  sections: ['a3491512', 'e9d0ac41', '39b60a98', '33c3276e', 'fdf0ce04', '8f0da633', '714711ea', 'a96240d0', '80393e6a', 'e4c4a992', 'b0f1df1f', '46e9d268', 'b6f8498b', 'da57b3d5']
  blocks: ['a3491512', '68cf8eae', '467e1346', 'f8918c93', 'c3fa70d5', 'cf29c198', '17b5f959', '0a3ddbae', '29ee265f', '0131d26a', '4047dbda', 'ec97e444', '80a63452', 'f35f3227', '79373962', 'ce35a826', '9836db2b', '97606252', '5bf733b5', 'c4b515c0', '65a7daa2', '93017d1c', 'c85c82e9', 'de13c999', '45af141a', 'caa6bdca', 'b10f50c9', 'c9df922c', 'f13bc194', '4eb6dd12', '88dae6f3', '5803ada1', '36eb3392', '4d58f275', 'fe3ff45e', '88dae6f3', '833805a1', '9d7a256b', '83d8f7f9', '88dae6f3', 'e76c90b0', 'e28515a8', '13d25cf7', '5fad4842', '69462f75', '97e6f8d5', '7c7d93fb', 'd4950e2d', '3f211f24', '1a8d4397', 'b553f159', '09b48db7', 'b74fab9a', 'b7ee1905', 'a61e89f9', 'e10777c2', 'd5daebf9']
---

Deze pagina volgt MeshCore-firmware 1.19.0 en de officiële MeshCore-app 1.52.0. Menunamen kunnen per versie van de app een beetje verschillen.

## Welke app installeer ik, en wat is het verschil met KiekR? {#which-app}

Installeer de officiële MeshCore-app. Die is er voor Android, iPhone en iPad, Windows, macOS en Linux, en er is een versie voor in de browser. Een telefoon verbindt via Bluetooth met je companion, en de webapp doet dat via een USB-kabel.

KiekR is een andere app, van een andere maker. Je kunt er ook berichten mee sturen. Daarnaast brengt hij dekking in kaart en kan hij wat hij hoort uploaden naar analyzers. KiekR is nog in bèta. Beide apps praten met dezelfde companion, dus je kunt er een proberen en daarna weer terug naar de andere.

Lees meer: [de officiële app](/apps/#official).

## De klok staat verkeerd: hoe stel ik de tijd in? {#clock-wrong}

Een companion neemt de tijd over van je telefoon zodra de app verbindt. Bij een repeater of room server zet de eigenaar de tijd: met `clock sync` via een login op afstand, of met `time` via USB.

De klok kan alleen vooruit. De firmware weigert een tijd die vroeger is dan de tijd die hij al heeft, en een repeater antwoordt dan met `ERR: clock cannot go backwards`.

Loopt de klok voor op een board zonder klokchip? Haal de stroom er dan af, ook de batterij. De node start daarna op een vaste datum in het verleden, en dan kun je de juiste tijd weer instellen. Tot die tijd kan er bij een contact staan dat het dagen geleden voor het laatst is gezien, terwijl die persoon actief is.

Lees meer: [een verkeerde klok](/support/no-nodes/#also).

## Hoe bewaar ik mijn sleutel en neem ik hem mee naar een nieuw apparaat? {#move-to-new-device}

Je privésleutel is je identiteit op de mesh. Exporteer in de app de privésleutel van je oude companion en bewaar hem op een veilige plek. Op het nieuwe board importeer je die sleutel bij de instellingen van de app. Je contacten bereiken je dan net als eerst, want ze herkennen je aan die sleutel.

Exporteer de sleutel voordat je een board wist of flasht. Zonder die sleutel is een geflasht board voor iedereen een nieuwe node, en moeten je contacten je opnieuw toevoegen.

Lees meer: [je sleutel op een companion](/support/change-key/#companion).

## Hoe zet ik GPS aan en deel ik mijn positie? {#gps-position}

Op een board met GPS staat de ontvanger uit totdat je hem zelf aanzet. Typ daarvoor `gps on` in Command Line, bij de instellingen van de app. Met `gps off` zet je hem weer uit, en met `gps once` bepaalt hij 1 keer je positie.

Met GPS aan deel je je positie nog niet. Je positie gaat alleen mee in een advert als positie delen aanstaat in de instellingen van de app. Een board zonder GPS gebruikt de positie die je in de app instelt.

Lees meer: [elke kaart heeft een locatie nodig](/support/map/#location).

## Hoe voeg ik een contact toe en stuur ik iemand een bericht? {#add-a-contact}

Vraag de ander om in de app een flood-advert te sturen. Zodra dat advert bij jou aankomt, staat de naam in je contacten. Stuur zelf ook een flood-advert, zodat de ander jou krijgt. Sta je naast elkaar? Scan dan de QR-code van het contact, dan heb je de radio er niet voor nodig.

Open daarna het contact en typ je bericht. Voor een direct bericht moeten jij en de ander allebei in elkaars contacten staan.

Lees meer: [een contact toevoegen](/support/add-contact/).

## Bluetooth verbindt niet of valt steeds weg: wat nu? {#bluetooth-drops}

Kijk eerst welke firmware erop staat. Alleen de companion-firmware voor Bluetooth praat via Bluetooth met de app. Een USB-companion, een repeater en een room server doen dat niet.

Lukt het koppelen niet meer nadat je het board opnieuw hebt geflasht? Verwijder de node dan uit de Bluetooth-instellingen van je telefoon, zet Bluetooth uit en weer aan, en koppel opnieuw. Een board zonder scherm heeft de pincode `123456`. Valt de verbinding steeds weg, houd je telefoon dan dicht bij de node.

Lees meer: [de app vindt je node niet of verliest de verbinding](/support/bluetooth/).

## Hoe zet ik de piep of de meldingen uit? {#notifications-and-beep}

De piep komt van het board en de meldingen komen van je telefoon. Dat zijn 2 aparte instellingen.

Heeft je board een buzzer, typ dan `set buzzer off` in Command Line, bij de instellingen van de app. Met `set buzzer on` zet je hem weer aan. Een board met een scherm heeft dezelfde schakelaar ook in zijn eigen menu.

De meldingen horen bij de app op je telefoon. Die zet je uit in de instellingen van je telefoon, bij de meldingen van de MeshCore-app.

Lees meer: [instellingen op je companion](/apps/#companion).

## Hoe gaat de batterij van mijn companion langer mee? {#companion-power}

Zet uit wat je niet gebruikt, en dat zijn het scherm en de GPS. Het scherm gaat na 15 seconden vanzelf uit. Die tijd verander je met `set ui.auto_off_delay <seconds>`. Met `0` blijft het scherm aan, en dat kost batterij.

Heb je je positie niet nodig, laat de GPS dan uit met `gps off`. Met `gps period <value>` slaapt de ontvanger tussen 2 posities in.

Het commando `powersaving` bestaat niet op een companion. Dat is er alleen voor een repeater.

Lees meer: [instellingen op je companion](/apps/#companion).

## Hoe zet ik mijn apparaat uit? {#switch-off}

Typ `poweroff` in Command Line, bij de instellingen van de app. Daar heb je firmware 1.18 of nieuwer voor nodig. Je krijgt geen antwoord terug: de node gaat uit en de app verliest de verbinding.

Het commando werkt alleen op een board dat zichzelf kan uitschakelen. Op een ander board gebruik je de aan-uitknop of trek je de batterij los.

Lees meer: [instellingen op je companion](/apps/#companion).

## Mijn contactenlijst loopt vol met repeaters: hoe ruim ik op? {#contacts-full}

Je companion voegt elke node toe waarvan hij een advert hoort, tenzij je dat anders instelt. In de instellingen van de app kies je welke soorten hij toevoegt: mensen, repeaters, room servers en sensoren. Zet de soorten uit die je niet wilt hebben. Die kun je daarna nog met de hand toevoegen vanuit de lijst met gehoorde adverts.

Verwijder daarna de contacten die je niet gebruikt. Op een board passen 350 contacten, en op sommige boards 100 tot 300. Is de lijst vol, dan kan de app het oudste contact dat geen favoriet is vervangen. Maak dus een favoriet van de mensen die je wilt houden.

Lees meer: [een contact verschijnt niet](/support/add-contact/#missing).

## Kan ik een afzender of een kanaal blokkeren of dempen? {#block-or-mute}

Van een kanaal dat je zelf hebt toegevoegd, kom je af door het van je companion te verwijderen. Zonder de sleutel kan je companion het kanaal niet lezen, dus dan blijft het stil. Wil je het terug, voeg het kanaal dan opnieuw toe.

Eén afzender blokkeren kan niet, want de companion-firmware houdt in 1.19.0 geen blokkeerlijst bij. Rommel in een kanaal wordt tegengehouden op de repeaters die het doorgeven. De eigenaar van een repeater kan een kanaal of een pad blokkeren met het pakketfilter.

Lees meer: [wat is de spam, en kan ik die blokkeren?](/support/messages-and-channels/#spam)

## Kan ik 1 apparaat met 2 telefoons gebruiken, of 2 apparaten? {#several-devices}

Een companion heeft maar 1 Bluetooth-verbinding tegelijk. Verbreek de verbinding met de eerste telefoon, dan kan de tweede verbinden. Je sleutel, je contacten en je kanalen staan op de companion, dus op de tweede telefoon zie je dezelfde.

Een bericht geeft de companion maar één keer aan de app. Wat de eerste telefoon al heeft opgehaald, zie je dus niet op de tweede.

2 companions zijn 2 nodes op de mesh. Elk heeft zijn eigen sleutel, contacten en kanalen, met welke app je hem ook verbindt.

Lees meer: [één app tegelijk](/apps/#connection).

## Kost de app iets? {#app-cost}

De app is gratis, en om berichten te sturen hoef je niets te kopen. Beheer je een repeater of room server via de radio, dan zit daar op Android en iPhone een wachttijd op. Die haal je weg met 1 aankoop in de app. In de versies voor Windows en macOS is dat al gratis ontgrendeld.

De firmware op je board is gratis en open source.

Lees meer: [wat de app kost](/apps/#cost).
