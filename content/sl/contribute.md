---
title: Sodeluj
lead: Prostovoljci pišejo, preverjajo in prevajajo to spletno mesto. Tukaj izveš, kako lahko pomagaš, z računom GitHub ali brez njega.
description: Dodaj svojo skupnost, napravo ali projekt, preglej prevod ali izboljšaj vodnik na meshcore-info.eu.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '112aae38'
  seeded: '2026-12-25'
  fields: {title: '97b0c61b', lead: '676d9d91', description: '3bd97cd2'}
  sections: ['6e9d4b61', '8f48f564', '7b37f7d6', 'd4848d5b', 'a0dc19b2', '4b12bb2c', '645c82d3', 'c755b654']
  blocks: ['2f9dd6e8', '44167907', '2c974708', '889ecdf5', 'b020e1a4', 'f54feb97', '2e9d1fdd', 'b2a902ba', 'b15ce10b', 'f2d98f41', '3db6cb63', '27956f26', 'ee2d6e5e', '2e3c2fc0', '693a5d9d', '8aa01985', '96d8689d', 'c67fd14a', 'f92f7e49', '12ddca6c', 'e947e2a9', '526df4bb', 'e0d3559e']
---

Vsa vsebina tega spletnega mesta je v javnem
[repozitoriju GitHub](https://github.com/meshcore-europe/meshcore-info.eu). Manjše spremembe
oddaš prek obrazca na GitHubu (issue). Za večje spremembe odpreš pull
request: to je predlog sprememb datotek, ki ga pregleda vzdrževalec. Vzdrževalec
vsako spremembo preveri pred objavo.

Nimaš računa GitHub? Povej nam na [Discordu](https://discord.meshcore-info.eu/), če
manjka kakšna skupina, če je podatek napačen ali če prevod zveni čudno. Zadevo
nato prevzame prostovoljec.

## Zakaj to delamo {#why}

meshcore-info.eu in [meshcore-analyzer.eu](https://meshcore-analyzer.eu/) delamo, ker imamo radi tehniko: radio, antene in omrežje, ki ga gradiš z lastnimi rokami. In ker mreža, ki dobro deluje, pomaga vsem, ki jo uporabljajo. Kjer je veliko repetitorjev blizu skupaj, omrežje deluje naprej, ko eden izpade. Za to so potrebni ljudje, ki vedo, katere nastavitve uporabljajo njihovi sosedje, in ki lahko vidijo, kaj počne njihovo vozlišče. Ta stran to razloži, analizator pa to pokaže. Oboje je brezplačno, brez oglasov, povezav do trgovin in sledenja.

## Dodaj svojo skupnost {#community}

Vodiš lokalno skupino MeshCore, ki se ji lahko pridruži vsakdo? Izpolni
[obrazec za skupnost](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-community.yml)
z imenom, območjem in javnimi povezavami. Ko jo dodamo, se bo tvoja skupina pojavila
na strani [Lokalne skupine](/community/) v vseh jezikih.

## Predlagaj napravo ali projekt {#device-project}

Na [strani z napravami](/devices/) so navedeni tehnični podatki iz dokumentacije proizvajalcev,
povezav do trgovin pa tam nikoli ne objavljamo. Strojno opremo predlagaj prek
[obrazca za napravo](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-device.yml).
Si za MeshCore izdelal aplikacijo, orodje, most ali načrt strojne opreme z javno izvorno
kodo? Projekt dodaj prek
[obrazca za projekt](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-project.yml).

## Preglej prevod {#translate}

Strani v drugih jezikih najprej nastanejo s strojnim prevajanjem, kar piše tudi na vrhu
strani. Prevodi so v ločenem repozitoriju,
[meshcore-i18n](https://github.com/meshcore-europe/meshcore-i18n), zato
ti kode spletnega mesta nikoli ni treba spreminjati. Če dobro govoriš enega od teh jezikov,
lahko prevod izboljšaš:

1. Odpri stran in klikni »Pomagaj izboljšati ta prevod«. Datoteka se odpre
   na GitHubu, kjer jo lahko urejaš v brskalniku.
2. Popravi besedilo. Povezave, kodo, številke in imena, kot je MeshCore, pusti
   natanko takšne, kot so.
3. V bloku `translation` na vrhu zamenjaj `status: ai` s
   `status: human` in predlagaj spremembo.

Kratka besedila, kot je opis skupnosti ali projekta, so v
`data/i18n/<language>.json`. Strojno preveden vnos zamenjaj s svojo ubeseditvijo,
zapisano kot navadno besedilo med narekovaji.

Delaš z agentom AI? Naj dela v
[repozitoriju s prevodi](https://github.com/meshcore-europe/meshcore-i18n),
kjer so opisani koraki za agente. Agent prevede, kar manjka, in ti pokaže
ostalo v pregled. Za pregledano šteje le tisto, kar si prebral.

Si opazil napačno besedo, a nimaš časa za popravek? Sporoči jo prek
[obrazca za prevode](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=translation-bug.yml).

## Izboljšaj vodnik {#guides}

Vodniki najprej nastanejo v angleščini, iz nje pa jih nato prevedemo. Popravke
in nove teme sprejemamo prek
[obrazca za vsebino](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=new-content.yml)
ali kot pull request. Dejstva morajo imeti vir: vdelano programsko opremo ali dokumentacijo MeshCore,
regulatorja, proizvajalca ali vzdrževalca. Piši s svojimi besedami.
Kratek citat z navedbo vira je v redu.

V [vodniku za sodelavce](https://github.com/meshcore-europe/meshcore-info.eu/blob/main/CONTRIBUTING.md)
piše, kako spletno mesto urejaš na svojem računalniku.

## Stanje prevodov {#coverage}

»Pregledano« pomeni, da je prevod preveril
človek; »Strojno« pomeni, da je prevod strojen in še ni pregledan;
»Zastarelo« pomeni, da se je angleško besedilo spremenilo po nastanku prevoda;
»Manjka« pomeni, da stran še nima prevoda.

{{< coverage >}}

## Zasluge {#credits}

Spletno mesto je izdelano z [Astrom](https://astro.build/). Uporablja pisavi
IBM Plex Sans in IBM Plex Mono pod licenco SIL Open Font License. Prevodi
sledijo
pravilom projekta [kiekr-i18n](https://github.com/marcelverdult/kiekr-i18n) in
uporabljajo njegove glosarje za MeshCore. Sam MeshCore razvijajo na
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore).

Za besedilo in prevode velja licenca CC BY 4.0, za kodo pa licenca
MIT.
