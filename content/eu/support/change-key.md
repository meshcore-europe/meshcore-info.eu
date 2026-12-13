---
title: Aldatu zure gakoa
lead: Zure gako publikoa zure nodoaren identitatea da. Eman errepikagailu bati aurrizki libreko gako bat, edo eraman zure companion-aren gakoa plaka berri batera.
description: 'Aldatu MeshCore nodo baten gako publikoa: ezarri gako berri bat errepikagailu batean USB bidez, edo inportatu gako bat zure companion-ean aplikaziotik, eta ikusi zer aldatzen den zure kontaktuentzat. 1.19.0 firmwarearekin egiaztatua.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-13'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

Orri hau MeshCore firmwarearen 1.19.0 bertsioan oinarritzen da. Menuen izenak
apur bat alda daitezke aplikazioaren bertsio batetik bestera.

Nodo orok gako pribatu bat eta gako publiko bat ditu. Ausaz sortzen dira,
lehen aldiz flasheatzen duzunean. Gako publikoa nodoaren identitatea da:
kontaktuek gako horren bidez ezagutzen dute. Bide batek errepikagailu bat
bere lehen byteen bidez izendatzen du, hau da, *aurrizkiaren* bidez.

**Gako berri batekin, nodo berri bat zara beste guztientzat.** Gako zaharra
ezagutzen zuten kontaktuek ezin zaituzte gehiago aurkitu. Ondoren, bidali
flood iragarki bat, berriro gehi zaitzaten.

## Sortu gako bat {#make}

[Sortu gako bat](/guides/keygen/) tresnarekin, zure nabigatzailean sortzen
duzu gakoa, zuk aukeratutako aurrizkiarekin. Aukeratu zure inguruko ezein
errepikagailuk erabiltzen ez duen aurrizki bat.

## Errepikagailu edo room server batean {#repeater}

USB bidez, [serie-kontsolan](/firmware/console/):

1. `get prv.key` komandoak uneko gako pribatua erakusten du. Gorde leku seguru batean.
2. `set prv.key <key>` komandoak gako berria ezartzen du.
3. `reboot` komandoak aldaketa indarrean jartzen du.

## Zure companion-ean {#companion}

Aplikazioan, esportatu zure companion-aren gako pribatua ezer aldatu aurretik.
Ondoren, inportatu gako berria aplikazioaren ezarpenetan.

Urrats berberekin zure identitatea plaka berri batera eramaten duzu: esportatu
gakoa companion zaharretik eta inportatu berrian. Horrela, kontaktuek lehen
bezala aurkitzen zaituzte.

## Zaindu zure gakoa {#safe}

Zure gako pribatua duen edonork zure izenean bidal dezake. Ez partekatu, eta
ez jarri pantaila-argazki batean.
