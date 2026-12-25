---
title: Doprinesi
lead: Volonteri pišu, proveravaju i prevode ovaj sajt. Evo kako možeš da pomogneš, sa GitHub nalogom ili bez njega.
description: Dodaj svoju zajednicu, uređaj ili projekat, pregledaj prevod ili poboljšaj neki vodič na meshcore-info.eu.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '112aae38'
  seeded: '2026-12-25'
  fields: {title: '97b0c61b', lead: '676d9d91', description: '3bd97cd2'}
  sections: ['6e9d4b61', '8f48f564', '7b37f7d6', 'd4848d5b', 'a0dc19b2', '4b12bb2c', '645c82d3', 'c755b654']
  blocks: ['2f9dd6e8', '44167907', '2c974708', '889ecdf5', 'b020e1a4', 'f54feb97', '2e9d1fdd', 'b2a902ba', 'b15ce10b', 'f2d98f41', '3db6cb63', '27956f26', 'ee2d6e5e', '2e3c2fc0', '693a5d9d', '8aa01985', '96d8689d', 'c67fd14a', 'f92f7e49', '12ddca6c', 'e947e2a9', '526df4bb', 'e0d3559e']
---

Sav sadržaj ovog sajta nalazi se u javnom
[GitHub repozitorijumu](https://github.com/meshcore-europe/meshcore-info.eu). Za male izmene
popunjavaš formular na GitHub-u (issue). Veće izmene šalješ kao pull
request: to je predlog izmene fajlova koji pregleda održavalac. Održavalac proverava
svaku izmenu pre objavljivanja.

Nemaš GitHub nalog? Javi nam na [Discord-u](https://discord.meshcore-info.eu/) ako primetiš
da neka grupa nedostaje, da je neki podatak netačan ili da prevod čudno zvuči. Dalje
to preuzima volonter.

## Zašto ovo radimo {#why}

Pravimo meshcore-info.eu i [meshcore-analyzer.eu](https://meshcore-analyzer.eu/) jer volimo tehniku: radio, antene i mrežu koju gradiš sopstvenim rukama. I zato što mesh koji dobro radi pomaže svima koji ga koriste. Gde je mnogo repetitora blizu jedan drugom, mreža nastavlja da radi kada jedan ispadne. Za to su potrebni ljudi koji znaju koja podešavanja koriste njihove komšije i koji mogu da vide šta njihov čvor radi. Ovaj sajt to objašnjava, a analizator to pokazuje. Oba su besplatna, bez reklama, linkova ka prodavnicama i praćenja.

## Dodaj svoju zajednicu {#community}

Vodiš lokalnu MeshCore grupu kojoj svako može da se pridruži? Popuni
[formular za zajednicu](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-community.yml)
sa imenom, područjem i javnim linkovima. Kada je dodamo, tvoja grupa će se pojaviti
na stranici [Lokalne grupe](/community/) na svim jezicima.

## Predloži uređaj ili projekat {#device-project}

Na [stranici o uređajima](/devices/) navodimo specifikacije iz dokumentacije proizvođača
i nikada ne stavljamo linkove ka prodavnicama. Hardver možeš da predložiš preko
[formulara za uređaje](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-device.yml).
Napravio si aplikaciju, alat, most ili hardverski dizajn za MeshCore s javnim izvornim
kodom? Dodaj ga preko
[formulara za projekte](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-project.yml).

## Pregledaj prevod {#translate}

Stranice na drugim jezicima u početku su mašinski prevodi, i to piše na njihovom
vrhu. Prevodi se nalaze u posebnom repozitorijumu,
[meshcore-i18n](https://github.com/meshcore-europe/meshcore-i18n), pa
nikada ne moraš da diraš kod sajta. Ako dobro znaš neki od tih jezika, možeš da poboljšaš prevod:

1. Otvori stranicu i klikni na „Pomozi da poboljšamo ovaj prevod”. Tako otvaraš
   fajl na GitHub-u, gde možeš da ga izmeniš u pregledaču.
2. Popravi formulacije. Linkove, kod, brojeve i nazive kao što je MeshCore
   ostavi tačno onakve kakvi jesu.
3. U bloku `translation` na vrhu promeni `status: ai` u
   `status: human`, pa predloži izmenu.

Kratki tekstovi, kao što je opis zajednice ili projekta, nalaze se u
`data/i18n/<language>.json`. Mašinski unos zameni svojim rečima,
napisanim kao običan tekst između navodnika.

Radiš sa AI agentom? Pusti ga da radi u
[repozitorijumu za prevode](https://github.com/meshcore-europe/meshcore-i18n),
gde su koraci za agente. Agent prevodi ono što nedostaje, a ostatak ti pokazuje
na proveru. Pregledano je samo ono što si pročitao.

Primetio si pogrešnu reč, ali nemaš vremena da je ispraviš? Prijavi je preko
[formulara za prevode](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=translation-bug.yml).

## Poboljšaj vodič {#guides}

Vodiči se prvo pišu na engleskom, a zatim se prevode sa engleskog. Ispravke
i nove teme možeš da pošalješ preko
[formulara za sadržaj](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=new-content.yml)
ili kao pull request. Činjenice moraju da imaju izvor: firmver ili dokumentaciju MeshCore-a,
regulatora, proizvođača ili održavaoca. Piši svojim rečima.
Kratak citat sa navedenim izvorom je u redu.

U [vodiču za saradnike](https://github.com/meshcore-europe/meshcore-info.eu/blob/main/CONTRIBUTING.md)
piše kako da radiš na sajtu na svom računaru.

## Status prevoda {#coverage}

„Pregledano” znači da je prevod proverio čovek; „Mašinski” znači da je prevod
mašinski i da ga još niko nije pregledao;
„Zastarelo” znači da se engleski tekst promenio nakon što je prevod nastao;
„Nedostaje” znači da stranica još nema prevod.

{{< coverage >}}

## Zasluge {#credits}

Sajt je napravljen pomoću alata [Astro](https://astro.build/). Koristi fontove
IBM Plex Sans i IBM Plex Mono, pod licencom SIL Open Font License. Prevodi
prate
konvencije projekta [kiekr-i18n](https://github.com/marcelverdult/kiekr-i18n) i
koriste njegove MeshCore glosare. Sam MeshCore se razvija na
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore).

Tekst i prevodi su objavljeni pod licencom CC BY 4.0, a kod pod licencom
MIT.
