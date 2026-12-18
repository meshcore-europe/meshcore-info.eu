---
title: Hva er MeshCore?
lead: MeshCore sender tekstmeldinger via radio, fra node til node. Det fungerer uten internett og uten abonnement.
description: MeshCore sender tekstmeldinger via LoRa-radio, fra node til node, uten internett eller abonnement. Nodetyper, ruting, kryptering og 868 MHz-båndet.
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

MeshCore er gratis programvare for små LoRa-radioer. LoRa er en radioteknikk
som sender små mengder data over lange avstander, med svært lite strøm. En radio med MeshCore
kalles en *node*. Paret med appen på telefonen eller den bærbare PC-en din, eller med egen
skjerm og eget tastatur, sender den tekst til folk mange kilometer unna. Det er ingen mast, ruter eller leverandør imellom.

Programvaren er åpen kildekode. Den utvikles på
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore) under
MIT-lisensen.

## Hva MeshCore ikke er {#not}

Er du ny innen radio? Her er det folk oftest forventer av MeshCore, men som
det ikke gjør.

- **Det er ikke internett eller en telefon.** MeshCore sender korte tekstmeldinger,
  omtrent like lange som en SMS på telefonen. Ingen tale, bilder, video
  eller nettsider, og du kan ikke nå et vanlig telefonnummer.
- **Det er ikke en nødtjeneste.** Ingen nødtjeneste lover å lytte på
  meshen. Vi vet at meshen kan fungere. Om den fungerer i en nødsituasjon,
  vet ingen.
- **Det er ikke umiddelbart, og ikke overalt.** En melding hopper fra radio til
  radio og kan ta noen sekunder, eller ikke komme frem i det hele tatt. Om den
  kommer frem, avhenger av repeaterne rundt deg, av høyde, bygninger og antennen
  din. En liten radio innendørs når ofte ingen. En repeater på et tak når
  flere kilometer.
- **Det er ikke en tjeneste noen driver for deg.** Det finnes ingen leverandør,
  ingen brukerstøtte og ingen dekningsgaranti. Meshen finnes der folk i
  fellesskapet har satt opp repeatere.
