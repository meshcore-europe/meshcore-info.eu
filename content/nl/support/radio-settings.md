---
title: Radio-instellingen
lead: 'Veelgestelde vragen over de radio-instellingen van een MeshCore-node: de preset van je gebied, SF7, coding rate, grootte van de path hash, zendvermogen, duty cycle, ruis en adverts. Onder elke vraag staat het antwoord, en de pagina die meer uitlegt.'
description: 'Veelgestelde vragen over de radio-instellingen van MeshCore: welke preset waar geldt, overstappen naar SF7, coding rate, grootte van de path hash, zendvermogen, duty cycle, noise floor, signaalwaarden, adverts en vertragingen. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '0771db1a'
  seeded: '2026-12-30'
  fields: {title: 'a8c7904c', lead: '212114a9', description: '5ba1cf95'}
  sections: ['83a99ea7', 'ce96bc7c', 'edfaf17a', 'a23f8a3e', 'dec70fa1', '015ec40c', '1c391449', 'ec7581ed', '5652fd71', 'fafdda53', 'de9ad7b3', 'f535baef', 'b13bfdc4', '4590fbab']
  blocks: ['83a99ea7', '4b024d86', '32b08b2c', '9a073628', '4400de51', '1d195d55', 'a5f2f1f5', '9720052e', 'ad89f583', 'b2b79153', 'ac49f718', 'e9b86680', '0177170c', '63a1bd9b', '42ca2b7c', '60188d58', '0177170c', '05ec54cc', 'a468d204', '65aaec27', '54a50d4a', '0177170c', 'b97235ab', 'a9c7bb30', '03f3806c', '673da7f9', '6f292151', '678c1fee', '80a52534', '9928c657', '59120be7', 'aa1db617', '86a9e13c', '276afd18', 'd1853a2a', '5475b40c', '60463856', '663fe124', '045ef9c4', '68922a48', '46016ae9', '9cd26bd2', 'e89ae7d1', '82ac9fbc', 'c4f35fc1', 'e79a956f', '89c3b650', 'aea4caa1', '6a11ea46', 'cecbdbf2', '35b46cab', '89c7ad55', '6c9c6138', '085c136e', '5d6d88e8', 'd08eb87b', 'ed67eb96', '54e54282', '11299755', 'd08eb87b']
---

Deze pagina volgt MeshCore-firmware 1.19.0.

## Welke radio-instellingen gelden hier, of waar ik naartoe reis? {#which-settings}

