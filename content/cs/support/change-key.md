---
title: Změna klíče
lead: Veřejný klíč je identita tvého uzlu. Repeateru můžeš dát klíč s volným prefixem, nebo přenést klíč svého companionu na novou desku.
description: 'Změna veřejného klíče uzlu MeshCore: nastav nový klíč na repeateru přes USB, nebo importuj klíč do companionu v aplikaci. A co se změní pro tvé kontakty. Ověřeno s firmwarem 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-12'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

Tato stránka vychází z firmwaru MeshCore 1.19.0. Názvy položek v menu se
mohou mezi verzemi aplikace mírně lišit.

Každý uzel má soukromý klíč a veřejný klíč. Oba vzniknou náhodně, když do
uzlu poprvé nahraješ firmware. Veřejný klíč je jeho identita: kontakty ho podle
tohoto klíče poznají. Cesta označuje repeater podle prvních bajtů klíče, tzv.
*prefixu*.

**Pro všechny ostatní je nový klíč nový uzel.** Kontakty, které znaly starý
klíč, se k tobě už nedostanou. Potom pošli flood advert, aby si tě mohly znovu
přidat.

## Vytvoření klíče {#make}

Nástrojem [Vygenerovat klíč](/guides/keygen/) vytvoříš klíč přímo v
prohlížeči, s prefixem podle své volby. Vyber prefix, který nepoužívá žádný
repeater ve tvém okolí.

## Na repeateru nebo room serveru {#repeater}

Přes USB, v [sériové konzoli](/firmware/console/):

1. Příkazem `get prv.key` zobrazíš aktuální soukromý klíč. Ulož si ho na bezpečné místo.
2. Příkazem `set prv.key <key>` nastavíš nový klíč.
3. Příkazem `reboot` změnu uplatníš.

## Na companionu {#companion}

Než cokoli změníš, exportuj v aplikaci soukromý klíč svého companionu.
Potom nový klíč importuj v nastavení aplikace.

Stejným postupem přeneseš svou identitu na novou desku: klíč exportuješ ze
starého companionu a importuješ ho do nového. Kontakty se k tobě pak dostanou
jako dřív.

## Chraň svůj klíč {#safe}

Kdo má tvůj soukromý klíč, může posílat zprávy tvým jménem. Nikomu ho
nedávej a nezachycuj ho na snímku obrazovky.
