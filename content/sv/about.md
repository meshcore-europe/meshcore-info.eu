---
title: Vad är MeshCore?
lead: MeshCore skickar textmeddelanden via radio, från nod till nod. Det fungerar utan internet och utan abonnemang.
description: MeshCore skickar textmeddelanden via LoRa-radio, från nod till nod, utan internet eller abonnemang. Nodtyper, routing, kryptering och 868 MHz-bandet.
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

MeshCore är fri programvara för små LoRa-radioapparater. LoRa är en radioteknik
som skickar små mängder data över långa avstånd med mycket låg strömförbrukning. En radio med MeshCore
kallas en *nod*. Du parkopplar den med appen i din telefon eller laptop, eller använder dess egen
skärm och eget tangentbord. Då skickar den text till personer flera kilometer bort. Inget torn, ingen router och ingen operatör finns emellan.

Programvaran har öppen källkod och utvecklas på
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore) under
MIT-licensen.

## Vad MeshCore inte är {#not}

Är du ny inom radio? Här är det folk oftast förväntar sig av MeshCore,
men som det inte gör.

- **Det är inte internet eller en telefon.** MeshCore skickar korta textmeddelanden,
  ungefär lika långa som ett sms på din telefon. Inget tal, inga foton, ingen video
  och inga webbplatser. Du kan inte heller nå ett vanligt telefonnummer.
- **Det är ingen larmtjänst.** Ingen larmtjänst lovar att lyssna på mesh-nätet.
  Vi vet att mesh-nätet kan fungera. Om det fungerar i en nödsituation vet ingen.
- **Det är inte omedelbart, och inte överallt.** Ett meddelande hoppar från radio
  till radio och kan ta några sekunder, eller inte komma fram alls. Om det kommer
  fram beror på repeatrarna runt dig, på höjd, byggnader och din antenn. En liten
  radio inomhus når ofta ingen. En repeater på ett tak når flera kilometer.
- **Det är ingen tjänst som någon driver åt dig.** Det finns ingen leverantör,
  ingen kundtjänst och inget löfte om täckning. Mesh-nätet finns där folk i
  gemenskapen har satt upp repeatrar.
