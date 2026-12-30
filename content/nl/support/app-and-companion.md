---
title: App en companion
lead: 'Veelgestelde vragen over de MeshCore-app en de node waarmee je berichten stuurt: welke app, de klok, je sleutel, GPS, contacten, Bluetooth, de piep, stroom en meer. Onder elke vraag staat het antwoord, en de pagina die meer uitlegt.'
description: 'Veelgestelde vragen over de MeshCore-app en je companion: welke app je installeert, de klok, je sleutel meenemen, GPS, contacten, Bluetooth, de piep, stroom sparen en uitzetten. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4444e2e'
  seeded: '2026-12-30'
  fields: {title: 'e16b55fe', lead: '375b6d1b', description: '6f6ad5a2'}
  sections: ['a3491512', 'e9d0ac41', '8798b780', '8ec1f6b0', 'fdf0ce04', 'de31978b', 'eba17bb3', 'a96240d0', '80393e6a', 'e4c4a992', 'b0f1df1f', '46e9d268', 'b6f8498b', 'da57b3d5']
  blocks: ['a3491512', '68cf8eae', '467e1346', 'f8918c93', 'c3fa70d5', 'cf29c198', 'f966d534', '0a3ddbae', '29ee265f', '0131d26a', '4047dbda', 'ec97e444', '7cf1247d', 'f35f3227', '79373962', 'ce35a826', '9836db2b', '97606252', '5bf733b5', 'c4b515c0', 'f1465572', '93017d1c', 'c85c82e9', 'de13c999', 'f14493ca', 'caa6bdca', 'b10f50c9', 'c9df922c', 'f13bc194', '4eb6dd12', '88dae6f3', '5803ada1', '36eb3392', '4d58f275', 'fe3ff45e', '88dae6f3', '833805a1', '9d7a256b', '83d8f7f9', '88dae6f3', 'e76c90b0', 'e28515a8', '13d25cf7', '5fad4842', '69462f75', '97e6f8d5', '7c7d93fb', 'd4950e2d', '3f211f24', '1a8d4397', 'b553f159', '09b48db7', 'b74fab9a', 'b7ee1905', 'a61e89f9', 'e10777c2', 'd5daebf9']
---

Deze pagina volgt MeshCore-firmware 1.19.0 en de officiële MeshCore-app 1.52.0. Menunamen kunnen per versie van de app een beetje verschillen.

## Welke app installeer ik, en wat is het verschil met KiekR? {#which-app}

Begin met de officiële MeshCore-app. Die is er voor Android, iPhone en iPad, Windows, macOS en Linux, en je kunt hem ook in je browser openen. Op je telefoon verbind je via Bluetooth met je companion. In de browser gebruik je een USB-kabel.

KiekR is een andere app, van een andere maker. Je stuurt er ook berichten mee, en je ziet er op een kaart waar je bereik hebt. Wil je dat, dan geeft hij wat hij hoort door aan analyzers. Hij is nog in bèta. Je zit er niet aan vast, want beide apps werken met dezelfde companion. Je kunt dus gewoon heen en weer.

