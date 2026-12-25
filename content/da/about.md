---
title: Hvad er MeshCore?
lead: MeshCore sender tekstbeskeder via radio, fra node til node. Det virker uden internet og uden abonnement.
description: MeshCore sender tekstbeskeder via LoRa-radio fra node til node, uden internet eller abonnement. Nodetyper, routing, kryptering og 868 MHz-båndet.
eyebrow: MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '12801d33'
  seeded: '2026-12-25'
  fields: {title: '06eda66b', lead: 'c0174569', description: '545865a8', eyebrow: '559ddc16'}
  sections: ['665d8e7c', '9e1e2d85', '0a55792c', '8bcb0f35', 'efbcc998', 'ed7ee065', '99466d49', '179c1163', 'e6b1bf13']
  blocks: ['b44e13e7', '55e4248c', 'c0324d05', 'b20e61c3', 'b7b981e6', '68ed3005', 'cabeb32d', 'b2ca68ba', '29800589', '62e5cecb', '0d0e2a8b', '0596f602', 'eec63bed', '183a79e4', '47910535', '1decc88c', '4c1e2720', 'da56063f', 'fad1588e', '52e0859f', '446e9527', 'aabff6fd', '10998bc8', 'ba7c6c43', 'a51c9c99', '431021a0', '83c03732', 'e908ca85', '8f79fbf9', 'd4b49252', '3323d83e', '857c37dc', '10d44ee6', 'bd238f09', '794792be', 'd0a691ed', '1a490368', '8bfa5fee', '053d85bc']
---

MeshCore er gratis software til små LoRa-radioer. LoRa er en radioteknik, der sender små mængder data over lange afstande med meget lidt strøm. En radio med MeshCore kaldes en *node*. Når du parrer den med appen på din telefon eller bærbare, eller bruger dens egen skærm og tastatur, sender den tekst til folk kilometer væk. Der er ingen mast, router eller udbyder imellem.

Softwaren er open source. Den udvikles på
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore) under
MIT-licensen.

## Hvad MeshCore ikke er {#not}

Er du ny inden for radio? Her er det, folk oftest forventer af MeshCore,
og som det ikke kan.

- **Det er ikke internettet eller en telefon.** MeshCore sender korte tekstbeskeder,
  cirka så lange som en sms på din telefon. Ingen tale, fotos, video
  eller hjemmesider, og du kan ikke ringe eller skrive til et almindeligt telefonnummer.
- **Det er ikke en nødtjeneste.** Ingen nødtjeneste lover at
  lytte med på meshet. Vi ved, at meshet kan virke. Om det virker i en
  nødsituation, ved ingen.
- **Det er ikke øjeblikkeligt og ikke overalt.** En besked hopper fra radio til
  radio og kan tage et par sekunder eller slet ikke nå frem. Om den kommer
  igennem, afhænger af repeaterne omkring dig, af højde, bygninger og din
  antenne. En lille radio indendørs når ofte ingen. En repeater på et tag
  når flere kilometer ud.
- **Det er ikke en tjeneste, som nogen driver for dig.** Der er ingen udbyder, ingen
  support og intet løfte om dækning. Meshet findes, hvor folk i
  fællesskabet har sat repeatere op.
