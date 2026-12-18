---
title: Wann de Stroum fir Deeg ewech ass
lead: MeshCore brauch keen Internet a kee Stroum vum Netz, mee nëmmen wann s du et opsetz, ier de Stroum ausfält. Wat s du elo virbereede solls, a wéi s du de Mesh benotz, während de Stroum fort ass.
description: 'Preparéier MeshCore fir e laange Stroumausfall: lued an test däin Companion, kenn de Kanal vun denger lokaler Grupp, loss däi Repeater op Batterie oder Sonn lafen, a schéck manner, soulaang de Stroum fort ass.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4600a45'
  seeded: '2026-12-18'
  fields: {title: 'd0928dc1', lead: 'c2cd8f40', description: '69fbf406'}
  sections: ['1aeff80d', 'c0199dfb', '420b03c9', 'b1c1ebc7', 'ef224612']
  blocks: ['adb0f29e', 'bed6b0c8', 'c9437770', 'c958a61a', 'f25705d0', '390e3cb9', 'c181d419', 'bd673703', '1e1539fa', 'c0c80516', 'df5bb7e6', '5f9ed6c5']
---

En Companion an e Repeater op enger Batterie ginn d'Messagen weider, wann de
Stroum an den Internet ausgefall sinn. Dat funktionéiert nëmmen, wann s du alles
virdrun ageriicht hues. Wärend engem Stroumausfall kanns du keng App eroflueden,
kee Kanal nosichen a kee Board kafen. Dës Säit baséiert op der MeshCore-Firmware 1.19.0.

{{< callout type="warning" >}}
MeshCore ass keen Noutdéngscht. Wann s du a Gefor bass, rouf 112 un. Keen weess,
ob d'Mesh bei dir an der Géigend an enger Kris e Message weiderdréit: dat hänkt vun de
Repeateren ronderëm dech of, vun hire Batterien an vum Traffic.
{{< /callout >}}

## Ier de Stroum ausfält {#before}

- **Riicht däi Companion elo an.** E Companion ass den Node, vun deem aus s du
  schreifs. Du koppels en mat dengem Handy. D'MeshCore-App schwätzt
  iwwer Bluetooth mat him, ouni Internet. Flash en, koppel en a setz haut de
  [Preset](/guides/settings/) fir deng Géigend.
- **Späicher deng Kontakter a Kanäl.** Setz d'Leit, déi s du erreeche wëlls,
  als Kontakter derbäi, a tritt denge lokale Kanäl bäi. Wärend dem Stroumausfall
  gëtt et keng Websäit, wou s du se nosiche kanns.
- **Maach mat dengem Haushalt e Kanal aus.** Wiel ee Kanal an eng Zäit, fir en ze
  kontrolléieren, zum Beispill all voll Stonn. Schreif et op e Pabeier.
- **Kenn deng lokal Grupp.** Deng [lokal Grupp](/community/) weess, wéi eng
  Repeatere Batterien hunn. Vläicht bedreift se e Kanal dofir. Fro elo no.
- **Lued op an hal alles gelueden.** Hal eng Powerbank fir däin Handy an däi
  Companion prett, a lued allebéid all Mount op. Kontrolléier, wéi laang däi
  Companion mat enger Ladung leeft.
- **Test et.** Schéck eemol de Mount eng Message un een, deen e puer Stroosse
  wäit ewech wunnt. Da weess du, datt et funktionéiert, ier s du et brauchs.

## Däin Repeater {#repeater}

E Repeater gëtt Messagen fir jiddereen weider. Um Stroumnetz hält en op,
wann de Stroum ausfält. Fir datt e weiderleeft:

- **Gëff him eng Batterie.** Plang op d'mannst 5 bis 7 Deeg ouni Sonn an. De
  [Repeater-Guide](/repeater-guide/#power) weist, wéi s du de Verbrauch moss
  an d'Batterie an de Panneau dimensionéiers.
- **Schalt de Stroumspuermodus an.** Mat `powersaving on` schléift de Repeater
  tëscht de Paketen.
- **Suerg dofir, datt d'Auer e Stroumausfall iwwersteet.** E Repeater ouni Auermodul
  verléiert bei all Stroumausfall d'Zäit. Mat `clock sync` vun dengem Handy aus
  stells du se nees.

## Wärend de Stroum fort ass {#during}

- **Schéck manner.** All Repeater, deen deng Message héiert, schéckt se nach eng
  Kéier, an all deele se sech d'Sendezäit. Hal Messagen kuerz. Widderhuel keng
  Message, op déi nach keen geäntwert huet.
- **Bleif an denger Regioun.** Schéck an déi klengst
  [Regioun](/guides/settings/#traffic), déi d'Leit erreecht, deenen s de schreifs.
- **Spuer deng Batterien.** Dréi d'Hellegkeet vum Ecran vun dengem Handy erof.
  Kuck zu den ofgemaachten Zäiten an d'Mesh an net de ganzen Dag.
- **Rechen mat Lücken.** D'[Ofdeckungskaarten](/map/) an d'Analyser brauchen
  den Internet, also falen se aus. E Repeater mat enger eidler Batterie fält aus
  der Mesh eraus. Messagen huelen dann vläicht en anere Wee oder kommen net un.

## Wat du soss nach brauchs {#else}

MeshCore dréit kuerz Textmessagen weider. Et ersetzt keen Radio fir
d'Noriichten a keng Telefonslinn bei d'Noutdéngschter. Deng Regierung seet,
wat s du soss nach doheem sollt hunn, zum Beispill
[Denk vooruit](https://www.denkvooruit.nl) an Holland an de
[BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html)
an Däitschland.

D'[Richtlinne fir d'Virbereedung vun der Bevëlkerung](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness)
vun der Europäescher Kommissioun vum November 2026 proposéieren, datt e Plang fir den Haushalt festhält, wéi s du Famill a Frënn erreechs, wann d'Handysnetzer ausgefall sinn. D'Mesh
kann ee Wee sinn, soubal s du se vun doheem aus getest hues. D'Richtlinne nenne
keen Mesh-Radio.
