---
title: Muuda oma võtit
lead: Sinu avalik võti on sinu sõlme identiteet. Anna repiiterile vaba prefiksiga võti või vii oma companioni võti uuele plaadile.
description: 'MeshCore sõlme avaliku võtme muutmine: määra repiiterile USB kaudu uus võti või impordi võti rakendusest oma companioni, ja mis sinu kontaktide jaoks muutub. Kontrollitud püsivara 1.19.0 põhjal.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-12'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

See leht põhineb MeshCore püsivaral 1.19.0. Menüüde nimed võivad
rakenduse versiooniti veidi erineda.

Igal sõlmel on privaatvõti ja avalik võti. Need luuakse juhuslikult, kui
sa sõlmele esimest korda püsivara peale laadid. Avalik võti on sõlme identiteet: kontaktid
tunnevad sõlme selle võtme järgi. Teekond märgib repiiteri ära võtme esimeste
baitide ehk *prefiksi* järgi.

**Uue võtmega oled sa kõigi teiste jaoks uus sõlm.** Kontaktid, kes teadsid
vana võtit, ei jõua enam sinuni. Saada pärast muutmist üleujutusega kuulutus,
et nad saaksid sind uuesti lisada.

## Loo võti {#make}

[Võtme genereerimise](/guides/keygen/) tööriistaga lood võtme oma brauseris,
ise valitud prefiksiga. Vali prefiks, mida ükski sinu lähedal olev repiiter ei
kasuta.

## Repiiteril või room serveril {#repeater}

Tee seda USB kaudu [jadakonsoolis](/firmware/console/):

1. `get prv.key` näitab praegust privaatvõtit. Hoia see turvalises kohas.
2. `set prv.key <key>` määrab uue võtme.
3. `reboot` jõustab uue võtme.

## Oma companionil {#companion}

Ekspordi rakenduses oma companioni privaatvõti, enne kui midagi muudad.
Seejärel impordi uus võti rakenduse seadetes.

Samade sammudega viid oma identiteedi uuele plaadile: ekspordi võti vanast
companionist ja impordi see uude. Siis jõuavad kontaktid sinuni nagu
varem.

## Hoia oma võti turvaliselt {#safe}

Igaüks, kellel on sinu privaatvõti, saab saata sõnumeid sinu nimel. Ära jaga
seda kellegagi ja ära näita seda ekraanipildil.
