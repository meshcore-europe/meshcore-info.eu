---
title: Vad är MeshCore?
lead: MeshCore skickar textmeddelanden via radio, från nod till nod. Det fungerar utan internet och utan abonnemang.
description: MeshCore skickar textmeddelanden via LoRa-radio, från nod till nod, utan internet eller abonnemang. Nodtyper, routing, kryptering och 868 MHz-bandet.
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

## 3 typer av noder {#roles}

Du väljer vilken typ av nod det blir när du flashar den. Din första nod är en companion.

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

Mottagaren bekräftar varje direktmeddelande. Vid ett första meddelande bär bekräftelsen med sig vägen och skickas tillbaka som flood. Därefter följer den vägen tillbaka. Din app markerar ett meddelande som framme först när bekräftelsen når dig. Den andra personen kan alltså ha läst det medan din app fortfarande väntar. Då gick bekräftelsen förlorad, eller så var signalen tillbaka för svag.

Adverts spelar ingen roll för routningen. Repeatrar skickar vidare floods och följer vägar
utan att ha hört en enda advert. En advert, eller en QR-kod, lägger bara till dig
i någons kontakter. Personen behöver din offentliga nyckel för att skicka ett direktmeddelande till dig.

Meddelanden till en kanal har ingen enskild adress, så de skickas alltid som flood. Ingen
bekräftar dem: du ser inte vem som tog emot ett meddelande, och en nod utom räckhåll missar
det för alltid. Bara en [room server](#roles) sparar inlägg till senare.

Repeatrar minns vad de nyligen har skickat vidare och slänger kopior som når dem igen via en annan väg. Ett meddelande kan passera upp till 64 repeatrar, eller 32 där förinställningen använder 2-byte-ID:n.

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

I Europa använder MeshCore en liten del av 868 MHz-bandet, som vem som helst
får använda utan licens. Den europeiska radioförinställningen, EU/UK (Narrow),
ligger på 869.618 MHz med en kanal på 62.5 kHz. Det ligger inom delbandet
869.40-869.65 MHz, som tillåter upp till 500 mW e.r.p. En enhet får sända där
högst 10% av tiden. I
[den juridiska delen av repeaterguiden](/repeater-guide/#legal) hittar du
detaljerna och gränserna per land.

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

## Var datan kommer ifrån {#data}

Sökningen på sidan [lokala grupper](/community/) söker efter platser i en kopia av
de fria ort- och postnummerlistorna från [GeoNames](https://www.geonames.org/),
som är licensierade under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Kopian ligger på
den här webbplatsen. Din sökning lämnar aldrig din enhet, och ingen förfrågan går till
GeoNames.
