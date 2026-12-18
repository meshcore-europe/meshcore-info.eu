---
title: Keď je elektrina preč na niekoľko dní
lead: MeshCore nepotrebuje internet ani elektrickú sieť. Platí to však iba vtedy, ak si ho nastavíš ešte pred výpadkom. Čo si zariadiť teraz a ako používať mesh, kým elektrina nejde.
description: 'Priprav si MeshCore na dlhý výpadok prúdu: nabi a otestuj svoj companion, poznaj kanál svojej miestnej skupiny, nechaj repeater bežať na batériu alebo zo slnka a počas výpadku posielaj menej.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4600a45'
  seeded: '2026-12-18'
  fields: {title: 'd0928dc1', lead: 'c2cd8f40', description: '69fbf406'}
  sections: ['1aeff80d', 'c0199dfb', '420b03c9', 'b1c1ebc7', 'ef224612']
  blocks: ['adb0f29e', 'bed6b0c8', 'c9437770', 'c958a61a', 'f25705d0', '390e3cb9', 'c181d419', 'bd673703', '1e1539fa', 'c0c80516', 'df5bb7e6', '5f9ed6c5']
---

Companion a repeater na batériu odovzdávajú správy ďalej, aj keď nejde
elektrina ani internet. Funguje to však iba vtedy, ak si všetko nastavíš
vopred. Počas výpadku si nestiahneš aplikáciu, nenájdeš kanál ani nekúpiš
dosku. Táto stránka vychádza z firmvéru MeshCore 1.19.0.

{{< callout type="warning" >}}
MeshCore nie je záchranná služba. V nebezpečenstve volaj 112. Nikto nevie,
či mesh vo tvojom okolí v kríze správu prenesie. Závisí to od repeaterov
okolo teba, ich batérií a prevádzky.
{{< /callout >}}

## Skôr než vypadne elektrina {#before}

- **Nastav si companion hneď teraz.** Companion je uzol, z ktorého píšeš
  správy, spárovaný s tvojím telefónom. Aplikácia MeshCore s ním komunikuje
  cez Bluetooth, bez internetu. Nahraj doň firmvér, spáruj ho a ešte dnes
  nastav [predvoľbu](/guides/settings/) pre svoju oblasť.
- **Ulož si kontakty a kanály.** Pridaj si ako kontakty ľudí, ktorých chceš
  zastihnúť, a pripoj sa k miestnym kanálom. Počas výpadku nebude žiadna
  webová stránka, kde by si ich našiel.
- **Dohodni sa s domácnosťou na kanáli.** Vyber si jeden kanál a čas,
  kedy ho budete kontrolovať, napríklad každú celú hodinu. Zapíš si to na papier.
- **Poznaj svoju miestnu skupinu.** Tvoja [miestna skupina](/community/) vie,
  ktoré repeatery majú batérie, a možno na to prevádzkuje kanál. Opýtaj sa
  teraz.
- **Nabíjaj a udržuj všetko nabité.** Maj powerbanku pre telefón aj companion
  a oboje nabi každý mesiac. Over si, ako dlho tvoj companion vydrží na
  jedno nabitie.
- **Otestuj to.** Raz za mesiac pošli správu niekomu o pár ulíc ďalej.
  Tak budeš vedieť, že to funguje, skôr než to budeš potrebovať.

## Tvoj repeater {#repeater}

Repeater odovzdáva správy ďalej pre všetkých. Ak beží zo siete, pri výpadku
elektriny prestane fungovať. Aby bežal ďalej:

- **Daj mu batériu.** Počítaj aspoň s 5 až 7 dňami bez slnka. V
  [návode na repeater](/repeater-guide/#power) nájdeš, ako zmerať odber
  a dimenzovať batériu aj panel.
- **Zapni úsporu energie.** Príkazom `powersaving on` necháš repeater spať
  medzi paketmi.
- **Zariaď, aby hodiny prežili výpadok.** Repeater bez modulu hodín pri
  každom výpadku stratí čas. Príkazom `clock sync` ho z telefónu znova
  nastavíš.

## Počas výpadku elektriny {#during}

- **Posielaj menej.** Každý repeater, ktorý tvoju správu zachytí, ju odošle
  znova a všetky sa delia o čas vysielania. Píš krátke správy a neopakuj
  správu, na ktorú ešte nikto neodpovedal.
- **Zostaň vo svojom regióne.** Posielaj do najmenšieho
  [regiónu](/guides/settings/#traffic), v ktorom zastihneš ľudí, ktorým píšeš.
- **Šetri batérie.** Stlm jas obrazovky telefónu a mesh kontroluj
  v dohodnutých časoch, nie celý deň.
- **Počítaj s výpadkami.** [Mapy pokrytia](/map/) a analyzátory potrebujú
  internet, takže prestanú fungovať. Repeater, ktorému sa vybije batéria,
  vypadne z meshu. Správy potom môžu ísť inou cestou alebo nedorazia.

## Čo ešte potrebuješ {#else}

MeshCore prenáša krátke textové správy. Nenahradí rádio na počúvanie správ
ani telefonickú linku na záchranné služby. Čo ďalšie mať doma, ti povie tvoja
vláda, napríklad [Denk vooruit](https://www.denkvooruit.nl) v Holandsku
a [BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html)
v Nemecku.

[Usmernenia k pripravenosti obyvateľstva](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness)
od Európskej komisie z novembra 2026 odporúčajú, aby plán domácnosti
určoval, ako zastihneš rodinu a priateľov, keď nefungujú mobilné siete.
Mesh môže byť jednou z ciest, ak si ho predtým vyskúšaš z domu. Usmernenia
nespomínajú žiadne mesh rádio.
