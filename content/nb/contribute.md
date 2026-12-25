---
title: Bidra
lead: Frivillige skriver, sjekker og oversetter dette nettstedet. Slik kan du hjelpe, med eller uten GitHub-konto.
description: Legg til gruppen din, en enhet eller et prosjekt, gå gjennom en oversettelse eller forbedre en guide på meshcore-info.eu.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '112aae38'
  seeded: '2026-12-25'
  fields: {title: '97b0c61b', lead: '676d9d91', description: '3bd97cd2'}
  sections: ['6e9d4b61', '8f48f564', '7b37f7d6', 'd4848d5b', 'a0dc19b2', '4b12bb2c', '645c82d3', 'c755b654']
  blocks: ['2f9dd6e8', '44167907', '2c974708', '889ecdf5', 'b020e1a4', 'f54feb97', '2e9d1fdd', 'b2a902ba', 'b15ce10b', 'f2d98f41', '3db6cb63', '27956f26', 'ee2d6e5e', '2e3c2fc0', '693a5d9d', '8aa01985', '96d8689d', 'c67fd14a', 'f92f7e49', '12ddca6c', 'e947e2a9', '526df4bb', 'e0d3559e']
---

Alt på dette nettstedet ligger i et offentlig
[GitHub-repository](https://github.com/meshcore-europe/meshcore-info.eu). Små endringer
sender du inn via et skjema på GitHub (en issue). Større endringer sender du inn som en pull
request: et forslag til endring i filene, som en vedlikeholder går gjennom. En
vedlikeholder sjekker hver endring før den blir publisert.

Har du ikke GitHub-konto? Si fra på [Discord](https://discord.meshcore-info.eu/): en
gruppe som mangler, en opplysning som er feil eller en oversettelse som høres rar ut. En frivillig
tar det derfra.

## Hvorfor vi lager dette {#why}

Vi lager meshcore-info.eu og [meshcore-analyzer.eu](https://meshcore-analyzer.eu/) fordi vi liker teknikken: radio, antenner og et nett du bygger selv. Og fordi en mesh som virker godt, hjelper alle som bruker den. Der mange repeatere står nær hverandre, fortsetter meshen å virke når en faller ut. Det krever folk som vet hvilke innstillinger naboene bruker, og som kan se hva noden deres gjør. Dette nettstedet forklarer, og analysatoren viser. Begge er gratis, uten reklame, butikklenker eller sporing.

## Legg til gruppen din {#community}

Driver du en lokal MeshCore-gruppe som alle kan bli med i? Fyll ut
[skjemaet for grupper](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-community.yml)
med navnet, området og de offentlige lenkene. Når gruppen er lagt til, vises den
på siden [Lokale grupper](/community/) på alle språk.

## Foreslå en enhet eller et prosjekt {#device-project}

[Enhetssiden](/devices/) viser spesifikasjoner fra produsentenes
dokumentasjon og lenker aldri til butikker. Foreslå maskinvare med
[enhetsskjemaet](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-device.yml).
Har du laget en app, et verktøy, en bro eller et maskinvaredesign for MeshCore med åpen kildekode?
Legg det til med
[prosjektskjemaet](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-project.yml).

## Gå gjennom en oversettelse {#translate}

Sider på andre språk starter som maskinoversettelser, og det står øverst på siden.
Oversettelsene ligger i et eget repository,
[meshcore-i18n](https://github.com/meshcore-europe/meshcore-i18n), så
du trenger aldri å røre koden til nettstedet. Snakker du et av språkene
godt, kan du gjøre oversettelsen bedre:

1. Åpne siden og klikk på «Hjelp til å forbedre denne oversettelsen». Da åpnes
   filen på GitHub, og du kan redigere den i nettleseren.
2. Rett opp formuleringene. Behold lenker, kode, tall og navn som MeshCore
   nøyaktig som de er.
3. I `translation`-blokken øverst endrer du `status: ai` til
   `status: human`. Deretter foreslår du endringen.

Korte tekster, som beskrivelsen av et fellesskap eller et prosjekt, ligger i
`data/i18n/<language>.json`. Bytt ut en maskinoversatt oppføring med dine egne ord,
skrevet som ren tekst mellom anførselstegn.

Jobber du med en AI-agent? La den jobbe i
[oversettelsesrepositoryet](https://github.com/meshcore-europe/meshcore-i18n),
der stegene for agenter ligger. Agenten oversetter det som mangler og viser
deg resten, så du kan sjekke det. Bare det du har lest, regnes som gjennomgått.

Har du funnet et feil ord, men ikke tid til å rette det? Meld fra med
[oversettelsesskjemaet](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=translation-bug.yml).

## Forbedre en guide {#guides}

Guider skrives først på engelsk og oversettes derfra. Rettelser
og nye temaer er velkomne via
[innholdsskjemaet](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=new-content.yml)
eller en pull request. Fakta må ha en kilde: MeshCores firmware eller dokumentasjon, en
tilsynsmyndighet, en produsent eller en vedlikeholder. Skriv med egne ord. Et
kort sitat med kilde er greit.

[Bidragsguiden](https://github.com/meshcore-europe/meshcore-info.eu/blob/main/CONTRIBUTING.md)
forklarer hvordan du jobber med nettstedet på din egen datamaskin.

## Status for oversettelser {#coverage}

«Gjennomgått» betyr at en person har sjekket siden. «Maskin» betyr maskinoversatt og ikke gjennomgått ennå.
«Utdatert» betyr at den engelske teksten er endret etter at oversettelsen ble laget.
«Mangler» betyr at siden ikke har noen oversettelse ennå.

{{< coverage >}}

## Takk til {#credits}

Nettstedet er bygget med [Astro](https://astro.build/). Det bruker skrifttypene
IBM Plex Sans og IBM Plex Mono, under SIL Open Font License. Oversettelsene
følger
konvensjonene til [kiekr-i18n](https://github.com/marcelverdult/kiekr-i18n) og
bruker de samme MeshCore-ordlistene. Selve MeshCore utvikles i
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore).

Tekst og oversettelser er lisensiert under CC BY 4.0, koden under MIT-lisensen.
