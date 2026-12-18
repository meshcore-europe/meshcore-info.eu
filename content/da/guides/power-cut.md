---
title: Når strømmen er væk i flere dage
lead: MeshCore kræver hverken internet eller strøm fra nettet, men kun hvis du sætter det op, før strømmen forsvinder. Her kan du se, hvad du skal ordne nu, og hvordan du bruger mesh'et, mens strømmen er væk.
description: 'Gør MeshCore klar til en lang strømafbrydelse: oplad og test din companion, kend din lokale gruppes kanal, hold din repeater kørende på batteri eller sol, og send mindre, mens strømmen er væk.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4600a45'
  seeded: '2026-12-18'
  fields: {title: 'd0928dc1', lead: 'c2cd8f40', description: '69fbf406'}
  sections: ['1aeff80d', 'c0199dfb', '420b03c9', 'b1c1ebc7', 'ef224612']
  blocks: ['adb0f29e', 'bed6b0c8', 'c9437770', 'c958a61a', 'f25705d0', '390e3cb9', 'c181d419', 'bd673703', '1e1539fa', 'c0c80516', 'df5bb7e6', '5f9ed6c5']
---

En companion og en repeater på batteri bliver ved med at sende beskeder
videre, når strømmen og internettet er væk. Det virker kun, hvis du har sat
det hele op på forhånd. Under en strømafbrydelse kan du ikke hente en app,
slå en kanal op eller købe et board. Denne side følger MeshCore firmware 1.19.0.

{{< callout type="warning" >}}
MeshCore er ikke en nødtjeneste. Er du i fare, så ring 112. Ingen ved, om
mesh'et i dit område bringer en besked frem i en krise. Det afhænger af
repeaterne omkring dig, deres batterier og trafikken.
{{< /callout >}}

## Før strømmen går {#before}

- **Sæt din companion op nu.** En companion er den node, du skriver fra.
  Den er parret med din telefon. MeshCore-appen taler med den over
  Bluetooth, uden internet. Flash den, par den, og vælg dit områdes
  [forudindstilling](/guides/settings/) i dag.
- **Gem dine kontakter og kanaler.** Tilføj de folk, du vil kunne nå, som
  kontakter, og meld dig ind i dine lokale kanaler. Under strømafbrydelsen
  er der ingen hjemmeside, hvor du kan slå dem op.
- **Aftal en kanal med din husstand.** Vælg én kanal og et tidspunkt til at
  tjekke den, for eksempel hver hele time. Skriv det ned på papir.
- **Kend din lokale gruppe.** Din [lokale gruppe](/community/) ved, hvilke
  repeatere der har batterier, og har måske en kanal til netop det. Spørg nu.
- **Lad op, og hold det opladet.** Hav en powerbank til din telefon og din
  companion, og lad begge op hver måned. Tjek, hvor længe din companion
  kører på én opladning.
- **Test det.** Send en besked til en, der bor et par gader væk, en gang om
  måneden. Så ved du, at det virker, før du får brug for det.

## Din repeater {#repeater}

En repeater sender beskeder videre for alle. Kører den på strøm fra nettet,
stopper den, når strømmen går. Sådan holder du den kørende:

- **Giv den et batteri.** Planlæg efter mindst 5 til 7 dage uden sol. I
  [repeater-guiden](/repeater-guide/#power) kan du se, hvordan du måler
  forbruget og dimensionerer batteriet og panelet.
- **Slå strømbesparelse til.** Med `powersaving on` sover repeateren mellem
  pakkerne.
- **Sørg for, at uret overlever.** En repeater uden urmodul mister tiden ved
  hver strømafbrydelse. Med `clock sync` fra din telefon stiller du det igen.

## Mens strømmen er væk {#during}

- **Send mindre.** Hver repeater, der hører din besked, sender den igen, og
  de deler alle sendetiden. Hold beskederne korte, og gentag ikke en besked,
  som endnu ikke er besvaret.
- **Bliv i din region.** Send til den mindste
  [region](/guides/settings/#traffic), der når de folk, du skriver til.
- **Spar på batterierne.** Skru ned for lysstyrken på din telefons skærm, og
  tjek mesh'et på de aftalte tidspunkter i stedet for hele dagen.
- **Regn med huller.** [Dækningskortene](/map/) og analyseværktøjerne kræver
  internet, så de holder op med at virke. En repeater, hvis batteri løber
  tørt, falder ud af mesh'et. Så tager beskederne måske en anden sti, eller
  de når ikke frem.

## Hvad du ellers har brug for {#else}

MeshCore sender korte tekstbeskeder. Det erstatter ikke en radio til
nyheder eller en telefonlinje til alarmcentralen. Myndighederne i dit land
fortæller, hvad du ellers skal have derhjemme, for eksempel
[Denk vooruit](https://www.denkvooruit.nl) i Nederlandene og
[BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html)
i Tyskland.

Europa-Kommissionens
[retningslinjer for befolkningens beredskab](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness)
fra november 2026 foreslår, at en husstands plan beskriver, hvordan du når
familie og venner, når mobilnettet er nede. Mesh'et kan være én måde, når
du har testet det hjemmefra. Retningslinjerne nævner ingen mesh-radio.
