---
title: Kom i gang
lead: Fra en ny radio til din første melding på meshen. Du trenger en liten LoRa-radio, en datamaskin for å installere MeshCore på den og en telefon eller bærbar til appen.
description: Installer MeshCore på radioen din fra nettleseren, par appen, still inn radioforhåndsinnstillingen og regionen området ditt bruker, og send din første melding.
eyebrow: 6 trinn · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Disse stegene følger firmware MeshCore 1.19.0. Menynavnene i appen kan variere litt mellom versjoner.

Disse ordene går igjen i hvert steg:

- Et **kort** er den lille LoRa-radioen du kjøper. LoRa bærer korte meldinger langt med lite strøm.
- **Firmware** er programvaren på kortet. Å **flashe** er å installere den der.
- En **node** er et kort som kjører MeshCore. Din blir en **companion**: noden du skriver fra.
- En **repeater** er en node som sender andres meldinger videre.

## 1. Velg et kort {#device}

Velg et kort på [enhetssiden](/devices/) der det står companion. Du parer det med telefonen eller den bærbare via Bluetooth eller USB. Noen kort har egen skjerm og eget tastatur og virker uten telefon.

Ta 868 MHz-versjonen. Antennen i esken holder.

Kjører kortet ditt Meshtastic nå? MeshCore erstatter det, og de 2 kan ikke snakke sammen.

{{< callout type="warning" >}}
Fest antennen før du slår på radioen. En LoRa-radio som sender uten
antenne, kan skade sin egen brikke.
{{< /callout >}}

## 2. Installer MeshCore på det {#flash}

1. Koble kortet til datamaskinen med en USB-datakabel. Noen kabler lader bare, og da ser ikke datamaskinen kortet.
2. Åpne [flasheren](/firmware/flasher/) i Chrome, Edge eller Opera.
3. Velg kortet ditt, og **Companion, Bluetooth** som rolle. Velg **Companion, USB** hvis du bare skal bruke det med kabel.
4. Velg **Ny installasjon** for et nytt kort, og trykk **Koble til og flash**. For noen kort kopierer du i stedet en fil over på kortet; flasheren viser hvordan.

Velg **Oppdater** når du senere installerer en nyere versjon. Den beholder kontaktene dine og nøkkelen din, som er det andre kjenner igjen noden din på. En ny installasjon sletter begge deler.

Stopper den halvveis? Se [nettflasheren virker ikke](/support/flasher/).

## 3. Installer appen {#app}

Den offisielle MeshCore-appen kjører på Android, iOS, Windows, macOS og Linux. [MeshCore-apper](/apps/) lenker til hver versjon og sier hva den koster. På en datamaskin kan du også bruke [app.meshcore.nz](https://app.meshcore.nz) i Chrome eller Edge, med en USB-kabel.

Vi liker også [KiekR](https://kiekr.app/), en telefonapp for meldinger som også kartlegger dekning. Den er i beta. De neste stegene følger den offisielle appen.

## 4. Par noden din {#pair}

Slå på noden, åpne appen og koble til noden over Bluetooth. Når appen
ber om en PIN-kode:

- en node **med** skjerm viser en PIN-kode, og den skriver du inn;
- en node **uten** skjerm bruker `123456`.

Gi deretter noden din et navn. Alle på meshen kan se det, så utelat fullt navn og adresse hvis du ikke vil dele dem.

## 5. Still inn forhåndsinnstillingen og regionen for området ditt {#preset}

**Forhåndsinnstillingen er påkrevd.** Den stiller inn frekvensen og 3 andre radioverdier. Med andre verdier enn nodene rundt deg hører du ingenting. Velg forhåndsinnstillingen området ditt bruker, i radioinnstillingene i appen:

{{< presets >}}

Står ikke landet ditt på listen? Bruk da **EU/UK (Narrow)**. Finnes ikke forhåndsinnstillingen din i appen? Skriv inn verdiene for hånd.

**Still inn regionen hvis området ditt bruker en.** En region er en kort kode for området en melding er ment for, som `nl` for Nederland. En ny companion har ingen, og i noen områder forkaster repeatere en melding uten region. Da leser du andre, men dine egne meldinger kommer ikke gjennom.

1. Finn området ditt i [anbefalte innstillinger](/guides/settings/), eller spør den [lokale gruppen](/community/) din hvilken kode du skal bruke.
2. Skriv den inn som standardregion, i de eksperimentelle innstillingene i appen.

Bruker ikke området ditt regioner? La feltet stå tomt.

## 6. Si hei {#hello}

1. **Annonser deg selv.** Trykk på advert-knappen i appen, og velg *flood*. En *advert* er en kort melding med navnet på noden din. Repeatere sender en flood-advert videre, slik at folk lenger unna kan legge deg til.
2. **Skriv i Public.** Denne kanalen er allerede i appen, og du trenger ingen kontakter for å bruke den. Alle som mottar meldingen din, kan lese den.
3. **Gi kontaktlisten tid.** Noen dukker opp der når adverten deres når deg. Repeatere sender som standard en flood-advert hver 47. time, så en tom liste den første dagen er normalt.
4. **Legg til noen for hånd.** Du trenger ikke vente på en advert: skann QR-koden til noden deres med appen. [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) viser en på siden til hver node den har hørt.
5. **Send en privat melding.** Åpne en kontakt, og skriv. Den andre personen må også ha deg som kontakt.
6. **Legg til en kanal.** Trykk på de 3 prikkene øverst til høyre i appen, velg *Add Channel* og så *Join a Hashtag Channel*, og skriv navnet. Bruk `#test` til å prøve deg fram. Den [lokale gruppen](/community/) din vet hvilke kanaler som er aktive i nærheten av deg, som `#nl`.

Vil du møte de andre ansikt til ansikt? Se [treffene](/meetings/) i nærheten av deg.

## Når noe ikke fungerer {#troubleshooting}

- **Appen finner ikke noden din, eller paringen mislykkes.** Kortet kan ha USB-versjonen. Se [Bluetooth og paring](/support/bluetooth/).
- **Kontaktlisten er fortsatt tom etter 2 dager.** Se [ingen noder eller kontakter](/support/no-nodes/).
- **Du leser andre, og ingen svarer.** Regionen din er det første du bør sjekke. Se [meldinger kommer ikke fram](/support/messages/#reach).
- **Noe annet.** [Hjelp](/support/) har en side for hvert problem, og den [lokale gruppen](/community/) din kjenner meshen rundt deg.
