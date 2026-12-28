---
title: Radio-instellingen
lead: 'Veelgestelde vragen over de radio-instellingen van een MeshCore-node: de preset van je gebied, SF7, coding rate, grootte van de path hash, zendvermogen, duty cycle, ruis en adverts. Onder elke vraag staat het antwoord, en de pagina die meer uitlegt.'
description: 'Veelgestelde vragen over de radio-instellingen van MeshCore: welke preset waar geldt, overstappen naar SF7, coding rate, grootte van de path hash, zendvermogen, duty cycle, noise floor, signaalwaarden, adverts en vertragingen. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5b98d966'
  seeded: '2026-12-28'
  fields: {title: 'a8c7904c', lead: '212114a9', description: '5ba1cf95'}
  sections: ['83a99ea7', '72f24f8f', '842654e6', 'a23f8a3e', 'dec70fa1', '1f7c4e64', '1c391449', '14196182', '5652fd71', 'fafdda53', 'de9ad7b3', 'f535baef', 'b13bfdc4', '4590fbab']
  blocks: ['83a99ea7', '4b024d86', '10323225', '9a073628', '4400de51', '1d195d55', '62574e98', '9720052e', 'ad89f583', 'b2b79153', 'ac49f718', 'e9b86680', '0177170c', '63a1bd9b', '42ca2b7c', '60188d58', '0177170c', '05ec54cc', 'a468d204', '12560691', '54a50d4a', '0177170c', 'b97235ab', 'a9c7bb30', '03f3806c', '673da7f9', '6f292151', '678c1fee', '80a52534', '9928c657', 'abcb6a4d', 'aa1db617', '86a9e13c', '276afd18', 'd1853a2a', '5475b40c', '60463856', '663fe124', '045ef9c4', '68922a48', '46016ae9', '9cd26bd2', 'e89ae7d1', '82ac9fbc', 'c4f35fc1', 'e79a956f', '89c3b650', 'aea4caa1', '6a11ea46', 'cecbdbf2', '35b46cab', '89c7ad55', '6c9c6138', '085c136e', '5d6d88e8', 'd08eb87b', 'ed67eb96', '54e54282', '11299755', 'd08eb87b']
---

Deze pagina volgt MeshCore-firmware 1.19.0.

## Welke radio-instellingen gelden hier, of waar ik naartoe reis? {#which-settings}

Elk gebied kiest zijn eigen radiopreset: een frequentie, een bandbreedte, een spreading factor en een coding rate. Bij Aanbevolen instellingen staat de preset per land en gebied, met de regio als het gebied er een gebruikt. Staat je land er niet bij? Gebruik dan EU/UK (Narrow).

Stel op reis de preset in van het gebied waar je bent. Je node hoort alleen nodes op zijn eigen frequentie, bandbreedte en spreading factor. Stel thuis je eigen preset weer in.

Lees meer: [aanbevolen instellingen](/guides/settings/).

## Wat stel ik in na het flashen, en is er een checklist? {#after-flashing}

Op een companion stel je 2 dingen in: de preset van je gebied, en de regio als het gebied er een gebruikt. Stap 5 van Aan de slag laat zien waar.

Een repeater heeft meer nodig: een nieuw admin-wachtwoord, een naam, de preset, de duty cycle op 10% en zijn positie. De checklist voor je repeater noemt elke controle, met het commando dat hem laat zien. Loop hem door terwijl de repeater nog op je bureau ligt, want een repeater op een dak is lastig te bereiken.

Lees meer: [de checklist voor je repeater](/guides/repeater-checklist/).

## Waarom stappen gebieden over op SF7, en wat kost dat aan bereik? {#why-a-faster-preset}

Op een drukke mesh botsen pakketten en gaan berichten verloren. Een lagere spreading factor (SF) verstuurt elk pakket in minder tijd. Een kort kanaalbericht duurt ongeveer 0.5 seconden op EU/UK (Narrow), dat SF8 gebruikt. Op de Nederlandse preset, die SF7 gebruikt, duurt het 0.23 seconden. In dezelfde zendtijd passen dus meer berichten.

