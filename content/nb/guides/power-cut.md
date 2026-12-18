---
title: Når strømmen er borte i flere dager
lead: MeshCore trenger verken internett eller strømnett, men bare hvis du setter det opp før strømmen går. Her ser du hva du bør ordne nå, og hvordan du bruker meshen mens strømmen er borte.
description: 'Gjør MeshCore klar for et langt strømbrudd: lad og test companion-noden din, finn kanalen til den lokale gruppen, hold repeateren i gang på batteri eller sol, og send mindre mens strømmen er borte.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4600a45'
  seeded: '2026-12-18'
  fields: {title: 'd0928dc1', lead: 'c2cd8f40', description: '69fbf406'}
  sections: ['1aeff80d', 'c0199dfb', '420b03c9', 'b1c1ebc7', 'ef224612']
  blocks: ['adb0f29e', 'bed6b0c8', 'c9437770', 'c958a61a', 'f25705d0', '390e3cb9', 'c181d419', 'bd673703', '1e1539fa', 'c0c80516', 'df5bb7e6', '5f9ed6c5']
---

En companion og en repeater på batteri sender fortsatt meldinger videre når
strømmen og internett er borte. Det virker bare hvis du har satt opp alt på
forhånd. Under et strømbrudd kan du ikke laste ned en app, finne en kanal
eller kjøpe et kort. Denne siden gjelder MeshCore-firmware 1.19.0.

{{< callout type="warning" >}}
MeshCore er ingen nødtjeneste. Er du i fare, ring 112. Ingen vet om meshen
der du bor får fram en melding i en krise. Det avhenger av repeaterne rundt
deg, batteriene deres og trafikken.
{{< /callout >}}

## Før strømmen går {#before}

- **Sett opp companion-noden din nå.** En companion er noden du sender
  meldinger fra, paret med telefonen din. MeshCore-appen snakker med den
  over Bluetooth, uten internett. Flash den, par den og velg
  [forhåndsinnstillingen](/guides/settings/) for området ditt i dag.
- **Lagre kontaktene og kanalene dine.** Legg til dem du vil nå som
  kontakter, og bli med i de lokale kanalene. Under strømbruddet finnes det
  ingen nettside der du kan slå dem opp.
- **Avtal en kanal med husstanden.** Velg én kanal og et tidspunkt for å
  sjekke den, for eksempel hver hele time. Skriv det ned på papir.
- **Bli kjent med den lokale gruppen.** Den [lokale gruppen](/community/)
  vet hvilke repeatere som har batteri, og har kanskje en egen kanal til
  dette. Spør nå.
- **Lad opp, og hold alt ladet.** Ha en powerbank til telefonen og companion-noden,
  og lad begge hver måned. Sjekk hvor lenge companion-noden går på én
  lading.
- **Test det.** Send en melding til noen et par gater unna én gang i måneden.
  Da vet du at det virker før du trenger det.

## Repeateren din {#repeater}

En repeater sender meldinger videre for alle. Går den på strømnettet, stopper
den når strømmen går. Slik holder du den i gang:

- **Gi den et batteri.** Planlegg for minst 5 til 7 dager uten sol. I
  [repeaterguiden](/repeater-guide/#power) ser du hvordan du måler
  forbruket og velger størrelse på batteri og solpanel.
- **Slå på strømsparing.** Med `powersaving on` sover repeateren mellom
  pakkene.
- **Sørg for at klokka overlever.** En repeater uten klokkemodul mister
  tiden ved hvert strømbrudd. Med `clock sync` fra telefonen stiller du den
  på nytt.

## Mens strømmen er borte {#during}

- **Send mindre.** Hver repeater som hører meldingen din, sender den på
  nytt, og alle deler den samme sendetiden. Hold meldingene korte, og ikke
  send på nytt en melding som ennå ikke har fått svar.
- **Hold deg i regionen din.** Send til den minste
  [regionen](/guides/settings/#traffic) som når dem du skriver til.
- **Spar på batteriene.** Skru ned lysstyrken på telefonskjermen, og sjekk
  meshen på de avtalte tidspunktene i stedet for hele dagen.
- **Regn med hull.** [Dekningskartene](/map/) og analyseverktøyene trenger
  internett, så de slutter å virke. En repeater som går tom for batteri,
  faller ut av meshen. Da kan meldinger ta en annen sti eller ikke komme
  fram.

## Hva du ellers trenger {#else}

MeshCore sender korte tekstmeldinger. Det erstatter ikke en radio for
nyheter eller en telefonlinje til nødetatene. Myndighetene i landet ditt
forteller hva du ellers bør ha hjemme, for eksempel
[Denk vooruit](https://www.denkvooruit.nl) i Nederland og
[BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html)
i Tyskland.

EU-kommisjonens
[retningslinjer for beredskap i befolkningen](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness)
fra november 2026 foreslår at en husstand har en plan for hvordan du får
tak i familie og venner når mobilnettet er nede. Meshen kan være én måte, når du
har testet den hjemmefra. Retningslinjene nevner ingen mesh-radio.