- **Allt på nätet är inte privat.** Direktmeddelanden är krypterade. Men vem som
  helst kan läsa Public och hashtag-kanalerna. Din nods namn och delade position
  syns för alla inom räckvidd. [Observers](/network/) rapporterar det de hör till
  offentliga kartor. [Avsnittet om kryptering](#encryption) förklarar vad som
  förblir privat.
- **Det är inte obegränsat.** Alla i ett område delar en radiokanal. Reglerna för
  [868 MHz-bandet](#band) begränsar hur länge varje radio får sända. Varje
  meddelande tar sändningstid från alla andra. Därför gör bottar, täta adverts och
  testmeddelanden mesh-nätet långsammare för alla.
- **Det är inte Meshtastic.** Meshtastic är ett annat system som körs på ungefär
  samma kort. De två kan inte prata med varandra.

## Meshen på en minut {#mesh}

En LoRa-radio når några kilometer i en stad, och mycket längre från en kulle
eller ett tak. För att nå längre skickar radioapparaterna meddelanden vidare åt
varandra: det är en *mesh*. I MeshCore är det radioapparater som kallas
*repeatrar* som skickar vidare. En repeater som hör ett meddelande skickar det igen. Så kan
meddelandet korsa en hel region.

Ingen äger meshen. Varje nod och varje repeater tillhör någon i gemenskapen.
Meshen når så långt som deras repeatrar når.

## Nodtyperna {#roles}

Du väljer vilken typ av nod det blir när du installerar MeshCore på den. Din första nod är en companion. Utöver de 3 nedan finns sensornoden, som mäter saker: se [vad folk använder den till](#uses).

**Companion.** Din egen radio. Du parkopplar den med MeshCore-appen i
telefonen eller datorn via Bluetooth eller USB. Vissa har egen skärm och eget
tangentbord. I appen läser och skriver du. Companion-noden sparar dina kontakter och
kanaler, och de meddelanden som kom medan appen inte var ansluten. En companion skickar inte vidare meddelanden åt andra.

**Repeater.** En radio som står högt och skickar vidare meddelanden åt alla.
De flesta drivs med solkraft. Du behöver bara en egen där meshen inte når
ännu. Den har ingen egen app. Du ställer in den via USB, eller
loggar in med ett lösenord och sköter den via radion. I
[repeaterguiden](/repeater-guide/) ser du hur.

**Room server.** En liten anslagstavla på meshen. När du loggar in får du
inläggen du missade medan du var utom räckhåll, upp till de senaste 32. Den
sparar dem bara i minnet, så en omstart eller ett strömavbrott raderar dem.
En lokal grupp använder en sådan för tillkännagivanden.

## Så hittar ett meddelande fram {#routing}

Varje nod har en hemlig nyckel och en offentlig nyckel. Den offentliga nyckeln är dess identitet. En nod
presenterar sig med en *advert*: ett signerat paket med dess namn och, om du
vill, dess position. Någon dyker upp bland dina kontakter när en av deras
adverts har nått dig, eller när du skannar deras QR-kod. I appen finns en knapp för att skicka din egen.

Ditt första meddelande till en kontakt går ut som en *flood*. Varje repeater som
hör det skickar det vidare en gång och lägger till sitt eget korta ID på vägen. Svaret
tar med sig den listan med ID:n tillbaka. Därefter går dina meddelanden till den kontakten
längs den sparade vägen, och bara repeatrarna längs den sänder. När vägen
bryts skickar appen en ny flood. Varje riktning har en egen väg, så
dina meddelanden och svaren kan passera olika repeatrar.

Mottagaren bekräftar varje direktmeddelande, och din app markerar det då som levererat. Ibland är det bara bekräftelsen som försvinner på vägen tillbaka. Den andra personen har redan läst ditt meddelande medan din app fortfarande väntar.

Meddelanden till en kanal har ingen enskild adress, så de skickas alltid som flood. Ingen
bekräftar dem: du ser inte vem som tog emot ett meddelande, och en nod utom räckhåll missar
det för alltid. Bara en [room server](#roles) sparar inlägg till senare.

Repeatrar minns vad de nyligen har skickat vidare och slänger kopior som når dem igen via en annan väg. Ett meddelande kan passera upp till 64 repeatrar, eller 32 där förinställningen använder 2-byte-ID:n.

## Hur långt ett meddelande når {#reach}

Observers är noder som rapporterar vad de hör till [meshcore-analyzer.eu](https://meshcore-analyzer.eu/). Deras rapporter visar hur långt meddelanden når i praktiken. Siffrorna är från den 25 december 2026.

Observers hörde omkring 590 000 olika paket på 24 timmar, från 38 länder. Bara i kanalen Public skrev folk 7 500 till 9 500 meddelanden per dag veckan innan.

De flesta länkar är korta. Mer än hälften av länkarna mellan 2 noder är kortare än 20 km, och 9 av 10 är kortare än 100 km. Den längsta länken från Nederländerna som fungerar åt båda hållen når 149 km, in i Tyskland.

De flesta paket kommer fram efter några få hopp. Ett hopp är ett steg från en repeater till nästa. Hälften av alla adverts hörs inom 4 hopp, och 9 av 10 inom 8.

Du når alltså din stad och din region, och ibland grannlandet. Du chattar inte med andra sidan av Europa, och det är meningen: [regioner](/guides/settings/) håller meddelanden lokala, vilket lämnar sändningstid åt folk i närheten.

## Kryptering och integritet {#encryption}

Dina direktmeddelanden är krypterade från ände till ände: bara du och den
andra personen kan läsa dem. Av mottagaren ser en repeater bara en ledtråd
på 1 byte.

Kanaler krypteras med en delad nyckel. Vem som kan läsa dem beror alltså på
vem som har nyckeln:

- **Public** finns på varje companion. Nyckeln är publicerad, så vem som
  helst kan läsa kanalen.
- **Hashtag-kanaler**, som `#utrecht`, får sin nyckel från sitt namn. Alla
  som känner till namnet kan gå med, så se dem också som offentliga.
- **Privata kanaler** använder en slumpmässig nyckel som du delar själv,
  till exempel som en QR-kod.

Avsändarens namn i ett kanalmeddelande är vanlig text. Inget kontrollerar det, så
vem som helst med nyckeln kan skriva med vilket namn som helst. Ett direktmeddelande
signeras med avsändarens nyckel, så där vet du vem som skrev det.

Adverts är signerade men inte krypterade. Alla inom räckhåll ser din nods
namn, och dess position om du delar den. Välj ett namn som inte avslöjar mer
än du vill.

## 868 MHz-bandet i Europa {#band}

I Europa använder MeshCore en liten del av 868 MHz-bandet som vem som helst får använda utan licens. En *förinställning* är en färdig uppsättning radiovärden. Den europeiska, EU/UK (Narrow), använder 869.618 MHz med en kanal på 62.5 kHz. Den ligger i delbandet 869.40-869.65 MHz, som tillåter upp till 500 mW e.r.p. En enhet får sända högst 10% av tiden där. [Den juridiska delen av repeaterguiden](/repeater-guide/#legal) har detaljerna och gränserna för varje land.

Alla i ett område använder samma förinställning, annars kan deras radioapparater
inte höra varandra. Vissa länder och regioner använder en variant: din
[lokala grupp](/community/) vet vilken.

## Vad folk använder det till {#uses}

- Hålla kontakten på vandringar, till sjöss och på festivaler där mobilnätet
  är överbelastat eller saknas. Det fungerar också
  [utan repeater](/guides/without-a-repeater/).
- En reservkanal för familj eller grannar när strömmen eller mobilnäten
  går ner. Den 28 april 2025 blev Spanien och Portugal strömlösa, på vissa
  platser i upp till 20 timmar. [När strömmen är borta i flera dagar](/guides/power-cut/)
  visar vad du bör ordna innan det händer.
- En reserv för lokala myndigheter när deras vanliga nät går ner. I
  Amsterdam testade [Waag och staden](https://waag.org/en/project/nodenet/)
  detta från december 2025 till maj 2026, med 30 MeshCore-noder som
  invånare hade hemma.
  I Drenthe satte [säkerhetsregionen och 2 företag](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/) upp en
  repeater på tv-tornet vid Hoogersmilde för att testa det.
- Lokal chatt på radioapparater som folk själva äger.
- Hålla kontakten inom ett sök- och räddningsteam där mobilnät saknas.
  MeshCore SAR, en app från gemenskapen under [Projekt](/projects/), lägger till kartor och
  delade positioner.
- Kontrollera en avlägsen plats hemifrån. Repeatrar och sensornoder rapporterar
  sin batterispänning och andra mätvärden när du frågar.
- Övervaka en sensor. En sensornod kör MeshCores firmware för mätningar.
  Den sparar en historik över sin batterispänning. Logga in som admin, så
  varnar den dig när batteriet börjar ta slut. Varningar för andra mätvärden
  lägger du till med din egen kod.
- Slå av och på något långt bort, till exempel en pump. Det lägger du till i
  sensorns firmware med din egen kod.
- Experimentera med radio, antenner, solenergi och programvara med öppen källkod.

Vissa myndigheter bygger eller testar en reservlösning på MeshCore. Vi kontrollerade
de här exemplen i november 2026.

- Cyklonen Gabrielle slog ut all kommunikation i Tairāwhiti, Nya Zeeland. I
  september 2025 nämnde regionens krisberedskap MeshCore som
  [ett av minst 6 reservsätt att kommunicera](https://www.scoop.co.nz/stories/AK2509/S00669.htm).
  Krisberedskapen höll också på att bygga solcellsdrivna repeatrar som ryggrad.
- Det tyska distriktet Bad Kissingen
  [bygger ett textnät på MeshCore](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html)
  för myndigheter, räddningstjänst och samhällsviktiga platser. Brandstationerna
  ansluter först.
- Kommunfullmäktige i Hilversum, i Nederländerna,
  [röstade 34 mot 1 för ett försök](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien)
  med en repeater i rådhustornet. Kommunen
  [ska utvärdera försöket hösten 2027](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/).
- 2 nederländska säkerhetsregioner, som organiserar insatsen vid en kris,
  experimenterar med MeshCore:
  [Zuid-Limburg](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  och [Drenthe](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Enligt Drenthe är det för tidigt att säga hur eller när regionen kan använda det.
- I Dalfsen, också i Nederländerna,
  [driver frivilliga ett pilotprojekt tillsammans med kommunerna](https://noodnetoverijssel.nl/).
  De använder röstradio i första hand och MeshCore som ett andra lager för text.

Ingen vet om meshen nära dig fungerar i en nödsituation.
