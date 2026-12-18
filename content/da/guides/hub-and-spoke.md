---
title: 'Hub and spoke: en backbone til meshet?'
lead: Nogle få højt placerede repeatere som backbone, med små celler af companions omkring dem. Her kan du læse, hvad det ville løse, hvorfor MeshCore ikke kan gøre det i dag, og hvad der bringer dig det meste af vejen allerede nu.
description: 'Hub and spoke til MeshCore: en backbone på sin egen frekvens eller på 2.4 GHz, med lokale celler. Hvad det ville løse, hvad der forhindrer det i firmware 1.19.0, og hvad der virker i dag.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '89d3fff4'
  seeded: '2026-12-18'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'c12f568f', '6410a432', '785b33a6']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', 'd36db5ec']
---

Idéen dukker op, hver gang et lokalt mesh bliver fyldt op. MeshCore kan
ikke gøre det i dag. Med regioner, færre repeatere og flere companions får du
det meste af det, idéen lover, med den firmware, du allerede bruger. Denne
side følger MeshCore firmware 1.19.0.

## Idéen {#idea}

Hub and spoke deler meshet i to lag, ligesom Wi-Fi-adgangspunkter på et
kontor:

- **Backbonen.** Nogle få repeatere på høje steder sender trafik videre
  mellem områder, på deres egen frekvens eller på 2.4 GHz.
- **Cellerne.** Omkring hvert backbone-sted ligger en celle på cirka 10 km
  med 1 til 3 repeatere. Nabocellerne bruger forskellige frekvenser, så de
  ikke tager sendetid fra hinanden.

En repeater sender beskeder videre for alle. En companion er den node, du
sender beskeder fra, parret med din telefon. I en celle kommunikerer
companions via deres egne repeatere. Kun trafik til steder længere væk går
over backbonen.

## Hvorfor idéen er tiltalende {#why}

Alle noder, der kan høre hinanden, deler én kanal. Kun én af dem kan sende
ad gangen. Hver repeater sender højst 360 sekunder i timen: det er
[duty cycle](/repeater-guide/#duty-cycle) på 10%. Med en SF7-forudindstilling
som Netherlands tager en kort kanalbesked cirka 0,23 sekunder, så én repeater
sender cirka 1.500 af dem videre i timen.

Hvert flood koster én udsendelse for hver repeater, der hører det. Er der 5
repeatere inden for rækkevidde af hinanden, bliver én besked sendt 6 gange.
Forestil dig en by, hvor 10.000 mennesker hver sender én besked. Med 1.500 i
timen giver det mere end 6 timers sendetid for hver repeater.

Hub and spoke tager fat i begge tal. Hver celle får sin egen kanal. En besked
bliver i sin celle, medmindre den skal længere væk.

## Hvorfor MeshCore ikke kan gøre det i dag {#why-not}

**En node har én radio på én frekvens.** En repeater lytter og sender på den
frekvens, du indstiller. Vil du sende trafik mellem en celle og en backbone på
en anden frekvens, skal du bruge 2 boards forbundet med en bro. Det har
MeshCore: via et serielt kabel eller via ESP-NOW, Espressifs Wi-Fi-forbindelse
mellem ESP32-boards (`get bridge.type`).

**En bro sender alt videre.** Broen sender det videre, som dens repeater
sender. Den anden side sender det ud som flood igen. Uden
[regioner](/guides/settings/#traffic) når hvert flood fra hver celle ud til
alle andre celler, og backbonen sparer ingenting. Det er regionerne, der gør
arbejdet her, ikke den separate frekvens.

**Companions skifter ikke celle.** En companion bruger den ene frekvens, du
indstiller i appen. MeshCore kan ikke placere en companion i en celle eller
flytte den til den næste celle, når du rejser. Begge dele ville kræve ny
firmware på hver eneste companion og en app, der spiller med.

**Båndet har plads til 4 kanaler.** MeshCores europæiske forudindstillinger
ligger mellem 869.40 og 869.65 MHz, 250 kHz bredt. Der er plads til 4 kanaler
på 62.5 kHz. Hver node på hver kanal skal overholde duty cycle på 10%. To
radioer i samme kasse på nabokanaler gør også hinanden døve: mens den ene
sender, hører den anden kun lidt.

**2.4 GHz rækker kortere.** I 2.4 GHz-båndet må en node højst udstråle
100 mW e.i.r.p., inklusive antenneforstærkning. På 869 MHz må en repeater
udstråle 500 mW e.r.p., på en frekvens, der rækker længere. Over 10 km kræver
en 2.4 GHz-forbindelse frit sigt og en parabol i begge ender: en fast
forbindelse mellem 2 master og ikke et net, der tilpasser sig selv.

**Ingen styrer meshet.** Alle kan sætte en repeater op, på et hvilket som
helst tag, med en hvilken som helst indstilling. En backbone virker kun, hvis
ejerne af de høje steder bliver enige om frekvenser, regioner og hvem der
forbinder til hvem. Det kræver en lokal gruppe og ikke en funktion i
firmwaren.

## Hvad der virker i dag {#today}

Med disse skridt får du det meste af det, hub and spoke lover, med firmware
1.19.0:

- **Færre repeatere, flere companions.** Hvor meshet allerede når ud til dig,
  giver en companion i et loftsvindue ingen ekstra trafik. En repeater samme
  sted giver en ekstra udsendelse for hvert flood. Se
  [har du brug for en?](/repeater-guide/#need)
- **Regioner som celler.** Sæt hver repeater kun i de regioner, den betjener.
  Så bliver en besked til `nl-ov-zwo` hos repeaterne i den gruppe. Det er
  cellen, uden sin egen frekvens.
- **Hop-grænser.** Med `set flood.max.unscoped 1` og `set flood.max.advert 3`
  holder du trafik uden region tæt på hjemmet. De
  [anbefalede indstillinger](/guides/settings/#traffic) viser dem for hvert
  område.
- **Høje steder efter aftale.** Planlæg de få repeatere, der forbinder
  områderne, sammen med din [lokale gruppe](/community/): hvor de står, hvilke
  regioner de har, og hvor meget effekt de sender med.
- **Hold flood ude.** [Gør meshet robust](/guides/resilient/) viser, hvordan
  du opdager et flood, og hvilken indstilling der stopper det.

## Kilder {#sources}

- Kommandoreference for MeshCore 1.19.0:
  [bro, regioner og hop-grænser](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- 869.40 til 869.65 MHz: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
  Annex 1, bånd h1.7. Se de [lovmæssige grænser](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  afsnit 4.3.2.2: højst 20 dBm (100 mW) e.i.r.p. Kontrolleret den 15. december 2026.
