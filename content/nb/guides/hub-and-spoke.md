---
title: 'Hub and spoke: en ryggrad for meshet?'
lead: Noen få høye repeatere som ryggrad, med små celler av companions rundt seg. Her ser du hva det ville løst, hvorfor MeshCore ikke kan gjøre det i dag, og hva som tar deg nesten hele veien nå.
description: 'Hub and spoke for MeshCore: en ryggrad på egen frekvens eller på 2.4 GHz, med lokale celler. Hva det ville løst, hva som stopper det i firmware 1.19.0, og hva som virker i dag.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '89d3fff4'
  seeded: '2026-12-18'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'c12f568f', '6410a432', '785b33a6']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', 'd36db5ec']
---

Ideen dukker opp hver gang et lokalt mesh blir fullt. MeshCore kan ikke
gjøre det i dag. Med regioner, færre repeatere og flere companions får du
det meste av det ideen lover, med den firmwaren du allerede kjører. Denne
siden følger MeshCore firmware 1.19.0.

## Ideen {#idea}

Hub and spoke deler meshet i to lag, som Wi-Fi-tilgangspunkter på et
kontor:

- **Ryggraden.** Noen få repeatere på høye steder sender trafikk videre
  mellom områder, på en egen frekvens eller på 2.4 GHz.
- **Cellene.** Rundt hvert ryggradspunkt ligger en celle på ca. 10 km med 1
  til 3 repeatere. Naboceller bruker ulike frekvenser. Da tar de ikke
  sendetid fra hverandre.

En repeater sender meldinger videre for alle. En companion er noden du
sender meldinger fra, paret med telefonen din. I en celle snakker
companions via sine egne repeatere. Bare trafikk som skal lenger går over
ryggraden.

## Hvorfor ideen frister {#why}

Alle noder som hører hverandre, deler én kanal. Bare én av dem kan sende
om gangen. Hver repeater sender høyst 360 sekunder i timen: det er
[driftssyklusen](/repeater-guide/#duty-cycle) på 10%. Med en
SF7-forhåndsinnstilling som Netherlands tar en kort kanalmelding ca. 0,23
sekunder. Én repeater sender altså videre ca. 1 500 slike i timen.

Hver flood koster én sending for hver repeater som hører den. Med 5
repeatere innen rekkevidde av hverandre går én melding ut 6 ganger. Tenk
deg en by der 10 000 personer sender én melding hver. Med 1 500 i timen
blir det mer enn 6 timer med sending for hver repeater.

Hub and spoke tar tak i begge tallene. Hver celle får sin egen kanal. En
melding blir i cellen sin, med mindre den skal lenger.

## Hvorfor MeshCore ikke kan gjøre det i dag {#why-not}

**En node har én radio på én frekvens.** En repeater lytter og sender på
frekvensen du stiller inn. Vil du sende trafikk mellom en celle og en
ryggrad på en annen frekvens, trenger du 2 kort koblet sammen med en bro.
Det har MeshCore: over en seriell kabel eller over ESP-NOW, Espressifs
Wi-Fi-forbindelse mellom ESP32-kort (`get bridge.type`).

**En bro sender alt videre.** Broen fører over alt som repeateren dens
sender. Den andre siden flooder det på nytt. Uten
[regioner](/guides/settings/#traffic) når hver flood fra hver celle alle
andre celler, og ryggraden sparer ingenting. Her er det regionene som gjør
jobben, ikke den egne frekvensen.

**Companions bytter ikke celle.** En companion bruker den ene frekvensen du
stiller inn i appen. MeshCore kan ikke legge en companion i en celle. Den
kan heller ikke flytte den til neste celle når du reiser. Begge deler
ville krevd ny firmware på hver companion og en app som deltar.

**Båndet har plass til 4 kanaler.** MeshCores europeiske
forhåndsinnstillinger ligger i 869.40 til 869.65 MHz, et bånd på 250 kHz.
Der får du plass til 4 kanaler på 62.5 kHz. Hver node på hver kanal må holde
driftssyklusen på 10%. To radioer i én boks, på nabokanaler, gjør også
hverandre døve: mens den ene sender, hører den andre lite.

**2.4 GHz rekker kortere.** I 2.4 GHz-båndet kan en node stråle ut høyst
100 mW e.i.r.p., antenneforsterkning medregnet. På 869 MHz kan en repeater
stråle ut 500 mW e.r.p., på en frekvens som rekker lenger. Over 10 km
trenger en 2.4 GHz-forbindelse fri sikt og en parabol i begge ender. Det
blir en fast forbindelse mellom 2 master, ikke et nett som endrer seg av
seg selv.

**Ingen styrer meshet.** Hvem som helst kan sette opp en repeater, på
hvilket som helst tak, med hvilken som helst innstilling. En ryggrad
virker bare hvis eierne av de høye stedene blir enige om frekvenser,
regioner og hvem som kobler til hvem. Det krever en lokal gruppe, ikke en
funksjon i firmwaren.

## Dette virker i dag {#today}

Med disse grepene får du det meste av det hub and spoke lover, med
firmware 1.19.0:

- **Færre repeatere, flere companions.** Der meshet allerede når deg, gir
  en companion i et vindu på loftet ingen ekstra trafikk. En repeater der
  legger til én sending på hver flood. Se [trenger du en?](/repeater-guide/#need)
- **Regioner som celler.** Legg hver repeater bare i regionene den
  betjener. En melding for `nl-ov-zwo` blir da hos repeaterne i den
  gruppen. Dette er cellen, uten egen frekvens.
- **Grenser for hopp.** `set flood.max.unscoped 1` og
  `set flood.max.advert 3` holder trafikk uten region nær hjemme. De
  [anbefalte innstillingene](/guides/settings/#traffic) viser dem per
  område.
- **Høye steder, etter avtale.** Planlegg de få repeaterne som binder
  områder sammen, i lag med din [lokale gruppe](/community/): hvor de
  står, hvilke regioner de har, og hvor mye effekt de sender med.
- **Hold flooder ute.** [Gjør meshet robust](/guides/resilient/) viser
  hvordan du oppdager en flood, og hvilken innstilling som stopper den.

## Kilder {#sources}

- MeshCore 1.19.0 kommandoreferanse:
  [bro, regioner og grenser for hopp](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- 869.40 til 869.65 MHz: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
  vedlegg 1, bånd h1.7. Se de [lovlige grensene](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  punkt 4.3.2.2: høyst 20 dBm (100 mW) e.i.r.p. Kontrollert 15. desember 2026.
