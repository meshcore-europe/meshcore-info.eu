---
title: Vytvor súkromný kanál
lead: Súkromný kanál je skupinový chat pre ľudí, ktorých si vyberieš. Vytvoríš ho v aplikácii, pošleš im jeho kľúč a čítať ho budú môcť len oni.
description: 'Vytvor súkromný kanál v MeshCore: založ ho v aplikácii, zdieľaj kľúč ako QR kód, pridaj kanál, ktorý ti niekto poslal, a zisti, čo z neho vidia ostatní. Overené na firmvéri 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '80089642'
  seeded: '2026-12-18'
  fields: {title: '27d3172f', lead: '593be167', description: '7ef445ed'}
  sections: ['f9c5a859', 'a9ae9c5d', '193dbeb7', '9216f733', 'd3100a03']
  blocks: ['587fe5be', '7ddf7c87', 'ccc2006b', '9f0f565b', '03a12842', 'abb2ee55', '1ee8d724', '828ca75b', '531d0f68', '0c0e598e', '092d9e7e', 'cc9a15dc', '1b5d9d77', 'ba483815', '4620754d', 'e1173402', '00e62ccd', '3a8ed65e', '608facbe', '0dcfcae6']
---

Táto stránka vychádza z firmvéru MeshCore 1.19.0. Názvy v menu sa môžu
v rôznych verziách aplikácie mierne líšiť.

Kanál tvorí názov a kľúč. Kanál Public a kanály s mriežkou, napríklad
`#utrecht`, majú kľúč, ktorý môže poznať ktokoľvek. Súkromný kanál dostane
náhodný kľúč. Čítať v ňom môžu len ľudia, ktorým kľúč dáš.

## Vytvor kanál {#make}

1. V aplikácii otvor kanály a ťukni na tlačidlo na pridanie kanála.
2. Vyber, že chceš vytvoriť súkromný kanál, a daj mu názov.
3. Aplikácia mu vygeneruje náhodný kľúč. Písať doň môžeš hneď.

Názov je len označenie na tvojom vlastnom uzle. O tom, kto kanál číta,
rozhoduje kľúč. Dva súkromné kanály s rovnakým názvom sú teda stále dva kanály.

## Zdieľaj kľúč {#share}

Otvor kanál a zdieľaj ho. Aplikácia zobrazí QR kód s názvom a kľúčom.

- **Ukáž QR kód** ľuďom, ktorých chceš mať v kanáli, napríklad na
  [stretnutí](/meetings/).
- **Kľúč posielaj** len cez chat, ktorému dôveruješ, alebo ako súkromnú správu
  cez mesh. Nikdy ho nezverejňuj v kanáli, skupinovom chate ani na fóre.

Každý, kto má kľúč, môže kanál čítať aj doň písať. Kľúč môže aj poslať ďalej.
Späť ho už nevezmeš. Ak chceš niekoho vylúčiť, vytvor nový kanál a jeho kľúč
pošli len ostatným.

## Pridaj kanál, ktorý ti niekto poslal {#add}

1. V aplikácii otvor kanály a ťukni na tlačidlo na pridanie kanála.
2. Naskenuj QR kód, alebo vyber pripojenie k súkromnému kanálu a zadaj názov
   a kľúč.
3. Odteraz sa ti budú zobrazovať správy z kanála. Staršie správy nedostaneš.

Uzol má pevný počet miest na kanály, na väčšine dosiek od 8 do 40. Keď sú
plné, odstráň kanál, ktorý už nepoužívaš.

## Kto ho môže čítať {#who}

Správu môžu prečítať len uzly s kľúčom. Repeatery ju posielajú ďalej bez toho,
aby ju čítali, rovnako ako [súkromnú správu](/support/private-message/).

Čo ostatní predsa len vidia a čo [observery](/network/) hlásia na mapy:

- že do kanála odišla správa, kedy a cez ktoré repeatery;
- 1-bajtovú nápovedu ku kľúču, zďaleka prikrátku na to, aby sa z nej dal zistiť kľúč.

Nevidia názov kanála, text ani to, kto správu napísal.

V samotnom kanáli meno nie je dôkaz. Ktokoľvek s kľúčom môže písať pod
akýmkoľvek menom. Ak niečo smie povedať len jeden človek, použi
[súkromnú správu](/support/private-message/).

Správa v kanáli sa vždy šíri ako flood, takže zaberá vysielací čas v celej
oblasti. Píš krátke správy.

Ďalej: [spoj sa s repeaterom](/support/reach-repeater/).
