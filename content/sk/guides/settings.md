---
title: Odporúčané nastavenia
layout: settings
lead: Rádiová predvoľba tvojej oblasti a nastavenia, ktoré zmenili tvoji susedia. Vyber si krajinu, nastav predvoľbu a skopíruj príkazy.
description: Rádiová predvoľba MeshCore pre jednotlivé oblasti v Európe, ich regióny a nastavenia repeatera a companionu, ktoré zmenili miestne skupiny, aj s príkazmi.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Každá oblasť nižšie používa vlastnú rádiovú predvoľbu alebo mení niekoľko predvolených nastavení MeshCore. Všetko, čo tu nie je uvedené, zostáva na predvolenej hodnote. Meníš teda len to, čo zmenila tvoja oblasť. Repeater preposiela správy pre všetkých. Companion je uzol, z ktorého posielaš správy: je spárovaný s tvojím telefónom alebo notebookom cez Bluetooth či USB, alebo má vlastnú obrazovku.

V [návode na repeater](/repeater-guide/#config) zistíš, ako sa dostať do príkazového riadka svojho repeatera. V [sériovej konzole](/firmware/console/) na tomto webe zadávaš príkazy sám. Pod každou oblasťou môžeš jej nastavenia poslať aj cez USB. Pozri si aj [zákonné limity](/repeater-guide/#legal) na 868 MHz.

**Máš iba companion?** Potom z tejto stránky potrebuješ 2 veci: predvoľbu svojho okolia a jeho región, ak ho používa. Zvyšok je pre ľudí, ktorí prevádzkujú repeater.

## Obmedzuj prevádzku {#traffic}

Tieto nastavenia platia pre každú oblasť. Každý repeater prepošle každú flood správu, ktorú zachytí. Jedna tvoja správa stojí jedno vysielanie. K tomu pribudne jedno za každý repeater, ktorý ju zachytí. Pri striede 10 % (duty cycle) smie repeater vysielať 360 sekúnd za hodinu. Krátka správa v kanáli trvá pri predvoľbe EU/UK (Narrow) asi 0,5 sekundy. Pri predvoľbe so SF7, napríklad Netherlands, trvá 0,23 sekundy. Repeater ich potom za hodinu prepošle asi 650 alebo 1 500. O tento počet sa delia všetci okolo neho. Správa, ktorá zájde ďalej, než musí, z neho časť minie.

**Posielaj správy do najmenšieho regiónu, v ktorom zastihneš ľudí, ktorým píšeš.**
Regióny sú vnorené do seba: krajina, provincia, miestna skupina, každý s vlastným kódom, napríklad `nl`, `nl-ov` a `nl-ov-zwo`. Správa pre `nl-ov-zwo` ostane medzi repeatermi tejto skupiny. Repeater preposiela len regióny, ktoré má sám nastavené: ak má `nl`, ešte to neznamená, že bude preposielať aj `nl-ov`. Zaraď každý repeater do všetkých regiónov, ktoré obsluhuje, a len do nich. Tvoja [miestna skupina](/community/) vie, ktoré to sú.

**Pri hranici sa so susedmi dohodni na regiónoch.** Repeater blízko inej krajiny môže mať nastavený aj región tej krajiny, napríklad `fr` na nemeckej strane Rýna. Potom prenáša správy pre tento región cez hranicu. Najprv sa na tom dohodni so skupinou na druhej strane.

**Obmedz, čo tvoj repeater preposiela.** Tieto nastavenia udržia blízko domova prevádzku, ktorá nemusí putovať ďaleko:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: adverty, ktoré ohlasujú uzol v sieti, urobia najviac 3 skoky.
- `flood.max.unscoped 1`: správa bez regiónu prejde cez najviac jeden repeater.

**Pozri sa, čo stoja adverty.** V mesh sieti v Montreale bol advertom viac než 1 zo 6 paketov: 188 927 z 1 051 112 za 30 dní, podľa sčítania z 20. septembra 2026. Jej prevádzkovatelia teraz odporúčajú [menej advertov a nižší limit hopov](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/). Tieto hodnoty platia pre Montreal. Ak tvoja oblasť tieto nastavenia zmenila, jej vlastné hodnoty nájdeš v zozname nižšie.

## Rýchlejšia predvoľba, alebo menej prevádzky? {#faster}

Vo vyťaženej mesh sieti sa pakety zrážajú a správy sa strácajú. Niektoré skupiny potom prejdú na rýchlejšiu predvoľbu. Nižší spreading factor (SF) vyšle každý paket za kratší čas, ale nedosiahne až tak ďaleko.

Holandská komunita to merala 6. až 8. marca 2026 na 138 pároch uzlov
od 24 prevádzkovateľov. Ich
[správa z testu SF](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) prináša tieto zistenia:

- Na rovnakých pároch dosiahlo druhý koniec 33,5 % trasovaní na SF8, 59,6 % na
  SF7 a 51,5 % na SF6.
- Podľa odhadu správy počuje SF7 o 3 dB menej než SF8.
- Hlavnou príčinou neúspešných trasovaní bolo preťaženie. Spreading factor bol
  na druhom mieste.

V tejto mesh sieti kratšie pakety vyrovnali tie 3 dB. Holandsko dnes používa SF7 a [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) opisuje jeho nastavenia krok za krokom.

Portugalsko si v októbri 2025 zvolilo SF7 pre 868 MHz. Jeho
[štúdia](https://www.meshcore.pt/en/docs/articles/estudo868) vypočítava, koľko
času zaberie každý paket. Jej
[pokračovanie](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
ukazuje, prečo úzky kanál na 869.618 MHz nezasahuje do LoRaWAN, siete,
ktorú používa veľa senzorov.

Skupiny v Hamburgu a Kieli testovali SF7 14. novembra 2026 a MeshCore
Analyzer test meral. Observery, ktoré prešli na SF7, strávili príjmom menej času.
Podiel spojení, ktoré vydržali, zostal v rozpätí bežných dní.
[Výsledky](https://meshcore-analyzer.eu/#sf7-hamburg-results) sú v nemčine.
Prevádzkovatelia repeaterov HanseMesh potom hlasovali za SF7 pomerom 16 ku 2. Hamburg a
jeho okolie
[ho používajú od 6. decembra 2026](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Najprv skús obmedziť prevádzku.** Nastavenia v časti
[Obmedzuj prevádzku](#traffic) neskracujú dosah. Na novú predvoľbu prejdi
naraz so všetkými uzlami v oblasti: uzol počuje len uzly s rovnakou predvoľbou.
Dohodni sa na tom vo svojej [miestnej skupine](/community/).