Dat verschilt per gebied, want elk gebied kiest zijn eigen preset. Zoek de jouwe op bij [Aanbevolen instellingen](/guides/settings/). Heeft je gebied ook een regio, dan staat die erbij. Wil je zien wat de repeaters bij jou in de buurt echt gebruiken, kijk dan op de kaart bij [Radio-instellingen en regio's](https://meshcore-analyzer.eu/#radio-settings) op meshcore-analyzer.eu. Vind je je land nergens, kies dan EU/UK (Narrow).

Ga je op reis, neem dan de preset van het gebied waar je naartoe gaat. Je hoort daar alleen nodes met dezelfde frequentie, bandbreedte en spreading factor. Vergeet niet om hem thuis weer terug te zetten.

Lees meer: [aanbevolen instellingen](/guides/settings/).

## Wat stel ik in na het flashen, en is er een checklist? {#after-flashing}

Op een companion zijn het maar 2 dingen: de preset van je gebied, en de regio als ze die bij jou gebruiken. In stap 5 van [Aan de slag](/get-started/) zie je waar je dat doet.

Met een repeater ben je langer bezig, dus doe het terwijl hij nog op je bureau ligt. Op een dak kun je er lastig bij. Geef hem een nieuw admin-wachtwoord en een naam, zet de preset en zijn positie goed en stel de duty cycle in op 10%. Er is een checklist voor je repeater, met bij elke stap het commando waarmee je kijkt of het klopt.

Lees meer: [de checklist voor je repeater](/guides/repeater-checklist/).

## Waarom stappen gebieden over op SF7, en wat kost dat aan bereik? {#why-a-faster-preset}

Als het druk is, zenden nodes door elkaar heen en gaan er berichten verloren. Een pakket dat korter in de lucht is, heeft daar minder last van, en dat krijg je met een lagere spreading factor (SF). Neem een kort kanaalbericht. Met SF8, van EU/UK (Narrow), duurt dat ongeveer 0.5 seconden. Met SF7, van de Nederlandse preset, 0.23 seconden. Er passen dus meer berichten in dezelfde tijd.

Je komt er wel iets minder ver mee. Volgens de Nederlandse SF-test van maart 2026 hoort SF7 3 dB minder dan SF8. Toch kwam er in die test meer aan. Tussen dezelfde nodes haalde 59.6% van de traces het op SF7, en 33.5% op SF8.

Lees meer: [snellere preset of minder verkeer?](/guides/settings/#faster)

## Moet ik overstappen op SF7, ook met mijn companion? {#must-i-switch-preset}

Doe wat ze in jouw gebied doen, ook met je companion. Nodes horen elkaar alleen met dezelfde spreading factor. Zit iedereen om je heen op SF7 en jij nog op SF8, dan hoor je dus niets. Voor een repeater of room server is dat net zo.

Je hoeft het niet zelf te bedenken. De lokale groep spreekt een datum af en dan gaat iedereen tegelijk over. Tot die dag laat je alles staan. Nederland zit al op SF7, en Hamburg sinds 6 december 2026 ook. Gaat jouw gebied niet over, dan verander je niets.

Lees meer: [snellere preset of minder verkeer?](/guides/settings/#faster)

## Hoe zet ik mijn repeater en mijn companion op een andere preset? {#how-to-switch-preset}

Begin met de repeater en doe daarna pas je companion. Andersom kun je niet meer bij je repeater, want dan staan ze op verschillende waarden.

Log als admin in op de repeater, via de mesh of met een USB-kabel. Typ `set radio <freq>,<bw>,<sf>,<cr>` met de waarden van de nieuwe preset, en daarna `reboot`. Je vindt die waarden bij [Aanbevolen instellingen](/guides/settings/). Kijk ze twee keer na als je het via de mesh doet. Met een typefout kom je er alleen nog met een kabel in.

Op je companion kies je de nieuwe preset bij de radio-instellingen van de app. Staat hij er niet tussen, dan vul je de 4 waarden zelf in.

Lees meer: [snellere preset of minder verkeer?](/guides/settings/#faster)

## Moet de coding rate gelijk zijn, en is het CR5 of CR8? {#coding-rate}

Neem de coding rate die bij de preset van je gebied hoort. Bij EU/UK (Narrow) is dat 8, en bij de Nederlandse preset 5.

Staat hij bij jou anders dan bij een ander, dan hoor je elkaar nog steeds. In elk pakket staat namelijk met welke coding rate het is verstuurd, dus een node op CR5 kan een pakket met CR8 gewoon lezen. Bij de frequentie, de bandbreedte en de spreading factor werkt dat niet: die moeten gelijk zijn.

Hoger is niet vanzelf beter. Er gaat dan meer foutcorrectie mee, en daardoor is elk pakket langer in de lucht. CR8 kost daardoor meer zendtijd dan CR5.

Lees meer: [de preset komt overeen met je gebied](/support/repeater-hears-nothing/#preset).

## Path hash van 1, 2 of 3 bytes: welke stel ik in, en werken ze samen? {#path-hash-size}

In het pad van een bericht staat langs welke repeaters het is gegaan. Van elke repeater staat er een stukje van zijn sleutel in, en met deze instelling kies je hoe lang dat stukje is. Bij 1 byte zijn er maar 256 mogelijkheden, dus dan hebben repeaters vaak hetzelfde stukje. Bij 2 bytes zijn het er 65,536.

Neem wat ze in jouw gebied gebruiken. Dat staat bij [Aanbevolen instellingen](/guides/settings/), en sommige presets in de app zetten het zelf al op 2 bytes. Een langer stukje betekent wel dat er minder in het pad past: hoogstens 64 repeaters met 1 byte, 32 met 2 en 21 met 3.

Je kunt ze door elkaar gebruiken, zolang de repeaters firmware 1.14 of nieuwer hebben. Met 1.13 of ouder gooit een repeater berichten met 2 of 3 bytes weg.

Lees meer: [grootte van de path hash](/guides/settings/#path-hash).

## Hoeveel zendvermogen mag ik instellen, en hoeveel is verstandig? {#transmit-power}

Je mag 500 mW uitzenden (e.r.p.), en dat is 27 dBm. Het telt bij de antenne: het vermogen van je radio, plus de winst van je antenne, min wat er in de kabel verloren gaat. De grens geldt voor de band van de Europese presets en komt uit ERC Recommendation 70-03, gecontroleerd op 2 oktober 2026.

Hoeveel je radio geeft, stel je in met `set tx`, in dBm. De SX1262-chip gaat tot 22 dBm. Let op als er een extra versterker op je board zit, want dan komt er veel meer uit dan je instelt. Zoek dat op in de tabel van de maker en begin laag.

Harder zenden helpt maar één kant op: anderen horen jou, maar jij hoort hen niet beter. Hang je antenne liever hoger, of neem een betere. Daar heb je in allebei de richtingen iets aan.

Lees meer: [vermogen en je antenne](/repeater-guide/#erp).

## Duty cycle en zendtijd: wat betekenen ze, en waar zie ik ze? {#duty-cycle}

Je deelt de band met iedereen om je heen, dus er is een grens aan hoe lang je mag zenden. Die heet de duty cycle. In de band van de Europese presets is dat 10%, dus hoogstens 360 seconden per uur voor elk apparaat. Zo staat het in ERC Recommendation 70-03, gecontroleerd op 2 oktober 2026. De tijd dat je echt aan het zenden bent, heet zendtijd.

MeshCore bewaakt dat voor je, maar staat standaard op 50%. Typ daarom op elke repeater `set dutycycle 10`. Wil je weten hoeveel hij zendt en ontvangt, sluit hem dan aan met een USB-kabel en typ `stats-radio`.

Lees meer: [duty cycle](/repeater-guide/#duty-cycle).

## Noise floor, rxgain en AGC: wat is normaal, en wat stel ik in? {#noise-floor}

De noise floor is het geruis dat je node hoort als niemand zendt. Hoe meer geruis, hoe minder je hoort. Typ `stats-radio` om hem te zien. Het is een negatief getal in dBm, en lager is beter. Zit je op -110 of lager, dan is het een stille plek. Zit je boven -100, dan mist je repeater de zwakke nodes.

Kijk dan eerst of de ontvangst op volle sterkte staat. Typ `get radio.rxgain`, en als daar geen `on` uit komt, `set radio.rxgain on`. Dat kan uit staan als je een oudere repeater hebt bijgewerkt naar 1.14.1 of nieuwer zonder hem te wissen.

Staat er een sterke zender vlakbij, probeer dan `set agc.reset.interval 4`. De radio stelt zijn gevoeligheid dan elke 4 seconden opnieuw in. Standaard is dit 0, en dan staat het uit. Helpt het niet genoeg, zet dan een filter tussen de radio en de antenne.

Lees meer: [lees de noise floor uit](/support/repeater-hears-nothing/#noise).

## Welke signaalwaarden, RSSI en SNR, zijn goed? {#signal-values}

Kijk vooral naar de SNR, want die zegt of een bericht te lezen is. Het is het verschil tussen het signaal en het geruis, in dB. Onder de 0 is niet meteen slecht, want LoRa haalt ook een signaal onder het geruis er nog uit. De firmware houdt -10 dB aan als ondergrens op SF8, en -7.5 dB op SF7.

Zit je 10 dB boven die grens, dan zit je goed. Op SF8 is dat een SNR van 0 dB of hoger, en op SF7 een van 2.5 dB of hoger. Zit je ertussenin, dan komt je bericht de ene keer aan en de andere keer niet.

De RSSI zegt hoe sterk een signaal is, in dBm. Aan dat getal alleen heb je niet veel, dus leg het naast je noise floor. Is het signaal -105 dBm en je noise floor -115, dan zit het er 10 dB boven. Is je noise floor -100, dan zit hetzelfde signaal er 5 dB onder.

Lees meer: [controleer of hij antwoordt](/support/reach-repeater/#ping).

## Adverts: wat zijn het, hoe vaak, en waarom stuurt mijn repeater er geen? {#adverts}

Met een advert laat een node weten dat hij er is. Het is een kort pakket met zijn naam en zijn sleutel, zodat anderen hem aan hun contacten kunnen toevoegen. Een flood-advert wordt door repeaters doorgegeven. Een zero-hop-advert horen alleen de nodes die vlak bij je zijn.

Zie je niets van je repeater, dan is het waarschijnlijk nog geen tijd. Hij stuurt standaard elke 47 uur een flood-advert. Een nieuwe repeater stuurt ook elke 2 minuten een zero-hop-advert, tot je een instelling opslaat. Blijft het na die 47 uur stil, kijk dan of `flood.advert.interval` op 0 staat. Wil je er nu een sturen, typ dan `advert`.

Berichten doorgeven doet hij ook zonder adverts. Ze zijn er alleen om gevonden te worden, dus stuur er niet meer dan nodig.

Lees meer: [een repeater instellen](/repeater-guide/#config).

## Wat stel ik in voor rxdelay en txdelay? {#delays}

Laat ze gewoon staan, tenzij ze in jouw gebied iets anders gebruiken. Ze zorgen dat repeaters niet allemaal tegelijk zenden. Met `txdelay` wacht een repeater even voordat hij een flood doorgeeft, steeds een andere tijd. Dat staat standaard op 0.5. Zet je het hoger, dan botsen er minder berichten, maar het duurt ook langer voor ze aankomen. Voor directe berichten is er `direct.txdelay`, en dat staat op 0.3.

Met `rxdelay` laat een repeater die een pakket maar zwak hoorde, een ander voorgaan die het beter hoorde. Standaard is dit 0, en dan staat het uit. Volgens de firmware is het nog een experiment.

Lees meer: [een repeater instellen](/repeater-guide/#config).