De prijs is bereik. Volgens de schatting van de Nederlandse SF-test van maart 2026 hoort SF7 3 dB minder dan SF8. In die test kwamen op SF7 toch meer traces aan: 59.6% tegen 33.5% op SF8, op dezelfde paren nodes.

Lees meer: [snellere preset of minder verkeer?](/guides/settings/#faster)

## Moet ik overstappen op SF7, ook met mijn companion? {#must-i-switch-preset}

Je volgt je gebied. Een node hoort alleen nodes op zijn eigen spreading factor, dus een companion op SF8 hoort niets in een gebied dat op SF7 draait. Dat geldt voor elke node: companion, repeater en room server.

Een gebied stapt over op een datum die de lokale groep afspreekt, met elke node tegelijk. Tot die datum blijf je op de oude preset. Nederland gebruikt SF7, en Hamburg gebruikt het sinds 6 december 2026. Stapt jouw gebied niet over? Dan verander je niets.

Lees meer: [snellere preset of minder verkeer?](/guides/settings/#faster)

## Hoe zet ik mijn repeater en mijn companion op een andere preset? {#how-to-switch-preset}

Kies op je companion de nieuwe preset in de radio-instellingen van de app. Staat hij niet in de lijst? Typ de 4 waarden met de hand.

Typ op een repeater `set radio <freq>,<bw>,<sf>,<cr>` met de waarden van de nieuwe preset, en daarna `reboot`. De waarden staan bij Aanbevolen instellingen. Je kunt beide commando's als admin via de mesh sturen.

Zet eerst de repeater om en daarna je companion. Draait de repeater eenmaal op de nieuwe preset, dan bereikt een companion op de oude hem niet meer.

Lees meer: [snellere preset of minder verkeer?](/guides/settings/#faster)

## Moet de coding rate gelijk zijn, en is het CR5 of CR8? {#coding-rate}

Stel de coding rate in van de preset van je gebied. EU/UK (Narrow) gebruikt 8, de Nederlandse preset gebruikt 5.

De coding rate is de enige waarde van de preset die mag verschillen. Elk pakket noemt zijn eigen coding rate in de header, dus een node op CR5 ontvangt ook een pakket dat met CR8 is verstuurd. De frequentie, de bandbreedte en de spreading factor moeten wel gelijk zijn.

Een hogere coding rate voegt meer foutcorrectie toe aan elk pakket, en het versturen van het pakket duurt langer. CR8 kost dus meer zendtijd dan CR5.

Lees meer: [de preset komt overeen met je gebied](/support/repeater-hears-nothing/#preset).

## Path hash van 1, 2 of 3 bytes: welke stel ik in, en werken ze samen? {#path-hash-size}

De grootte van de path hash zegt hoeveel bytes van de prefix van elke repeater in het pad komen van een bericht dat je stuurt. Met 1 byte bestaan er 256 prefixen, en delen repeaters die. Met 2 bytes bestaan er 65,536.

Ze werken samen: een repeater met firmware 1.14 of later geeft elke grootte door. Firmware 1.13 en ouder laat een bericht met 2 of 3 bytes vallen.

Stel in wat je gebied gebruikt. Aanbevolen instellingen noemt het per gebied, en sommige presets in de app zetten 2 bytes voor je. Een bericht gaat langs hoogstens 64 repeaters met 1 byte, 32 met 2 en 21 met 3.

Lees meer: [grootte van de path hash](/guides/settings/#path-hash).

## Hoeveel zendvermogen mag ik instellen, en hoeveel is verstandig? {#transmit-power}

De grens is 500 mW uitgestraald vermogen (e.r.p.), dat is 27 dBm, in de band van de Europese presets. Dat volgt uit ERC Recommendation 70-03, gecontroleerd op 2 oktober 2026. Het telt wat de antenne verlaat: zendvermogen plus antennewinst, min kabelverlies.

`set tx` stelt het uitgangsvermogen van de radiochip in, in dBm. De SX1262-chip gaat tot 22 dBm. Een board met een extra versterker zendt veel meer dan het getal dat je instelt, dus bekijk eerst de tabel van de maker en begin laag.

Van meer vermogen gaat je node niet beter horen. Een hogere plek en een goede antenne helpen in beide richtingen.

Lees meer: [vermogen en je antenne](/repeater-guide/#erp).

## Duty cycle en zendtijd: wat betekenen ze, en waar zie ik ze? {#duty-cycle}

Zendtijd is de tijd die je node aan zenden besteedt. De duty cycle is het deel van de tijd dat hij dat mag doen. In de band van de Europese presets is dat 10%: hoogstens 360 seconden in elk uur, per apparaat. Dat volgt uit ERC Recommendation 70-03, gecontroleerd op 2 oktober 2026.

De begrenzer van MeshCore begint op 50%, dus stel op elke repeater `set dutycycle 10` in. `stats-radio`, via USB, toont de zendtijd die de node aan zenden en ontvangen heeft besteed.

Lees meer: [duty cycle](/repeater-guide/#duty-cycle).

## Noise floor, rxgain en AGC: wat is normaal, en wat stel ik in? {#noise-floor}

De noise floor is de radioruis die je node hoort als niemand zendt. `stats-radio` toont hem in dBm, en lager is stiller. Bij -110 of lager is je plek stil. Boven -100 mist je repeater de zwakke nodes die een stille repeater wel hoort.

`get radio.rxgain` hoort `on` te zeggen. Bij een repeater die zonder wissen naar 1.14.1 of later is geüpdatet kan het uit staan: `set radio.rxgain on`.

Naast een sterke zender reset `set agc.reset.interval 4` de versterkingsregeling elke 4 seconden. Die begint op 0, en dat is uit. Een filter tussen radio en antenne is de volgende stap.

Lees meer: [lees de noise floor uit](/support/repeater-hears-nothing/#noise).

## Welke signaalwaarden, RSSI en SNR, zijn goed? {#signal-values}

Kijk eerst naar de SNR: hoe ver het signaal boven of onder de ruis ligt, in dB. LoRa leest een signaal onder de ruis nog. De firmware rekent met -10 dB als laagste SNR op SF8 en -7.5 dB op SF7.

De firmware beoordeelt een verbinding op die grens als 0, en een verbinding 10 dB erboven als zeker. Op SF8 is een SNR van 0 dB of hoger dus goed, en op SF7 2.5 dB of hoger. Tussen de grens en die waarde komt een bericht een deel van de tijd aan.

RSSI is de sterkte van het signaal in dBm. Lees hem naast je noise floor. Een signaal van -105 dBm ligt 10 dB boven een vloer van -115, en 5 dB onder een vloer van -100.

Lees meer: [controleer of hij antwoordt](/support/reach-repeater/#ping).

## Adverts: wat zijn het, hoe vaak, en waarom stuurt mijn repeater er geen? {#adverts}

Een advert is het korte pakket waarin een node zijn naam en sleutel bekendmaakt. Een flood-advert reist via de repeaters. Een zero-hop-advert bereikt alleen de nodes binnen direct bereik.

Een repeater stuurt standaard elke 47 uur een flood-advert. Een nieuwe repeater stuurt ook elke 2 minuten een zero-hop-advert, tot je een instelling opslaat. Stuurt die van jou er geen? Dan staat `flood.advert.interval` op 0, of zijn er nog geen 47 uur voorbij. Met `advert` stuur je er nu een.

Een repeater geeft berichten door zonder adverts. Die zetten hem alleen in de contactenlijsten van anderen, dus houd het er weinig.

Lees meer: [een repeater instellen](/repeater-guide/#config).

## Wat stel ik in voor rxdelay en txdelay? {#delays}

Laat ze op de standaard staan, tenzij de instellingen van je gebied een andere waarde noemen. `txdelay` is de willekeurige wachttijd voordat een repeater een floodpakket doorstuurt: standaard 0.5. Een hogere waarde betekent minder botsingen tussen repeaters en een tragere mesh. `direct.txdelay` doet hetzelfde voor directe berichten, met 0.3.

`rxdelay` houdt pakketten vast die zwak binnenkwamen, zodat een repeater die het pakket goed hoorde eerst gaat. Het begint op 0, en dat is uit, en de firmware noemt het experimenteel.

Lees meer: [een repeater instellen](/repeater-guide/#config).
