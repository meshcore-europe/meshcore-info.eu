---
title: Anbefalte innstillinger
layout: settings
lead: Radiopresetet området ditt bruker, og innstillingene naboene dine har endret. Velg land, still inn presetet og kopier kommandoene.
description: MeshCore-radioens forhåndsinnstilling per område i Europa, regionene, og repeater- og companion-innstillingene lokale grupper har endret, med kommandoene.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Hvert område nedenfor bruker sin egen radioforhåndsinnstilling, eller endrer noen av MeshCores standardverdier. Alt som ikke står oppført, beholder standardverdien, så du endrer bare det området ditt har endret. En repeater sender meldinger videre for alle. En companion er noden du sender meldinger fra: paret med telefonen eller den bærbare PC-en din via Bluetooth eller USB, eller med sin egen skjerm.

[Repeater-guiden](/repeater-guide/#config) viser hvordan du kommer til kommandolinjen
på repeateren din. I [seriekonsollen](/firmware/console/) på dette nettstedet
skriver du kommandoer selv. Under hvert område kan du også sende innstillingene
over USB og se de [lovlige grensene](/repeater-guide/#legal) på 868 MHz.

**Har du bare en companion?** Da trenger du 2 ting fra denne siden: forhåndsinnstillingen for området ditt, og regionen hvis området bruker en. Resten er for folk som driver en repeater.

## Hold trafikken nede {#traffic}

Disse innstillingene gjelder for alle områder. Hver repeater videresender alle flood-meldinger den hører. Én melding fra deg koster én sending, pluss én for hver repeater som hører den. Med en driftssyklus på 10 % kan en repeater sende i 360 sekunder i timen. En kort kanalmelding tar omtrent 0,5 sekunder med forhåndsinnstillingen EU/UK (Narrow) og 0,23 sekunder med en SF7-forhåndsinnstilling som Netherlands. En repeater kan da videresende omtrent 650 eller 1500 slike meldinger i timen, og alle rundt den deler på dette antallet. En melding som går lenger enn nødvendig, bruker opp en del av det.

**Send til den minste regionen som når dem du skriver til.**
Regioner ligger inni hverandre: et land, et fylke, en lokal gruppe. Hver har sin
egen kode, for eksempel `nl`, `nl-ov` og `nl-ov-zwo`. En melding til `nl-ov-zwo`
blir værende hos repeaterne i den gruppen. En repeater sender bare videre de
regionene den selv har: har den `nl`, sender den ikke videre `nl-ov`. Legg hver
repeater i alle regionene den betjener, og bare i dem. Den [lokale gruppen din](/community/)
vet hvilke det er.

**Nær en grense: avtal regioner med naboene dine.** En repeater nær et
annet land kan også ha regionen til det landet, for eksempel `fr` på den tyske
siden av Rhinen. Da sender den meldinger for den regionen videre over grensen.
Avtal dette først med gruppen på den andre siden.

**Begrens hva repeateren din sender videre.** Disse innstillingene holder trafikk
som ikke trenger å gå langt, i nærområdet:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: adverts, som gjør en node kjent i meshet, går
  maksimalt 3 hopp.
- `flood.max.unscoped 1`: en melding uten region går gjennom maksimalt én
  repeater.

**Se hva adverts koster.** I meshet i Montreal var mer enn 1 av 6 pakker
en advert: 188 927 av 1 051 112 på 30 dager, telt 20. september 2026.
Operatørene der anbefaler nå
[færre adverts og lavere hoppgrense](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/).
Disse verdiene gjelder for Montreal. Har området ditt endret disse innstillingene, står
områdets egne verdier i listen nedenfor.

## Raskere forhåndsinnstilling eller mindre trafikk? {#faster}

I et travelt mesh kolliderer pakker, og meldinger går tapt. Noen grupper bytter da
til en raskere forhåndsinnstilling. En lavere spreading factor (SF) sender hver pakke
på kortere tid, men når ikke fullt så langt.

Det nederlandske miljøet målte dette fra 6. til 8. mars 2026, med 138 nodepar
fra 24 operatører. I
[SF-testrapporten](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) kom de fram til dette:

- På de samme parene nådde 33,5 % av tracene fram til den andre enden på SF8, 59,6 % på
  SF7 og 51,5 % på SF6.
- Rapporten anslår at SF7 hører 3 dB dårligere enn SF8.
- Overbelastning var hovedårsaken når en trace feilet. Spreading factor kom
  på andreplass.

I det meshet veide de kortere pakkene opp for de 3 dB. Nederland bruker nå SF7, og [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) viser innstillingene steg for steg.

Portugal valgte SF7 for 868 MHz i oktober 2025. [Studien](https://www.meshcore.pt/en/docs/articles/estudo868) deres regner ut hvor lang tid hver pakke tar. [Oppfølgingsartikkelen](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
viser hvorfor en smal kanal på 869.618 MHz holder seg unna LoRaWAN, et nettverk
som mange sensorer bruker.

Grupper i Hamburg og Kiel testet SF7 14. november 2026, og MeshCore
Analyzer målte det. Observatører som byttet til SF7, brukte mindre tid på å motta.
Andelen forbindelser som holdt seg, lå innenfor variasjonen på vanlige dager.
[Resultatene](https://meshcore-analyzer.eu/#sf7-hamburg-results) er på tysk.
Repeater-operatørene i HanseMesh stemte deretter 16 mot 2 for SF7. Hamburg og
omegn
[har brukt det siden 6. desember 2026](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Prøv å redusere trafikken først.** Innstillingene under
[hold trafikken nede](#traffic) koster deg ingen rekkevidde. Bytt til en ny forhåndsinnstilling
samtidig med alle nodene i området: en node hører bare noder med samme forhåndsinnstilling.
Bli enige om det i den [lokale gruppen din](/community/).
