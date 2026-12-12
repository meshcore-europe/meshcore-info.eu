---
title: Kaip pasiekti retransliatorių
lead: 'Retransliatorių pasieki per mesh tinklą iš savo kompaniono: prisijungi jo slaptažodžiu ir peržiūri jo būseną. Per Bluetooth prie retransliatoriaus neprisijungsi.'
description: 'Kaip prisijungti prie MeshCore retransliatoriaus: programėlėje prisijunk per mesh tinklą kaip svečias arba administratorius, patikrink, ar jis atsako, ir atsek maršrutą iki jo. Patikrinta su programine įranga 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '58a1365d'
  seeded: '2026-12-12'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '37a97b1a', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', '9e32cba7', '0dfff463', '4d146221']
---

Šis puslapis parašytas pagal MeshCore programinę įrangą 1.19.0. Meniu pavadinimai
skirtingose programėlės versijose gali šiek tiek skirtis.

Retransliatorius neturi Bluetooth. Jį pasieki per mesh tinklą arba laidu:

- **Per mesh tinklą**, programėle savo kompanione. Tai veikia iš bet kurios
  vietos, kurią pasiekia mesh tinklas.
- **Per USB**, laidu, [nuosekliojoje konsolėje](/firmware/console/).

## Prisijungimas per mesh tinklą {#login}

1. Surask retransliatorių savo kontaktuose. Jis atsiranda, kai tave pasiekia jo
   skelbimas. Retransliatoriai jį siunčia kas 47 valandas.
2. Atidaryk jį ir prisijunk.
   - Kaip **svečias**, su svečio slaptažodžiu arba be jo, jei jis nenustatytas.
     Matai jo būseną ir kaimynus.
   - Su **tik skaitymo slaptažodžiu**, jei savininkas jį nustatė. Matai ir jo
     jutiklius. Retransliatoriai šį slaptažodį turi nuo 1.19 versijos.
   - Kaip **administratorius**, su administratoriaus slaptažodžiu. Gali ir keisti
     jo nustatymus. Žr. [Retransliatoriaus valdymas](/support/manage-repeater/).
3. Prisijungęs paprašyk jo būsenos: baterijos lygio, veikimo laiko ir kiek
   paketų jis išsiuntė bei išgirdo.

Kiekviena užklausa sukuria srautą mesh tinkle. Junkis, kai reikia, o ne pagal laikmatį.

## Patikrink, ar jis atsako {#ping}

Atsakymas į tavo prisijungimą ir yra patikrinimas: retransliatorius tave išgirdo, o
tu išgirdai jį. Jei atsakymo nėra, viena iš dviejų krypčių nepraėjo. Bandyk dar kartą
iš aukštesnės vietos arba patikrink maršrutą, kaip aprašyta žemiau.

**Atsek maršrutą.** Programėlėje gali išsiųsti sekimo užklausą maršrutu iki kontakto.
Kiekvienas retransliatorius pakeliui prideda, kaip gerai girdėjo ankstesnį.
Tada pamatai, kuris šuolis silpnas.

## Jis neatsako {#fails}

- **Neteisingas slaptažodis.** Į neteisingą slaptažodį retransliatorius visai
  neatsako, todėl atrodo, kad jis už ryšio zonos ribų.
- **Jis už ryšio zonos ribų.** Kaip rasti pasiekiamą retransliatorių, žr.
  [Nėra mazgų ar kontaktų](/support/no-nodes/#reach).
- **Maršrutas iki jo nutrūko.** Programėlėje iš naujo nustatyk maršrutą iki
  retransliatoriaus. Tada kitas prisijungimas vyks flood būdu.

Toliau: [Retransliatoriaus valdymas](/support/manage-repeater/).
