---
title: Däi Schlëssel änneren
lead: Däin ëffentleche Schlëssel ass d'Identitéit vun dengem Node. Gëff engem Repeater e Schlëssel mat engem fräie Präfix, oder réck de Schlëssel vun dengem Companion op en neit Board.
description: 'Den ëffentleche Schlëssel vun engem MeshCore-Node änneren: e neie Schlëssel op engem Repeater iwwer USB setzen, oder e Schlëssel aus der App an däi Companion importéieren, a wat sech fir deng Kontakter ännert. Mat der Firmware 1.19.0 iwwerpréift.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-13'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

Dës Säit baséiert op der MeshCore-Firmware 1.19.0. D'Menünimm kënnen
tëscht App-Versiounen e bëssen ënnerschiddlech sinn.

All Node huet e private Schlëssel an en ëffentleche Schlëssel. Déi zwee entstinn
zoufälleg, wann s du en déi éischte Kéier flashs. Den ëffentleche Schlëssel ass
seng Identitéit: Kontakter kennen en un deem Schlëssel. E Wee bezeechent e Repeater
mat sengen éischte Bytes, dem *Präfix*.

**E neie Schlëssel ass fir all déi aner en neien Node.** Kontakter, déi den
ale Schlëssel kannten, erreechen dech net méi. Schéck duerno e Flood-Advert,
da kënne si dech nees derbäisetzen.

## E Schlëssel maachen {#make}

Mat [Schlëssel generéieren](/guides/keygen/) méchs du e Schlëssel an dengem
Browser, mat engem Präfix no denger Wiel. Huel een, dee kee Repeater an
denger Géigend benotzt.

## Op engem Repeater oder Room Server {#repeater}

Iwwer USB, an der [serieller Konsol](/firmware/console/):

1. `get prv.key` weist den aktuelle private Schlëssel. Späicher en op enger sécherer Plaz.
2. `set prv.key <key>` setzt den neien.
3. Mat `reboot` gëtt en aktiv.

## Op dengem Companion {#companion}

Exportéier an der App de private Schlëssel vun dengem Companion, ier s du eppes
änners. Importéier duerno den neie Schlëssel an den Astellunge vun der App.

Mat deene selwechte Schrëtt réckels du deng Identitéit op en neit Board: exportéier
de Schlëssel um ale Companion an importéier en um neien. Deng Kontakter
erreechen dech dann wéi virdrun.

## Däi Schlëssel sécher halen {#safe}

Wien däi private Schlëssel huet, ka Messagen an dengem Numm schécken. Deel en
net, a weis en op kengem Screenshot.
