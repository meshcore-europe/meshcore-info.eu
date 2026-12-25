---
title: Anbefalede indstillinger
layout: settings
lead: Det radio-preset, dit område bruger, og de indstillinger, dine naboer har ændret. Vælg dit land, indstil preset'et, og kopiér kommandoerne.
description: MeshCore-radioforudindstillingen for hvert område i Europa, dets regioner og de repeater- og companion-indstillinger, som lokale grupper har ændret, med kommandoerne.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Hvert område nedenfor bruger sin egen radioforudindstilling eller ændrer nogle af MeshCores
standardindstillinger. Alt, der ikke står på listen, beholder standarden, så du kun ændrer det,
dit område har ændret. En repeater sender beskeder videre for alle. En companion er
den node, du skriver beskeder fra: parret med din telefon eller bærbare via Bluetooth eller
USB, eller med sin egen skærm.

I [repeater-guiden](/repeater-guide/#config) kan du se, hvordan du kommer ind på din
repeaters kommandolinje, og i den [serielle konsol](/firmware/console/) her på
sitet skriver du selv kommandoer. Under hvert område kan du også sende
områdets indstillinger over USB og se de [lovmæssige grænser](/repeater-guide/#legal)
på 868 MHz.

**Har du kun en companion?** Så skal du bruge 2 ting fra denne side: forudindstillingen for dit område, og dets region, hvis det bruger en. Resten er til folk, der driver en repeater.

## Hold trafikken nede {#traffic}

Disse indstillinger gælder for alle områder. Hver repeater sender hver flood-besked,
den hører, videre. Én besked fra dig koster én udsendelse plus én for
hver repeater, der hører den. Med en duty cycle på 10 % må en repeater sende
i 360 sekunder i timen. En kort kanalbesked tager omkring 0,5
sekunder med forudindstillingen EU/UK (Narrow) og 0,23 sekunder med en SF7-forudindstilling
som Netherlands. En repeater kan altså sende omkring 650 eller 1.500 af dem videre i
timen, og alle i nærheden af den deler det antal. En besked, der når
længere ud end nødvendigt, bruger noget af det op.

**Send til den mindste region, der når dem, du skriver til.**
Regioner ligger inden i hinanden: et land, en provins, en lokal gruppe. Hver
har sin egen kode, for eksempel `nl`, `nl-ov` og `nl-ov-zwo`. En besked til
`nl-ov-zwo` bliver hos repeaterne i den gruppe. En repeater sender kun de
regioner videre, den selv har. Har den `nl`, sender den ikke `nl-ov` videre.
Sæt hver repeater i alle de regioner, den dækker, og kun dem. Din
[lokale gruppe](/community/) ved, hvilke det er.

**Er du tæt på en grænse, så aftal regioner med dine naboer.** En repeater
tæt på et andet land kan også have det lands region, for eksempel `fr` på den
tyske side af Rhinen. Så sender den beskeder for den region videre over
grænsen. Aftal det først med gruppen på den anden side.

**Begræns, hvad din repeater sender videre.** Disse indstillinger holder trafik, der
ikke behøver at nå langt, i nærområdet:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: adverts, som annoncerer en node i mesh'et, rejser
  højst 3 hop.
- `flood.max.unscoped 1`: en besked uden region går højst gennem én repeater.

**Se, hvad adverts koster.** I Montreals mesh var mere end 1 ud af 6 pakker
en advert: 188.927 af 1.051.112 på 30 dage, talt den 20. september 2026.
Meshets operatører anbefaler nu
[færre adverts og en lavere hop-grænse](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/).
De værdier gælder for Montreal. Har dit område ændret disse indstillinger, står
dets egne værdier på listen nedenfor.

## Hurtigere forudindstilling eller mindre trafik? {#faster}

På et travlt mesh støder pakker sammen, og beskeder går tabt. Nogle grupper skifter så
til en hurtigere forudindstilling. En lavere spreading factor (SF) sender hver pakke på kortere
tid, men når ikke helt så langt.

Det hollandske fællesskab målte dette fra 6. til 8. marts 2026 med 138 nodepar
fra 24 operatører. Deres
[SF-testrapport](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) viste:

- På de samme par nåede 33,5 % af sporingerne den anden ende på SF8, 59,6 % på
  SF7 og 51,5 % på SF6.
- Ifølge rapportens skøn hører SF7 3 dB dårligere end SF8.
- Overbelastning var den største årsag til mislykkede sporinger. Spreading factor
  kom ind på andenpladsen.

I det mesh opvejede de kortere pakker de 3 dB. Holland bruger nu SF7, og [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) viser indstillingerne trin for trin.

Portugal valgte SF7 til 868 MHz i oktober 2025. Landets
[undersøgelse](https://www.meshcore.pt/en/docs/articles/estudo868) beregner,
hvor lang tid hver pakke tager. [Opfølgningen](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
viser, hvorfor en smal kanal på 869.618 MHz holder sig fri af LoRaWAN, et netværk,
som mange sensorer bruger.

Grupper i Hamburg og Kiel testede SF7 den 14. november 2026, og MeshCore
Analyzer målte på det. Observere, der skiftede til SF7, brugte mindre tid på at modtage.
Andelen af forbindelser, der holdt, lå inden for udsvinget på almindelige dage.
[Resultaterne](https://meshcore-analyzer.eu/#sf7-hamburg-results) er på tysk.
Repeater-operatørerne i HanseMesh stemte derefter 16 mod 2 for SF7. Hamburg og omegn
[har brugt det siden 6. december 2026](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Prøv mindre trafik først.** Indstillingerne under
[hold trafikken nede](#traffic) koster ingen rækkevidde. Skift til en ny forudindstilling på
alle noder i området på én gang: en node hører kun noder med sin egen forudindstilling.
Aftal det i din [lokale gruppe](/community/).
