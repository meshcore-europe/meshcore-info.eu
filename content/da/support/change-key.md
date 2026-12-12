---
title: Skift din nøgle
lead: Din offentlige nøgle er din nodes identitet. Giv en repeater en nøgle med et ledigt præfiks, eller flyt din companions nøgle over på et nyt board.
description: 'Skift den offentlige nøgle på en MeshCore-node: sæt en ny nøgle på en repeater via USB, eller importér en nøgle i din companion fra appen. Læs også, hvad der ændrer sig for dine kontakter. Kontrolleret mod firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-12'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

Denne side følger MeshCore firmware 1.19.0. Menunavnene kan variere lidt
fra appversion til appversion.

Hver node har en privat nøgle og en offentlig nøgle. De dannes tilfældigt,
første gang du flasher den. Den offentlige nøgle er nodens identitet: dine
kontakter kender noden på den nøgle. En sti angiver en repeater ved nøglens
første bytes, *præfikset*.

**For alle andre er en ny nøgle en ny node.** Kontakter, der kendte den gamle
nøgle, kan ikke længere nå dig. Send derefter en flood-advert, så de kan
tilføje dig igen.

## Lav en nøgle {#make}

Med [Generér en nøgle](/guides/keygen/) laver du en nøgle i din browser med et
præfiks, du selv vælger. Vælg et præfiks, som ingen repeater i nærheden bruger.

## På en repeater eller room server {#repeater}

Via USB i den [serielle konsol](/firmware/console/):

1. `get prv.key` viser den nuværende private nøgle. Gem den et sikkert sted.
2. `set prv.key <key>` sætter den nye nøgle.
3. `reboot` får ændringen til at træde i kraft.

## På din companion {#companion}

Eksportér din companions private nøgle i appen, før du ændrer noget. Importér
derefter den nye nøgle under appens indstillinger.

Med de samme trin flytter du din identitet til et nyt board: Eksportér
nøglen fra den gamle companion, og importér den på den nye. Så når dine
kontakter dig som før.

## Pas godt på din nøgle {#safe}

Alle med din private nøgle kan sende i dit navn. Del den ikke, og vis den
aldrig på et skærmbillede.