Lees meer: [de officiële app](/apps/#official).

## De klok staat verkeerd: hoe stel ik de tijd in? {#clock-wrong}

Bij een companion hoef je niets te doen: die neemt de tijd van je telefoon over zodra je verbinding maakt met de app. Bij een repeater of room server zet de eigenaar de klok goed. Log in via de app en typ `clock sync`, of gebruik `time` als je er met een USB-kabel aan zit. Heeft een repeater geen klokmodule, dan is hij de tijd kwijt zodra de stroom uitvalt. Ook als hij aan blijft, gaat zijn klok langzaam verkeerd lopen. Doe het dus af en toe opnieuw.

Krijg je `ERR: clock cannot go backwards`, dan loopt de klok voor. Terugzetten mag niet van de firmware, die kan alleen vooruit.

Heeft je board geen klokchip, dan kun je daar toch omheen. Haal de stroom eraf, ook de batterij. Als het board weer aangaat, staat de klok op een oude datum en kun je hem goed zetten. Zolang een klok verkeerd staat, kan er bij een contact staan dat het dagen geleden is gezien, terwijl die persoon gewoon bezig is.

Lees meer: [een verkeerde klok](/support/no-nodes/#also).

## Hoe bewaar ik mijn sleutel en neem ik hem mee naar een nieuw apparaat? {#move-to-new-device}

Je privésleutel bepaalt wie je bent op de mesh, dus als je die meeneemt, blijf je dezelfde node. Exporteer hem in de app van je oude companion en bewaar hem op een veilige plek. Importeer hem daarna op je nieuwe board, bij de instellingen van de app. Voor je contacten verandert er niets, want zij herkennen je aan die sleutel.

Doe dit voordat je een board wist of opnieuw flasht. Ben je de sleutel kwijt, dan ben je voor iedereen een nieuwe node en moeten je contacten je opnieuw toevoegen. Geef de sleutel aan niemand en zet hem niet op een screenshot. Wie hem heeft, kan berichten sturen als jou.

Lees meer: [je sleutel op een companion](/support/change-key/#companion).

## Hoe zet ik GPS aan en deel ik mijn positie? {#gps-position}

GPS staat uit als je begint, ook als je board een ontvanger heeft. Ga in de app naar de instellingen, open Command Line en typ `gps on`. Heb je je positie maar 1 keer nodig, dan is `gps once` genoeg. Met `gps off` zet je hem weer uit.

Anderen zien je positie dan nog niet. Daarvoor zet je bij de instellingen van de app het delen van je positie aan, en dan gaat die mee met je advert. Heeft je board geen GPS, dan gebruikt het de positie die je in de app invult.

Lees meer: [elke kaart heeft een locatie nodig](/support/map/#location).

## Hoe voeg ik een contact toe en stuur ik iemand een bericht? {#add-a-contact}

Je kunt iemand pas een privébericht sturen als die persoon in je contacten staat, en jij in die van de ander. Sta je naast elkaar, dan is dat zo geregeld: scan elkaars QR-code. Woont de ander verder weg, vraag dan om in de app een flood-advert te sturen. Zodra dat bij jou binnenkomt, staat de naam in je lijst. Stuur er zelf ook een, zodat de ander jou krijgt.

Daarna open je het contact en typ je je bericht. Zie je de naam niet, terwijl er van twee kanten een advert is gestuurd? Kijk dan bij de instellingen van de app of hij mensen vanzelf toevoegt. Staat dat uit, dan voeg je de ander met de hand toe uit de lijst met gehoorde adverts.

Lees meer: [een contact toevoegen](/support/add-contact/).

## Bluetooth verbindt niet of valt steeds weg: wat nu? {#bluetooth-drops}

Kijk eerst of de goede firmware erop staat. Alleen een companion met de Bluetooth-versie maakt verbinding met de app. Een companion met de USB-versie, een repeater en een room server doen dat niet.

Heb je het board net opnieuw geflasht, dan kent je telefoon het nog van daarvoor. Verwijder de node bij de Bluetooth-instellingen van je telefoon, zet Bluetooth even uit en weer aan, en koppel opnieuw. De pincode staat op het scherm van je board. Heeft het geen scherm, dan is het `123456`. Valt de verbinding steeds weg, leg je telefoon dan dichter bij de node. Bij een Heltec V3 moet dat binnen een paar meter zijn, want die heeft een kleine Bluetooth-antenne.

Lees meer: [de app vindt je node niet of verliest de verbinding](/support/bluetooth/).

## Hoe zet ik de piep of de meldingen uit? {#notifications-and-beep}

Dat zijn 2 verschillende dingen: de piep komt uit je board, en de meldingen komen van je telefoon.

De piep zet je uit in de app. Ga naar de instellingen, open Command Line en typ `set buzzer off`. Met `set buzzer on` komt hij terug. Heeft je board een scherm, dan kan het ook in het menu op het board zelf.

De meldingen zet je uit op je telefoon, op dezelfde plek als bij je andere apps. Zoek daar de MeshCore-app op.

Lees meer: [instellingen op je companion](/apps/#companion).

## Hoe gaat de batterij van mijn companion langer mee? {#companion-power}

Het scherm en de GPS kosten stroom, dus begin daar. Het scherm gaat na 15 seconden vanzelf uit. Wil je dat korter, typ dan `set ui.auto_off_delay <seconds>` in Command Line. Vul geen `0` in, want dan blijft het scherm juist aan.

Heb je je positie niet nodig, zet GPS dan uit met `gps off`. Heb je hem af en toe nodig, typ dan `gps period <value>`. Hij slaapt dan tussen 2 metingen.

Je leest misschien ergens over `powersaving`. Dat commando is er alleen voor repeaters.

Lees meer: [instellingen op je companion](/apps/#companion).

## Hoe zet ik mijn apparaat uit? {#switch-off}

Typ `poweroff` in Command Line, bij de instellingen van de app. Je krijgt geen antwoord, maar je ziet dat de app de verbinding verliest. Dan staat hij uit. Je hebt er firmware 1.18 of nieuwer voor nodig.

Niet elk board kan zichzelf uitzetten. Blijft het jouwe aan, gebruik dan de aan-uitknop. Zit die er niet op, dan haal je de batterij los.

Lees meer: [instellingen op je companion](/apps/#companion).

## Mijn contactenlijst loopt vol met repeaters: hoe ruim ik op? {#contacts-full}

Je companion zet elke node waarvan hij een advert hoort in je contacten, dus ook alle repeaters. Je kunt zelf kiezen welke soorten hij toevoegt: mensen, repeaters, room servers of sensoren. Zet bij de instellingen van de app uit wat je niet nodig hebt. Mis je er later toch een, dan voeg je die met de hand toe uit de lijst met gehoorde adverts.

Gooi daarna weg wat er al in staat en je niet gebruikt. Er passen 350 contacten op een board, en op sommige boards 100 tot 300. Is het vol, dan kan de app het oudste contact vervangen. Favorieten blijven staan, dus maak een favoriet van iedereen die je wilt houden.

Lees meer: [een contact verschijnt niet](/support/add-contact/#missing).

## Kan ik een afzender of een kanaal blokkeren of dempen? {#block-or-mute}

Een kanaal waar je genoeg van hebt, verwijder je van je companion. Zonder de sleutel kan hij het niet meer lezen, dus je ziet er niets meer van. Wil je het later terug, dan voeg je het gewoon weer toe.

Eén persoon blokkeren lukt niet, want de firmware heeft daar in 1.19.0 geen lijst voor. Heb je last van rommel in een kanaal, meld het dan in je lokale groep. De eigenaar van een repeater kan zo'n kanaal of een pad tegenhouden met het pakketfilter.

Lees meer: [wat is de spam, en kan ik die blokkeren?](/support/messages-and-channels/#spam)

## Kan ik 1 apparaat met 2 telefoons gebruiken, of 2 apparaten? {#several-devices}

Je kunt 1 companion met 2 telefoons gebruiken, maar niet tegelijk. Verbreek de verbinding op de ene, dan kan de andere erbij. Je sleutel, contacten en kanalen staan op de companion zelf, dus die zie je op allebei.

Met berichten is dat anders. De companion geeft een bericht maar één keer af. Heb je het op de ene telefoon binnengehaald, dan zie je het op de andere niet meer.

Koop je een tweede companion, dan ben je op de mesh ook iemand anders. 2 companions hebben elk een eigen sleutel, eigen contacten en eigen kanalen, ook als je ze met dezelfde app gebruikt.

Lees meer: [één app tegelijk](/apps/#connection).

## Kost de app iets? {#app-cost}

Nee, de app is gratis en je kunt er zonder te betalen mee berichten sturen. Er is 1 ding waar je voor kunt betalen. Beheer je op Android of iPhone een repeater of room server via de radio, dan moet je steeds even wachten. Met een aankoop in de app haal je dat weg. Op Windows en macOS hoef je nooit te wachten.

De firmware op je board is ook gratis, en open source.

Lees meer: [wat de app kost](/apps/#cost).
