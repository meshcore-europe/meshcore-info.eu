---
title: Bidrag
lead: Frivillige skriver, tjekker og oversætter denne side. Sådan kan du hjælpe, med eller uden en GitHub-konto.
description: Tilføj dit fællesskab, en enhed eller et projekt, gennemgå en oversættelse, eller forbedr en guide på meshcore-info.eu.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '112aae38'
  seeded: '2026-12-25'
  fields: {title: '97b0c61b', lead: '676d9d91', description: '3bd97cd2'}
  sections: ['6e9d4b61', '8f48f564', '7b37f7d6', 'd4848d5b', 'a0dc19b2', '4b12bb2c', '645c82d3', 'c755b654']
  blocks: ['2f9dd6e8', '44167907', '2c974708', '889ecdf5', 'b020e1a4', 'f54feb97', '2e9d1fdd', 'b2a902ba', 'b15ce10b', 'f2d98f41', '3db6cb63', '27956f26', 'ee2d6e5e', '2e3c2fc0', '693a5d9d', '8aa01985', '96d8689d', 'c67fd14a', 'f92f7e49', '12ddca6c', 'e947e2a9', '526df4bb', 'e0d3559e']
---

Alt på dette site ligger i et offentligt
[GitHub-repository](https://github.com/meshcore-europe/meshcore-info.eu). Små ændringer
sender du via en formular på GitHub (et issue). Større ændringer sender du som en pull
request: et forslag til ændring af filerne, som en maintainer gennemgår. En
maintainer kontrollerer hver ændring, før den går live.

Har du ingen GitHub-konto? Fortæl os det på [Discord](https://discord.meshcore-info.eu/): en
manglende gruppe, en forkert oplysning eller en oversættelse, der lyder mærkelig. En frivillig
tager sig af resten.

## Hvorfor vi laver det her {#why}

Vi laver meshcore-info.eu og [meshcore-analyzer.eu](https://meshcore-analyzer.eu/), fordi vi holder af teknikken: radio, antenner og et net, du selv bygger. Og fordi en mesh, der virker godt, hjælper alle, der bruger den. Hvor mange repeatere står tæt på hinanden, bliver meshen ved med at virke, når en falder ud. Det kræver folk, der ved, hvilke indstillinger naboerne bruger, og som kan se, hvad deres node laver. Dette site forklarer, og analysatoren viser. Begge er gratis, uden reklamer, butikslinks eller sporing.

## Tilføj dit fællesskab {#community}

Driver du en lokal MeshCore-gruppe, som alle kan være med i? Udfyld
[fællesskabsformularen](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-community.yml)
med navnet, området og de offentlige links. Når vi har tilføjet din gruppe, vises den
på siden [Lokale grupper](/community/) på alle sprog.

## Foreslå en enhed eller et projekt {#device-project}

[Enhedssiden](/devices/) viser specifikationer fra producenternes
dokumentation og linker aldrig til butikker. Foreslå hardware med
[enhedsformularen](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-device.yml).
Har du bygget en app, et værktøj, en bridge eller et hardwaredesign til MeshCore med offentlig kildekode?
Tilføj det med
[projektformularen](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-project.yml).

## Gennemgå en oversættelse {#translate}

Sider på andre sprog starter som maskinoversættelser, og det står øverst på
siden. Oversættelserne ligger i deres eget repository,
[meshcore-i18n](https://github.com/meshcore-europe/meshcore-i18n), så
du aldrig behøver at røre sitets kode. Taler du et af sprogene
godt, kan du gøre oversættelsen bedre:

1. Åbn siden, og klik på "Help improve this translation". Linket åbner filen
   på GitHub, hvor du kan redigere den i din browser.
2. Ret formuleringerne. Lad links, kode, tal og navne som MeshCore
   stå præcis, som de er.
3. I blokken `translation` øverst ændrer du `status: ai` til
   `status: human`, og så foreslår du ændringen.

Korte tekster, såsom beskrivelsen af et fællesskab eller et projekt, ligger i
`data/i18n/<language>.json`. Erstat en maskinoversat tekst med din egen formulering,
skrevet som almindelig tekst mellem anførselstegn.

Arbejder du med en AI-agent? Lad den arbejde i
[oversættelsesrepositoriet](https://github.com/meshcore-europe/meshcore-i18n),
hvor trinene for agenter ligger. Agenten oversætter det, der mangler, og viser
dig resten, så du kan tjekke det. Kun det, du har læst, tæller som gennemgået.

Har du fundet et forkert ord, men ingen tid til at rette det? Meld det via
[oversættelsesformularen](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=translation-bug.yml).

## Forbedr en guide {#guides}

Guiderne skrives først på engelsk og oversættes derfra. Rettelser
og nye emner er velkomne via
[indholdsformularen](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=new-content.yml)
eller en pull request. Fakta skal have en kilde: MeshCores firmware eller dokumentation, en
myndighed, en producent eller en maintainer. Skriv med dine egne ord. Et
kort citat med kildeangivelse er fint.

[Bidragyderguiden](https://github.com/meshcore-europe/meshcore-info.eu/blob/main/CONTRIBUTING.md)
forklarer, hvordan du arbejder på sitet på din egen computer.

## Oversættelsesstatus {#coverage}

"Reviewed" betyder, at en person har kontrolleret
siden; "Machine" betyder maskinoversat og endnu ikke gennemgået;
"Outdated" betyder, at den engelske tekst er ændret, efter oversættelsen blev lavet;
"Missing" betyder, at siden endnu ikke har nogen oversættelse.

{{< coverage >}}

## Tak {#credits}

Sitet er bygget med [Astro](https://astro.build/). Det bruger skrifttyperne
IBM Plex Sans og IBM Plex Mono under SIL Open Font License. Oversættelserne
følger
konventionerne fra [kiekr-i18n](https://github.com/marcelverdult/kiekr-i18n) og
deler dens MeshCore-ordlister. Selve MeshCore udvikles på
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore).

Tekst og oversættelser er licenseret under CC BY 4.0, kode under MIT-licensen.
