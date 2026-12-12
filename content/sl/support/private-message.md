---
title: Pošlji zasebno sporočilo
lead: 'Odpri stik in piši. Sporočilo lahko prebere samo ta oseba: šifrirano je od konca do konca, aplikacija pa pokaže, kdaj je prispelo.'
description: 'Pošlji zasebno (neposredno) sporočilo v MeshCore: odpri stik in piši, preveri, kdaj je prispelo, in kaj narediš, če ne prispe. Preverjeno z vdelano programsko opremo 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '84f28bf0'
  seeded: '2026-12-12'
  fields: {title: '06d6ad69', lead: '9694b25d', description: 'e8dd93f7'}
  sections: ['4540cad4', 'd3d493b0', '8bcdfc98', 'c26b7b75']
  blocks: ['587fe5be', 'e469a54c', '793b71d0', 'cdc84c48', '954af594', '32fca9b3', 'ddd00071', '35ba6c14', '71af397b', '0bc49614', '0dcfcae6']
---

Ta stran velja za vdelano programsko opremo MeshCore 1.19.0. Imena menijev se
med različicami aplikacije lahko nekoliko razlikujejo.

Zasebno sporočilo ali neposredno sporočilo gre enemu stiku. Sporočilo v kanalu
prejmejo vsi, ki imajo ta kanal.

## Pošlji ga {#send}

1. Oba morata imeti drug drugega med stiki. Glej
   [dodaj stik](/support/add-contact/).
2. V aplikaciji odpri stik in vtipkaj sporočilo.
3. Pošlji ga. Ko druga stran potrdi prejem, ga aplikacija označi.

Prebere ga lahko samo ta stik: šifrirano je od konca do konca. Repetitorji na
poti ga posredujejo naprej, ne da bi ga prebrali.

## Kako najde pot {#route}

Tvoje prvo sporočilo stiku se razširi s poplavljanjem: vsak repetitor, ki ga
sliši, ga posreduje naprej. Potrditev ti vrne pot, po kateri je sporočilo
potovalo. Tvoja naslednja sporočila gredo po tej poti in oddajajo samo
repetitorji na njej.

Ko se pot prekine, aplikacija sporočilo pošlje znova. Privzeto zadnji poskus
pošlje s poplavljanjem. Nova pot nato nadomesti staro. Pot do tega stika
lahko v aplikaciji ponastaviš tudi sam.

## Sporočilo ne prispe {#fails}

Sporočilo brez potrditve ni prišlo do druge strani ali pa se je potrditev
izgubila na poti nazaj. Vzroke, od najverjetnejšega naprej, najdeš na strani
[sporočila ne prispejo](/support/messages/#direct).

Naprej: [dosezi repetitor](/support/reach-repeater/).
