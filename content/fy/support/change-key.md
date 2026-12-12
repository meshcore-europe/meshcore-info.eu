---
title: Feroarje dyn kaai
lead: Dyn publike kaai is de identiteit fan dyn node. Jou in repeater in kaai mei in frije prefix, of set de kaai fan dyn companion oer nei in nij board.
description: 'De publike kaai fan in MeshCore-node feroarje: set oer USB in nije kaai op in repeater, of ymportearje fanút de app in kaai yn dyn companion, en wat der foar dyn kontakten feroaret. Kontrolearre mei firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-12'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

Dizze side giet út fan MeshCore-firmware 1.19.0. De nammen fan menu's kinne
tusken appferzjes wat ferskille.

Elke node hat in privee kaai en in publike kaai. Dy wurde willekeurich makke
as do him foar it earst flashest. De publike kaai is syn identiteit: kontakten
kenne him oan dy kaai. In paad jout in repeater oan mei de earste bytes fan
dy kaai, de *prefix*.

**Mei in nije kaai bist foar alle oaren in nije node.** Kontakten dy't de
âlde kaai koenen, berikke dy net mear. Stjoer dêrnei in flood advert, sadat
sy dy opnij taheakje kinne.

## In kaai meitsje {#make}

Mei [Generate a key](/guides/keygen/) makkest do yn dyn browser in kaai, mei
in prefix dy'tst sels kiest. Kies ien dy't gjin repeater by dy yn de buert
brûkt.

## Op in repeater of room server {#repeater}

Oer USB, yn de [seriële konsole](/firmware/console/):

1. Mei `get prv.key` sjochst de hjoeddeiske privee kaai. Bewarje him op in feilich plak.
2. Mei `set prv.key <key>` stelst de nije yn.
3. Mei `reboot` giet de nije kaai yn wurking.

## Op dyn companion {#companion}

Eksportearje yn de app de privee kaai fan dyn companion, foar'tst wat
feroarest. Ymportearje dêrnei de nije kaai yn de ynstellings fan de app.

Mei deselde stappen setst do dyn identiteit oer nei in nij board: eksportearje
de kaai fan de âlde companion en ymportearje him op de nije. Dyn kontakten
berikke dy dan krekt as earder.

## Hâld dyn kaai feilich {#safe}

Elkenien mei dyn privee kaai kin út dyn namme stjoere. Diel him net, en set
him net yn in skermôfbylding.
