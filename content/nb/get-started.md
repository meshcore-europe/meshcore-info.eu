---
title: Kom i gang
lead: Fra en ny radio til din første melding på meshen. Du trenger en liten LoRa-radio, en datamaskin for å installere MeshCore på den og en telefon eller bærbar til appen.
description: Installer MeshCore på radioen din fra nettleseren, par appen, still inn radioforhåndsinnstillingen og regionen området ditt bruker, og send din første melding.
eyebrow: 6 trinn · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Stegene er skrevet for MeshCore-firmware 1.19.0. I din versjon av appen kan menyene hete noe litt annet.

Disse ordene går igjen i hvert steg:

- Et **kort** er den lille LoRa-enheten du kjøper. LoRa er en radioteknikk som sender korte meldinger over lang avstand og bruker lite strøm.
- **Firmware** er programvaren som kjører på kortet. Å legge den inn kalles å **flashe**.
- En **node** er et kort med MeshCore på. Noden du selv sender meldinger med, kalles en **companion**.
- En **repeater** er en node som sender andres meldinger videre.

## 1. Velg et kort {#device}

På [enhetssiden](/devices/) står det for hvert kort hva det passer til. Velg et der det står companion. Du parer det med telefonen eller den bærbare via Bluetooth eller USB. Det finnes også kort med egen skjerm og eget tastatur, og til dem trenger du ingen telefon.

Ta versjonen for 868 MHz. Med antennen som følger med, kan du bare begynne.

Er det Meshtastic på kortet ditt nå? Da bytter du det ut med MeshCore. Etterpå kan du ikke lenger snakke med Meshtastic-noder.

{{< callout type="warning" >}}
Fest alltid antennen først, og slå på kortet først etterpå. Når en LoRa-radio sender uten antenne, kan brikken bli ødelagt.
{{< /callout >}}

## 2. Installer MeshCore på det {#flash}

1. Koble kortet til datamaskinen med en USB-kabel. Hvis datamaskinen ikke ser kortet, prøv en annen kabel. Noen kabler kan bare lade.
2. Åpne [flasheren](/firmware/flasher/) i Chrome, Edge eller Opera.
3. Velg kortet ditt og så rollen **Companion, Bluetooth**. Skal du bare bruke det med kabel, velg **Companion, USB**.
4. For et nytt kort velger du **Ny installasjon** og trykker **Koble til og flash**. For noen kort kopierer du selv en fil over på kortet. Da viser flasheren hvordan du gjør det.

Vil du ha en nyere versjon senere, velg **Oppdater**. Da beholder du kontaktene dine og også nøkkelen andre kjenner igjen noden din på. Med en ny installasjon mister du begge deler.

Virker det ikke, se [nettflasheren virker ikke](/support/flasher/).

## 3. Installer appen {#app}

Den offisielle MeshCore-appen finnes for Android, iOS, Windows, macOS og Linux. På [MeshCore-apper](/apps/) står alle versjonene og hva de koster. På en datamaskin trenger du ikke installere noe: åpne [app.meshcore.nz](https://app.meshcore.nz) i Chrome eller Edge, og koble til noden med en USB-kabel.

Vi liker også [KiekR](https://kiekr.app/). Med den appen sender du meldinger og ser på et kart hvor du har dekning. KiekR er fortsatt i beta og bare for telefonen. De neste stegene handler om den offisielle appen.

## 4. Par noden din {#pair}

Slå på noden, åpne appen og koble til via Bluetooth. Hvis appen ber om en PIN-kode, står den på skjermen til noden. Har noden ingen skjerm, er den `123456`.

Gi så noden et navn. Alle på meshen ser navnet, så bruk helst ikke det fulle navnet ditt eller adressen din.

## 5. Still inn forhåndsinnstillingen og regionen din {#preset}

Radioen din må ha de samme verdiene som nodene rundt deg, ellers hører du ingenting. Det er det **forhåndsinnstillinger** er til for: med 1 valg blir alle verdiene riktige. Velg i radioinnstillingene i appen den forhåndsinnstillingen de bruker i nærheten av deg.

{{< presets >}}

Står ikke landet ditt på listen, velg **EU/UK (Narrow)**. Mangler forhåndsinnstillingen din i appen, kan du også skrive inn verdiene selv.

I noen områder trenger du også en **region**. Det er en kort kode for området meldingen din skal til, som `nl` for Nederland. En ny companion har ingen ennå. Da kan du lese det andre skriver, men repeatere som ser på regionen, sender ikke meldingene dine videre.

1. Finn området ditt i [anbefalte innstillinger](/guides/settings/), eller spør den [lokale gruppen](/community/) din hvilken kode du trenger.
2. Skriv inn koden i appen som standardregion. Feltet er i de eksperimentelle innstillingene.

Bruker de ikke regioner i nærheten av deg, la feltet stå tomt.

## 6. Si hei {#hello}

1. **Vis at du er der.** Trykk på advert-knappen i appen, og velg *flood*. En *advert* er en kort melding med navnet på noden din. Repeatere sender den videre, slik at folk lenger unna også kan legge deg til.
2. **Skriv noe i Public.** Den kanalen er allerede i appen din. Du trenger ingen kontakter til den, og alle som mottar meldingen din, kan lese den.
3. **Gi kontaktlisten litt tid.** Du ser noen først når du har mottatt en advert fra noden deres. Repeatere sender som standard en hver 47. time, så den første dagen kan listen fortsatt være tom.
4. **Legg til noen selv.** Det går også uten advert: skann QR-koden til noden med appen. På [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) står den på siden til hver node som er hørt der.
5. **Send en privat melding.** Åpne en kontakt, og skriv meldingen din. Den andre personen må også ha deg som kontakt.
6. **Legg til en kanal.** Trykk på de 3 prikkene øverst til høyre, velg *Add Channel* og så *Join a Hashtag Channel*, og skriv navnet. Til en test bruker du `#test`. Den [lokale gruppen](/community/) din vet hvilke kanaler som finnes i nærheten av deg, som `#nl`.

Vil du også møte de andre i virkeligheten? Se om det er et [treff](/meetings/) i nærheten av deg.

## Når noe ikke fungerer {#troubleshooting}

- **Appen finner ikke noden din, eller paringen mislykkes.** Kanskje du har lagt USB-versjonen på kortet. Les videre i [Bluetooth og paring](/support/bluetooth/).
- **Kontaktlisten er fortsatt tom etter 2 dager.** Les videre i [ingen noder eller kontakter](/support/no-nodes/).
- **Du leser andre, men ingen svarer.** Sjekk først at regionen din stemmer. Les videre i [meldinger kommer ikke fram](/support/messages/#reach).
- **Noe annet.** Under [Hjelp](/support/) er det en side for hvert problem, og den [lokale gruppen](/community/) din kjenner meshen rundt deg.
