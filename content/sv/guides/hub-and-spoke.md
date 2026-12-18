---
title: 'Hub and spoke: en stamnät för meshen?'
lead: Några högt placerade repeaters som stamnät, med små celler av companions runt dem. Här ser du vad det skulle lösa och varför MeshCore inte klarar det i dag. Du ser också vad som tar dig nästan hela vägen redan nu.
description: 'Hub and spoke för MeshCore: ett stamnät på en egen frekvens eller på 2.4 GHz, med lokala celler. Vad det skulle lösa, vad som hindrar det i firmware 1.19.0 och vad som fungerar i dag.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '89d3fff4'
  seeded: '2026-12-18'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'c12f568f', '6410a432', '785b33a6']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', 'd36db5ec']
---

Idén dyker upp så fort en lokal mesh blir full. MeshCore klarar det inte
i dag. Med regioner, färre repeaters och fler companions får du ut det mesta
av det idén lovar, med den firmware du redan kör. Den här sidan utgår från
MeshCore firmware 1.19.0.

## Idén {#idea}

Hub and spoke delar meshen i två lager, som Wi-Fi-accesspunkter på ett
kontor:

- **Stamnätet.** Några repeaters på höga platser för vidare trafik mellan
  områden, på en egen frekvens eller på 2.4 GHz.
- **Cellerna.** Runt varje plats i stamnätet finns en cell på ungefär 10 km
  med 1 till 3 repeaters. Grannceller använder olika frekvenser, så de tar
  inte sändningstid från varandra.

En repeater skickar vidare meddelanden åt alla. En companion är noden du
skickar meddelanden från, parkopplad med din telefon. I en cell pratar
companions via sina egna repeaters. Bara trafik som ska längre bort går över
stamnätet.

## Varför idén lockar {#why}

Alla noder som hör varandra delar en kanal. Bara en av dem kan sända åt
gången. Varje repeater sänder högst 360 sekunder i timmen: det är
[arbetscykeln](/repeater-guide/#duty-cycle) på 10%. Med en SF7-förinställning
som Netherlands tar ett kort kanalmeddelande ungefär 0,23 sekunder. En
repeater skickar alltså vidare ungefär 1 500 sådana i timmen.

Varje flood kostar en sändning för varje repeater som hör den. Med 5
repeaters inom räckhåll för varandra sänds ett meddelande ut 6 gånger. Tänk
dig en stad där 10 000 personer skickar ett meddelande var. Med 1 500 i
timmen blir det mer än 6 timmars sändning för varje repeater.

Hub and spoke tar itu med båda talen. Varje cell får en egen kanal. Ett
meddelande stannar i sin cell om det inte ska längre bort.

## Varför MeshCore inte klarar det i dag {#why-not}

**En nod har en radio på en frekvens.** En repeater lyssnar och sänder på
den frekvens du ställer in. För att föra trafik mellan en cell och ett
stamnät på en annan frekvens behöver du 2 kort som kopplas ihop med en brygga.
Det finns i MeshCore: via en seriekabel eller via ESP-NOW, Espressifs
Wi-Fi-länk mellan ESP32-kort (`get bridge.type`).

**En brygga skickar vidare allt.** Bryggan skickar över det som dess repeater
sänder. Den andra sidan floodar det igen. Utan
[regioner](/guides/settings/#traffic) når varje flood från varje cell alla
andra celler, och stamnätet sparar ingenting. Det är regionerna som gör
jobbet här, inte den separata frekvensen.

**Companions byter inte cell.** En companion använder den enda frekvens du
ställer in i appen. MeshCore kan inte placera en companion i en cell eller
flytta den till nästa cell när du reser. Båda skulle kräva ny firmware på
varje companion och en app som är med på det.

**Bandet rymmer 4 kanaler.** MeshCores europeiska förinställningar ligger
inom 869.40 till 869.65 MHz, 250 kHz brett. Där får 4 kanaler på 62.5 kHz
plats. Varje nod på varje kanal håller arbetscykeln på 10%. Två radioapparater
i samma låda, på närliggande kanaler, gör dessutom varandra döva: när den
ena sänder hör den andra nästan ingenting.

**2.4 GHz når inte lika långt.** I 2.4 GHz-bandet får en nod stråla högst
100 mW e.i.r.p., antennförstärkningen inräknad. På 869 MHz får en repeater
stråla 500 mW e.r.p., på en frekvens som når längre. Över 10 km kräver en
2.4 GHz-länk fri sikt och en parabol i båda ändar. Det blir en fast länk
mellan 2 master, inte ett nät som ändrar sig självt.

**Ingen styr meshen.** Vem som helst kan sätta upp en repeater, på vilket
tak som helst, med vilka inställningar som helst. Ett stamnät fungerar bara
om ägarna till de höga platserna kommer överens om frekvenser, regioner och
vem som länkar till vem. Det kräver en lokal grupp, inte en funktion i
firmware.

## Det här fungerar i dag {#today}

Med de här stegen får du ut det mesta av det hub and spoke lovar, med
firmware 1.19.0:

- **Färre repeaters, fler companions.** Där meshen redan når dig tillför en
  companion vid ett vindsfönster ingen trafik. En repeater på samma plats
  ger en extra sändning för varje flood. Se
  [behöver du en?](/repeater-guide/#need)
- **Regioner som celler.** Lägg varje repeater bara i de regioner den
  betjänar. Ett meddelande för `nl-ov-zwo` stannar då hos repeatrarna i den
  gruppen. Det är cellen, fast utan egen frekvens.
- **Gränser för hopp.** Med `set flood.max.unscoped 1` och
  `set flood.max.advert 3` håller du trafik utan region nära hemmet. I de
  [rekommenderade inställningarna](/guides/settings/#traffic) hittar du dem
  per område.
- **Höga platser, efter överenskommelse.** Planera de få repeaters som
  länkar ihop områden tillsammans med din [lokala grupp](/community/): var
  de står, vilka regioner de har och hur hög effekt de sänder med.
- **Håll floods borta.** I [Gör meshen motståndskraftig](/guides/resilient/)
  ser du hur du upptäcker en flood och vilken inställning som stoppar den.

## Källor {#sources}

- Kommandoreferens för MeshCore 1.19.0:
  [brygga, regioner och gränser för hopp](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- 869.40 till 869.65 MHz: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
  bilaga 1, band h1.7. Se de [lagliga gränserna](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  avsnitt 4.3.2.2: högst 20 dBm (100 mW) e.i.r.p. Kontrollerat den 15 december 2026.
