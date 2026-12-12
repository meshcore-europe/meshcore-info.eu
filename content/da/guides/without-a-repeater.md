---
title: Skriv sammen som gruppe uden en repeater
lead: På en vandretur, en båd eller en festivalplads når ingen repeater måske ud til dig. Gruppens noder hører stadig hinanden inden for direkte rækkevidde, og en repeater, du selv tager med, giver dig længere rækkevidde.
description: 'Brug MeshCore som gruppe, hvor ingen repeater når ud til dig: skriv inden for direkte rækkevidde, tag din egen repeater med, eller brug Repeat Mode på 869.495 MHz. Kontrolleret mod firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-12'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Denne side følger MeshCore firmware 1.19.0.

## Inden for direkte rækkevidde {#direct}

Companions er de noder, du skriver fra. De hører hinanden uden en repeater,
når de er inden for direkte rækkevidde. Du behøver ikke noget ekstra.

- Sæt alle på den samme forudindstilling.
- Til direkte beskeder skal I begge have hinanden som kontakt. Send en
  advert. Inden for rækkevidde er en advert med nul hop nok.
- Til hele gruppen bruger du en privat kanal med en fælles nøgle eller en
  hashtag-kanal.

Vægge, bakker og menneskekroppe forkorter rækkevidden.

## Tag en repeater med {#repeater}

En repeater er en node, der sender beskeder videre. Den bedste måde at nå
længere på er en repeater, du selv tager med. Flash et board som repeater i
[flasheren](/firmware/flasher/). Giv den derefter din forudindstilling, et
navn og en ny admin-adgangskode. I [repeater-guiden](/repeater-guide/#config)
finder du trinene.

Sæt den så højt som muligt: på en teltstang, en mast eller en bakke. En
powerbank eller et batteri giver den strøm.

Dine egne noder beholder deres normale indstillinger. Du er på mesh'et igen,
så snart en af dets repeatere er i nærheden.

- **Region.** En ny repeater sender beskeder videre uden en region. Sender
  nogens app med en region, som standardregion eller på kanalen? Så tilføj
  regionen på repeateren, eller fjern den i appen.
- **Sendetid.** Skriv `set dutycycle 10`. En repeater starter på 50%, og
  Europas grænse i dette bånd er 10%.

Når en repeater flytter sig, ødelægger den de ruter, dine noder har lært.
Nulstil stien til en kontakt i appen, eller brug en kanal.

En [room server](/guides/room-server/) gemmer de seneste 32 indlæg til folk,
der var uden for rækkevidde. Som standard sender den ikke beskeder videre.

## Repeat Mode {#repeat-mode}

Når du slår Repeat Mode til, sender en companion også beskeder videre.
Funktionen har fandtes siden firmware 1.13. Den virker kun på 3 frekvenser:
433.000, 869.495 og 918.000 MHz. I Europa passer kun 869.495 MHz. 433.000
ligger lige under det licensfri bånd, og 918 har en meget stram grænse i
store dele af Europa.

Brug den som sidste udvej på grund af dens begrænsninger:

- **Du forlader mesh'et.** Ingen europæisk forudindstilling bruger 869.495
  MHz. Alle i gruppen skifter til de samme 4 radioværdier og bagefter tilbage
  igen.
- **Brug 62.5 eller 125 kHz båndbredde.** 250 kHz går ud over kanten af
  båndet, som går fra 869.4 til 869.65 MHz.
- **Mindst én node har Repeat Mode slået til.**
- **Hold gruppen lille.** Firmwaren begrænser ikke, hvor langt en besked
  bliver sendt videre.
- **Send lidt.** Den lovlige grænse er 10% af tiden, og en companion stopper
  dig først ved 50%.

## Test derhjemme {#test}

Sæt alt op, før du tager af sted. Gå væk fra hinanden, og se, hvor
beskederne holder op med at nå frem. Oplad alle noder, og pak et ekstra
batteri.

## Nødsituationer {#emergencies}

Regn ikke med MeshCore til at tilkalde hjælp: Måske er ingen inden for
rækkevidde, og ingen er forpligtet til at lytte med. Tag en personlig
nødsender (PLB) med i bjergene. På havet tager du en PLB og en VHF-radio med.