- **Ikke alt på meshen er privat.** Direktemeldinger er kryptert, men
  Public og hashtag-kanalene kan leses av alle. Navnet på noden din og
  posisjonen du deler, er synlige for alle innen rekkevidde.
  [Observatører](/network/) rapporterer det de hører, til offentlige kart.
  [Avsnittet om kryptering](#encryption) forklarer hva som forblir privat.
- **Det er ikke ubegrenset.** Alle i et område deler én radiokanal, og
  reglene for [868 MHz-båndet](#band) begrenser hvor lenge hver radio får sende.
  Hver melding tar sendetid fra alle andre. Derfor gjør boter, hyppige adverts
  og testmeldinger meshen tregere for alle.
- **Det er ikke Meshtastic.** Meshtastic er et annet system som kjører på
  stort sett de samme kortene. De to kan ikke snakke med hverandre.

## Meshen på ett minutt {#mesh}

Én LoRa-radio når noen få kilometer i en by, og mye lenger fra en ås eller et
tak. For å nå lenger sender radioene meldinger videre for hverandre: det er en
*mesh*. I MeshCore er det radioer kalt *repeatere* som sender videre. En
repeater som hører en melding, sender den på nytt. Slik kan meldingen krysse
en hel region.

Ingen eier meshen. Hver node og hver repeater tilhører noen i miljøet. Meshen
rekker så langt som repeaterne deres gjør.

## De 3 nodetypene {#roles}

Du velger hva slags node det blir når du flasher den. Den første noden din er en companion.

**Companion.** Din egen radio. Du parer den med MeshCore-appen på telefonen
eller den bærbare via Bluetooth eller USB. Noen har egen skjerm og tastatur.
I appen leser og skriver du. Companion-noden lagrer kontaktene og kanalene
dine, og meldingene som kom mens appen ikke var tilkoblet. En companion sender
ikke meldinger videre for andre.

**Repeater.** En radio som står høyt og sender meldinger videre for alle. De
fleste går på solstrøm. Du trenger bare din egen der meshen ikke når ennå. Den
har ingen egen app. Du setter den opp via USB, eller logger inn med passord og
administrerer den over radio.
[Repeaterguiden](/repeater-guide/) viser hvordan.

**Room server.** En liten oppslagstavle på meshen. Når du logger inn, får du
innleggene du gikk glipp av mens du var utenfor rekkevidde, opptil de 32
siste. Serveren holder dem bare i minnet, så en omstart eller et strømbrudd
sletter dem. En lokal gruppe bruker en room server til kunngjøringer.

## Slik finner en melding fram {#routing}

Hver node har en hemmelig nøkkel og en offentlig nøkkel. Den offentlige
nøkkelen er nodens identitet. En node kunngjør seg selv med en *advert*: en
signert pakke med navnet og, hvis du vil, posisjonen. Noen dukker opp blant
kontaktene dine når en av deres adverts har nådd deg, eller når du skanner
QR-koden deres. I appen finnes en knapp for å sende din egen.

Den første meldingen du sender til en kontakt, går ut som en *flood*. Hver repeater
som hører den, sender den videre én gang og legger til sin egen korte ID underveis.
Svaret tar med seg denne listen med ID-er tilbake. Fra da av følger meldingene dine til
den kontakten den lagrede ruten, og bare repeaterne langs den sender. Når ruten
brytes, sender appen en ny flood. Hver retning har sin egen rute, så
meldingene dine og svarene kan gå via ulike repeatere.

Mottakeren bekrefter hver direktemelding. Ved den første meldingen følger bekreftelsen
med ruten og går tilbake som flood. Etter det følger den ruten tilbake. Appen din
markerer en melding som kommet frem først når bekreftelsen når deg. Den andre kan
altså ha lest den mens appen din fortsatt venter. Da gikk bekreftelsen tapt, eller
signalet tilbake var for svakt.

Adverts spiller ingen rolle i rutingen. Repeatere sender floods videre og følger ruter
uten å ha hørt en eneste advert. En advert, eller en QR-kode, legger deg bare til
blant noens kontakter. Den personen trenger den offentlige nøkkelen din for å sende deg en direktemelding.

Meldinger til en kanal har ingen enkeltadresse, så de går alltid som flood. Ingen
bekrefter dem: du ser ikke hvem som fikk en melding, og en node utenfor rekkevidde går
glipp av den for godt. Bare en [room server](#roles) tar vare på innlegg til senere.

Repeatere husker hva de nylig har sendt videre, og forkaster kopier som kommer
igjen via en annen rute. En melding kan passere opptil 64 repeatere, eller 32 der forhåndsinnstillingen bruker 2-byte
ID-er.

## Kryptering og personvern {#encryption}

Direktemeldingene dine er ende-til-ende-kryptert: bare du og mottakeren kan
lese dem. En repeater ser mottakeren av en pakke bare som et hint på 1 byte.

Kanaler krypteres med en delt nøkkel. Hvem som kan lese dem, avhenger derfor
av hvem som har nøkkelen:

- **Public** er satt opp på alle companions. Nøkkelen er publisert, så alle
  kan lese kanalen.
- **Hashtag-kanaler**, som `#utrecht`, får nøkkelen fra navnet sitt. Alle som
  kjenner navnet, kan bli med, så regn dem også som offentlige.
- **Private kanaler** bruker en tilfeldig nøkkel som du deler selv, for
  eksempel som QR-kode.

Avsendernavnet i en kanalmelding er ren tekst. Ingenting kontrollerer det, så
alle med nøkkelen kan skrive under et hvilket som helst navn. En direktemelding er
signert med avsenderens nøkkel, så der vet du hvem som skrev den.

Adverts er signert, men ikke kryptert. Alle innen rekkevidde ser nodenavnet
ditt, og posisjonen hvis du deler den. Velg et navn som ikke sier mer enn du
vil.

## 868 MHz-båndet i Europa {#band}

I Europa bruker MeshCore en liten del av 868 MHz-båndet, som alle kan bruke
uten lisens. Den europeiske radioinnstillingen, EU/UK (Narrow), ligger på
869.618 MHz med en kanal på 62.5 kHz. Det er innenfor delbåndet
869.40-869.65 MHz, som tillater opptil 500 mW e.r.p. En enhet kan sende der
høyst 10% av tiden.
[Den juridiske delen av repeaterguiden](/repeater-guide/#legal) har detaljene
og grensene per land.

Alle i et område bruker samme forhåndsinnstilling, ellers kan ikke radioene
høre hverandre. Noen land og regioner bruker en variant: den
[lokale gruppen din](/community/) vet hvilken.

## Hva folk bruker det til {#uses}

- Holde kontakten på fjelltur, på sjøen og på festivaler der mobilnettet
  er overbelastet eller mangler. Dette fungerer også
  [uten en repeater](/guides/without-a-repeater/).
- En reservekanal for familie eller naboer når strømmen eller mobilnettet
  svikter. 28. april 2025 mistet Spania og Portugal strømmen, enkelte steder
  i opptil 20 timer. [Når strømmen er borte i flere dager](/guides/power-cut/)
  viser hva du bør sette opp før det skjer.
- En reserve for lokale myndigheter når de vanlige nettene deres svikter. I
  Amsterdam testet [Waag og kommunen](https://waag.org/en/project/nodenet/)
  dette fra desember 2025 til mai 2026, med 30 MeshCore-noder som
  innbyggerne hadde hjemme.
  I Drenthe satte [beredskapsregionen og 2 bedrifter](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/) opp en
  repeater på TV-tårnet ved Hoogersmilde for å teste det.
- Lokal chat på radioer som folk eier selv.
- Holde kontakten i et lete- og redningsteam der det ikke er mobilnett.
  MeshCore SAR, en app fra fellesskapet under [Prosjekter](/projects/), legger
  til kart og delte posisjoner.
- Sjekke et avsidesliggende sted hjemmefra. Repeatere og sensornoder rapporterer
  batterispenningen og andre målinger når du spør.
- Overvåke en sensor. En sensornode kjører MeshCores firmware for å måle
  ting. Den lagrer en historikk over batterispenningen sin. Logg inn som admin,
  så varsler den deg når batteriet blir lavt. Varsler for andre målinger
  legger du til med din egen kode.
- Slå av og på noe langt unna, for eksempel en pumpe. Det legger du til i
  sensorfirmwaren med din egen kode.
- Eksperimentere med radio, antenner, solstrøm og programvare med åpen kildekode.

Noen myndigheter bygger eller tester en reserveløsning basert på MeshCore. Vi sjekket
disse eksemplene i november 2026.

- Syklonen Gabrielle slo ut all kommunikasjon i Tairāwhiti på New Zealand. I
  september 2025 nevnte beredskapen i regionen MeshCore som
  [én av minst 6 reserveløsninger for kommunikasjon](https://www.scoop.co.nz/stories/AK2509/S00669.htm).
  Beredskapen bygde også solcelledrevne repeatere som ryggrad.
- Det tyske distriktet Bad Kissingen
  [bygger et tekstnett på MeshCore](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html)
  for myndigheter, nødetater og kritiske steder. Brannstasjonene kobler seg på
  først.
- Kommunestyret i Hilversum i Nederland
  [stemte 34 mot 1 for et forsøk](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien)
  med en repeater i rådhustårnet. Kommunen
  [skal evaluere det høsten 2027](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/).
- 2 nederlandske beredskapsregioner, som organiserer innsatsen i en krise,
  eksperimenterer med MeshCore:
  [Sør-Limburg](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  og [Drenthe](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Drenthe sier det er for tidlig å si hvordan eller når regionen kan bruke det.
- I Dalfsen, også i Nederland,
  [driver frivillige et pilotprosjekt sammen med kommunene](https://noodnetoverijssel.nl/).
  De bruker taleradio først og MeshCore som et ekstra lag for tekst.

Om meshen i nærheten av deg fungerer i en nødsituasjon, er det ingen som vet.

## Hvor dataene kommer fra {#data}

Søket på siden [lokale grupper](/community/) slår opp steder i en kopi av
de gratis stedsnavn- og postnummerlistene fra [GeoNames](https://www.geonames.org/),
som har lisensen
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Kopien ligger på
dette nettstedet. Søket ditt blir aldri sendt fra enheten din, og ingen forespørsel går til
GeoNames.