- **Ikke alt i meshet er privat.** Direkte beskeder er krypterede, men
  alle kan læse Public og hashtag-kanalerne. Din nodes
  navn og delte position er synlige for alle inden for rækkevidde.
  [Observere](/network/) sender det, de hører, videre til offentlige kort.
  [Afsnittet om kryptering](#encryption) forklarer, hvad der forbliver privat.
- **Det er ikke ubegrænset.** Alle i et område deler én radiokanal, og
  reglerne for [868 MHz-båndet](#band) begrænser, hvor længe hver radio må sende.
  Hver besked tager sendetid fra alle andre. Bots, hyppige adverts
  og testbeskeder gør derfor meshet langsommere for alle.
- **Det er ikke Meshtastic.** Meshtastic er et andet system, der kører på
  stort set de samme boards. De to kan ikke tale sammen.

## Mesh-nettet på et minut {#mesh}

En LoRa-radio når nogle få kilometer i en by og meget længere fra en bakke
eller et tag. For at nå længere sender radioerne beskeder videre for hinanden.
Det kaldes et *mesh*. I MeshCore er det radioer kaldet *repeatere*, der sender
videre. Når en repeater hører en besked, sender den den igen. Så kan beskeden
krydse en hel region.

Ingen ejer mesh-nettet. Hver node og hver repeater tilhører en person i
fællesskabet. Mesh-nettet rækker så langt, som deres repeatere gør.

## Nodetyperne {#roles}

Du vælger, hvilken type node det bliver, når du installerer MeshCore på den. Din første node er en companion. Ud over de 3 nedenfor findes sensornoden, som måler ting: se [hvad folk bruger den til](#uses).

**Companion.** Din egen radio. Du parrer den med MeshCore-appen på din telefon
eller bærbare via Bluetooth eller USB. Nogle har deres egen skærm og tastatur.
I appen læser og skriver du. Companionen gemmer dine kontakter og kanaler og
de beskeder, der kom, mens appen ikke var forbundet. En companion sender ikke
beskeder videre for andre.

**Repeater.** En radio, der står højt og sender beskeder videre for alle. De
fleste kører på solenergi. Du behøver kun din egen, hvor mesh-nettet ikke når
ud endnu. Den har ingen app. Du sætter den op via USB, eller du logger ind med
en adgangskode og styrer den over radioen. [Repeater-guiden](/repeater-guide/)
viser hvordan.

**Room server.** En lille opslagstavle på mesh-nettet. Når du logger ind, får du
de indlæg, du gik glip af uden for rækkevidde, op til de seneste 32. Den gemmer
dem kun i hukommelsen, så en genstart eller et strømsvigt sletter dem. En lokal
gruppe bruger en room server til meddelelser.

## Sådan finder en besked vej {#routing}

Hver node har en hemmelig nøgle og en offentlig nøgle. Den offentlige nøgle er
nodens identitet. En node gør opmærksom på sig selv med en *advert*: en signeret
pakke med dens navn og, hvis du vil, dens position. En person dukker op i dine
kontakter, når en af deres adverts har nået dig, eller når du scanner deres
QR-kode. I appen er der en knap, så du kan sende din egen.

Din første besked til en kontakt sendes ud som en *flood*. Hver repeater, der
hører den, sender den videre én gang og tilføjer sit eget korte ID undervejs.
Svaret tager listen med ID'er med tilbage. Fra da af følger dine beskeder til den
kontakt den registrerede rute, og kun repeaterne på ruten sender. Når ruten
bryder sammen, sender appen en flood igen. Hver retning har sin egen rute, så
dine beskeder og svarene kan gå via forskellige repeatere.

Modtageren bekræfter hver direkte besked, og din app markerer den så som leveret. Nogle gange er det kun bekræftelsen, der går tabt på vejen tilbage. Den anden person har allerede læst din besked, mens din app stadig venter.

Beskeder til en kanal har ingen enkelt adresse, så de går altid ud som flood. Ingen bekræfter dem: du kan ikke se, hvem der har modtaget en, og en node uden for rækkevidde går glip af den for altid. Kun en [room server](#roles) gemmer indlæg til senere.

Repeatere husker, hvad de for nylig har sendt videre, og kasserer kopier,
der kommer igen ad en anden rute. En besked kan passere op til 64 repeatere,
eller 32, hvor forudindstillingen bruger ID'er på 2 bytes.

## Hvor langt en besked når {#reach}

Observere er noder, der rapporterer, hvad de hører, til [meshcore-analyzer.eu](https://meshcore-analyzer.eu/). Deres rapporter viser, hvor langt beskeder når i praksis. Tallene er fra den 25. december 2026.

Observere hørte omkring 590.000 forskellige pakker på 24 timer, fra 38 lande. Alene i kanalen Public skrev folk 7.500 til 9.500 beskeder om dagen i ugen før.

De fleste forbindelser er korte. Mere end halvdelen af forbindelserne mellem 2 noder er kortere end 20 km, og 9 ud af 10 er kortere end 100 km. Den længste forbindelse fra Holland, der virker i begge retninger, når 149 km, ind i Tyskland.

De fleste pakker når frem efter få hop. Et hop er et skridt fra en repeater til den næste. Halvdelen af alle adverts høres inden for 4 hop, og 9 ud af 10 inden for 8.

Du når altså din by og din region, og nogle gange nabolandet. Du chatter ikke med den anden ende af Europa, og det er med vilje: [regioner](/guides/settings/) holder beskeder lokale, og det efterlader sendetid til folk i nærheden.

## Kryptering og privatliv {#encryption}

Dine direkte beskeder er krypteret end-to-end: kun du og den anden person kan
læse dem. En repeater ser kun modtageren af en pakke som et hint på 1 byte.

Kanaler er krypteret med en delt nøgle. Hvem der kan læse dem, afhænger derfor
af, hvem der har nøglen:

- **Public** er sat op på alle companions. Nøglen er offentliggjort, så alle
  kan læse kanalen.
- **Hashtag-kanaler**, som `#utrecht`, får deres nøgle fra navnet. Alle, der
  kender navnet, kan deltage, så betragt dem også som offentlige.
- **Private kanaler** bruger en tilfældig nøgle, som du selv deler, for
  eksempel som en QR-kode.

Afsenderens navn i en kanalbesked er almindelig tekst. Intet kontrollerer det, så
alle med nøglen kan skrive under et hvilket som helst navn. En direkte besked er
signeret med afsenderens nøgle, så der ved du, hvem der skrev den.

Adverts er signerede, men ikke krypterede. Alle inden for rækkevidde kan se din
nodes navn og dens position, hvis du deler den. Vælg et navn, der ikke siger
mere, end du ønsker.

## 868 MHz-båndet i Europa {#band}

I Europa bruger MeshCore en lille del af 868 MHz-båndet, som alle må bruge uden licens. En *forudindstilling* er et færdigt sæt radioværdier. Den europæiske, EU/UK (Narrow), bruger 869.618 MHz med en kanal på 62.5 kHz. Den ligger i delbåndet 869.40-869.65 MHz, som tillader op til 500 mW e.r.p. En enhed må højst sende 10% af tiden der. [Den juridiske del af repeaterguiden](/repeater-guide/#legal) har detaljerne og grænserne for hvert land.

Alle i et område bruger det samme preset, ellers kan deres radioer ikke høre
hinanden. Nogle lande og regioner bruger en variant. Din
[lokale gruppe](/community/) ved hvilken.

## Hvad folk bruger det til {#uses}

- Hold kontakten på vandreture, til søs og på festivaler, hvor mobilnettet
  er overbelastet eller mangler. Det virker også
  [uden en repeater](/guides/without-a-repeater/).
- En reservekanal for familie eller naboer, når strømmen eller mobilnettet
  svigter. Den 28. april 2025 mistede Spanien og Portugal strømmen, nogle steder i
  op til 20 timer. [Når strømmen er væk i flere dage](/guides/power-cut/)
  viser, hvad du skal sætte op, før det sker.
- En reserve for lokale myndigheder, når deres sædvanlige net svigter. I
  Amsterdam testede [Waag og kommunen](https://waag.org/en/project/nodenet/)
  dette fra december 2025 til maj 2026 med 30 MeshCore-noder, som
  beboerne havde stående derhjemme.
  I Drenthe satte [sikkerhedsregionen og 2 virksomheder](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/) en
  repeater op på tv-tårnet ved Hoogersmilde for at teste det.
- Lokal chat på radioer, som folk selv ejer.
- Holde et eftersøgnings- og redningshold i kontakt, hvor der ikke er mobilnet.
  MeshCore SAR, en app fra fællesskabet under [Projekter](/projects/), tilføjer kort og
  delte positioner.
- Tjekke et fjerntliggende sted hjemmefra. Repeatere og sensornoder melder deres
  batterispænding og andre målinger, når du spørger.
- Holde øje med en sensor. En sensornode kører MeshCores firmware til at måle
  ting. Den gemmer en historik over sin batterispænding. Log ind som admin, så
  advarer den dig, når batteriet er ved at være fladt. Advarsler for andre målinger
  tilføjer du med din egen kode.
- Tænde eller slukke noget langt væk, for eksempel en pumpe. Det tilføjer du til
  sensorfirmwaren med din egen kode.
- Eksperimentere med radio, antenner, solenergi og open source-software.

Nogle myndigheder bygger eller tester en backup på MeshCore. Vi tjekkede
disse eksempler i november 2026.

- Cyklonen Gabrielle afbrød al kommunikation i Tairāwhiti, New Zealand. I
  september 2025 nævnte regionens beredskab MeshCore som
  [en af mindst 6 reserveformer for kommunikation](https://www.scoop.co.nz/stories/AK2509/S00669.htm).
  Beredskabet byggede også soldrevne repeatere som rygrad.
- Den tyske kreds Bad Kissingen
  [bygger et tekstnet på MeshCore](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html)
  til myndigheder, redningstjenester og kritiske steder. Brandstationerne
  kommer på først.
- Byrådet i Hilversum i Holland
  [stemte 34 mod 1 for et forsøg](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien)
  med en repeater i rådhustårnet. Kommunen
  [evaluerer forsøget i efteråret 2027](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/).
- 2 hollandske sikkerhedsregioner, som organiserer indsatsen ved en krise,
  eksperimenterer med MeshCore:
  [Sydlimburg](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  og [Drenthe](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Ifølge Drenthe er det for tidligt at sige, hvordan eller hvornår regionen kan bruge det.
- I Dalfsen, også i Holland, kører frivillige
  [et pilotprojekt sammen med kommunerne](https://noodnetoverijssel.nl/).
  De bruger taleradio som første lag og MeshCore som et andet lag til tekst.

Om meshet omkring dig virker i en nødsituation, ved ingen.
