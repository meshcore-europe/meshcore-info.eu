---
title: Prispej
lead: Dobrovoľníci píšu, kontrolujú a prekladajú túto stránku. Tu je postup, ako môžeš pomôcť, s účtom na GitHub alebo bez neho.
description: Pridaj svoju komunitu, zariadenie alebo projekt, skontroluj preklad alebo vylepši návod na meshcore-info.eu.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '112aae38'
  seeded: '2026-12-25'
  fields: {title: '97b0c61b', lead: '676d9d91', description: '3bd97cd2'}
  sections: ['6e9d4b61', '8f48f564', '7b37f7d6', 'd4848d5b', 'a0dc19b2', '4b12bb2c', '645c82d3', 'c755b654']
  blocks: ['2f9dd6e8', '44167907', '2c974708', '889ecdf5', 'b020e1a4', 'f54feb97', '2e9d1fdd', 'b2a902ba', 'b15ce10b', 'f2d98f41', '3db6cb63', '27956f26', 'ee2d6e5e', '2e3c2fc0', '693a5d9d', '8aa01985', '96d8689d', 'c67fd14a', 'f92f7e49', '12ddca6c', 'e947e2a9', '526df4bb', 'e0d3559e']
---

Celý obsah tohto webu je vo verejnom
[repozitári na GitHube](https://github.com/meshcore-europe/meshcore-info.eu). Malé zmeny
navrhneš cez formulár na GitHube (issue). Väčšie zmeny pošleš ako pull
request: je to návrh úpravy súborov, ktorý posúdi správca. Správca skontroluje
každú zmenu pred zverejnením.

Nemáš účet na GitHube? Napíš nám na [Discord](https://discord.meshcore-info.eu/), ak chýba
nejaká skupina, nesedí nejaký fakt alebo preklad znie zvláštne. Ďalej sa o to
postará dobrovoľník.

## Prečo to robíme {#why}

Robíme meshcore-info.eu a [meshcore-analyzer.eu](https://meshcore-analyzer.eu/), lebo máme radi techniku: rádio, antény a sieť, ktorú staviaš vlastnými rukami. A preto, že mesh, ktorý dobre funguje, pomáha každému, kto ho používa. Kde je veľa repeaterov blízko seba, sieť beží ďalej, keď jeden vypadne. Na to treba ľudí, ktorí vedia, aké nastavenia používajú ich susedia, a ktorí vidia, čo robí ich uzol. Táto stránka to vysvetľuje a analyzátor to ukazuje. Oboje je zadarmo, bez reklám, odkazov na obchody a sledovania.

## Pridaj svoju komunitu {#community}

Vedieš miestnu skupinu MeshCore, ku ktorej sa môže pridať ktokoľvek? Vyplň
[formulár pre komunity](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-community.yml)
a uveď v ňom názov, oblasť a verejné odkazy. Keď skupinu pridáme, zobrazí sa
na stránke [Miestne skupiny](/community/) vo všetkých jazykoch.

## Navrhni zariadenie alebo projekt {#device-project}

Na [stránke zariadení](/devices/) uvádzame špecifikácie z dokumentácie výrobcov
a nikdy neodkazujeme na obchody. Hardvér navrhneš cez
[formulár pre zariadenia](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-device.yml).
Vytvoril si pre MeshCore aplikáciu, nástroj, most alebo hardvérový návrh s verejným
zdrojovým kódom? Pridaj projekt cez
[formulár pre projekty](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-project.yml).

## Skontroluj preklad {#translate}

Stránky v iných jazykoch vznikajú najprv strojovým prekladom a na ich začiatku
je o tom upozornenie. Preklady majú vlastný repozitár,
[meshcore-i18n](https://github.com/meshcore-europe/meshcore-i18n), takže
kód webu nikdy nemusíš upravovať. Ak dobre ovládaš niektorý z jazykov,
môžeš preklad vylepšiť:

1. Otvor stránku a klikni na „Pomôž vylepšiť tento preklad“. Súbor sa otvorí
   na GitHube, kde ho môžeš upraviť v prehliadači.
2. Oprav znenie. Odkazy, kód, čísla a názvy ako MeshCore ponechaj
   presne tak, ako sú.
3. V bloku `translation` na začiatku súboru zmeň `status: ai` na
   `status: human` a navrhni zmenu.

Krátke texty, napríklad popis komunity alebo projektu, sú v
`data/i18n/<language>.json`. Strojový záznam nahraď vlastným znením.
Napíš ho ako obyčajný text medzi úvodzovkami.

Pracuješ s AI agentom? Nechaj ho pracovať v
[repozitári prekladov](https://github.com/meshcore-europe/meshcore-i18n),
kde sú pokyny pre agentov. Agent preloží to, čo chýba, a zvyšok ti ukáže
na kontrolu. Za skontrolované sa počíta len to, čo si si prečítal.

Našiel si nesprávne slovo, ale nemáš čas ho opraviť? Nahlás ho cez
[formulár pre preklady](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=translation-bug.yml).

## Vylepši návod {#guides}

Návody píšeme najprv po anglicky a z angličtiny ich prekladáme. Opravy
a nové témy uvítame cez
[formulár na obsah](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=new-content.yml)
alebo pull request. Fakty musia mať zdroj: firmvér alebo dokumentáciu MeshCore,
regulačný úrad, výrobcu alebo správcu. Píš vlastnými slovami. Krátky
citát s uvedeným zdrojom je v poriadku.

[Príručka pre prispievateľov](https://github.com/meshcore-europe/meshcore-info.eu/blob/main/CONTRIBUTING.md)
vysvetľuje, ako môžeš na webe pracovať na vlastnom počítači.

## Stav prekladov {#coverage}

„Skontrolované“ znamená, že preklad skontroloval človek. „Strojové“ znamená,
že ide o strojový preklad, ktorý ešte nikto neskontroloval. „Zastarané“ znamená,
že sa anglický text po vzniku prekladu zmenil. „Chýba“ znamená,
že stránka ešte nemá preklad.

{{< coverage >}}

## Poďakovanie {#credits}

Web je postavený na [Astro](https://astro.build/). Používa písma
IBM Plex Sans a IBM Plex Mono pod licenciou SIL Open Font License. Preklady
sa riadia konvenciami projektu [kiekr-i18n](https://github.com/marcelverdult/kiekr-i18n)
a používajú jeho glosáre MeshCore. Samotný MeshCore sa vyvíja v repozitári
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore).

Na text a preklady sa vzťahuje licencia CC BY 4.0, na kód licencia MIT.
