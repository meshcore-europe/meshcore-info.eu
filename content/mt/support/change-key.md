---
title: Ibdel iċ-ċavetta tiegħek
lead: Iċ-ċavetta pubblika tiegħek hija l-identità tan-node tiegħek. Agħti lil repeater ċavetta bi prefiss liberu, jew ittrasferixxi ċ-ċavetta tal-companion tiegħek għal board ġdid.
description: 'Ibdel iċ-ċavetta pubblika ta'' node MeshCore: issettja ċavetta ġdida fuq repeater permezz ta'' USB, jew importa ċavetta fil-companion tiegħek mill-app, u x''jinbidel għall-kuntatti tiegħek. Ivverifikat mal-firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-13'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

Din il-paġna ssegwi l-firmware MeshCore 1.19.0. L-ismijiet tal-menus
jistgħu jvarjaw ftit minn verżjoni għal oħra tal-app.

Kull node għandu ċavetta privata u ċavetta pubblika. Dawn jinħolqu b'mod każwali
meta tagħmillu flash għall-ewwel darba. Iċ-ċavetta pubblika hija l-identità
tiegħu: il-kuntatti jagħrfuh minn dik iċ-ċavetta. Path isemmi repeater bl-ewwel
bytes taċ-ċavetta tiegħu, il-*prefiss*.

**Ċavetta ġdida tfisser node ġdid għal kulħadd.** Il-kuntatti li kienu jafu
ċ-ċavetta l-qadima ma jibqgħux jilħquk. Wara, ibgħat advert bi flood biex
ikunu jistgħu jerġgħu jżiduk.

## Oħloq ċavetta {#make}

B'[Iġġenera ċavetta](/guides/keygen/) toħloq ċavetta fil-browser tiegħek, bi prefiss
li tagħżel int. Agħżel wieħed li l-ebda repeater qribek ma juża.

## Fuq repeater jew room server {#repeater}

Permezz ta' USB, fil-[console serjali](/firmware/console/):

1. B'`get prv.key` tara ċ-ċavetta privata attwali. Żommha f'post sigur.
2. B'`set prv.key <key>` tissettja ċ-ċavetta l-ġdida.
3. B'`reboot` il-bidla tidħol fis-seħħ.

## Fuq il-companion tiegħek {#companion}

Fl-app, esporta ċ-ċavetta privata tal-companion tiegħek qabel ma tibdel xejn.
Imbagħad importa ċ-ċavetta l-ġdida fis-settings tal-app.

Bl-istess passi tgħaddi l-identità tiegħek għal board ġdid: esporta ċ-ċavetta
mill-companion il-qadim u importaha fil-ġdid. Imbagħad il-kuntatti tiegħek jilħquk
bħal qabel.

## Żomm iċ-ċavetta tiegħek sigura {#safe}

Kull min għandu ċ-ċavetta privata tiegħek jista' jibgħat messaġġi f'ismek. Taqsamhiex
ma' ħadd, u tpoġġihiex f'screenshot.
