---
title: Doporučená nastavení
layout: settings
lead: Rádiový preset tvé oblasti a nastavení, která změnili tví sousedé. Vyber zemi, nastav preset a zkopíruj příkazy.
description: Rádiová předvolba MeshCore pro každou oblast v Evropě, její regiony a nastavení repeaterů a companionů, která změnily místní skupiny, včetně příkazů.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Každá z oblastí níže používá vlastní rádiovou předvolbu, nebo mění několik výchozích hodnot MeshCore. Vše, co tu není uvedené, zůstává na výchozí hodnotě. Měníš tedy jen to, co změnila tvoje oblast. Repeater předává zprávy dál pro všechny. Companion je uzel, ze kterého posíláš zprávy: je spárovaný s tvým telefonem nebo notebookem přes Bluetooth nebo USB, nebo má vlastní obrazovku.

[Návod k repeateru](/repeater-guide/#config) ukazuje, jak se dostaneš do příkazové řádky svého repeateru. V [sériové konzoli](/firmware/console/) na tomto webu zadáváš příkazy sám. U každé oblasti můžeš také poslat její nastavení přes USB. Uvidíš tam i [zákonné limity](/repeater-guide/#legal) pro 868 MHz.

**Máš jen companion?** Pak z této stránky potřebuješ 2 věci: předvolbu svého okolí a jeho region, pokud ho používá. Zbytek je pro lidi, kteří provozují repeater.

## Omez provoz {#traffic}

Tato nastavení platí pro každou oblast. Každý repeater předává dál každou flood zprávu, kterou zachytí. Jedna tvoje zpráva stojí jedno vysílání a k tomu jedno za každý repeater, který ji zachytí. Při střídě 10 % smí repeater vysílat 360 sekund za hodinu. Krátká zpráva v kanálu trvá s předvolbou EU/UK (Narrow) zhruba 0,5 sekundy. S předvolbou SF7, například Netherlands, trvá 0,23 sekundy. Repeater jich pak za hodinu předá zhruba 650, respektive 1 500. O toto číslo se dělí všichni v jeho okolí. Zpráva, která doletí dál, než potřebuje, z něj část spotřebuje.

**Posílej do nejmenšího regionu, který pokryje lidi, kterým píšeš.**
Regiony jsou do sebe vnořené: země, kraj, místní skupina. Každý má vlastní
kód, například `nl`, `nl-ov` a `nl-ov-zwo`. Zpráva pro `nl-ov-zwo` zůstane
u repeaterů v této skupině. Repeater předává dál jen regiony, které má sám
nastavené. Když má `nl`, neznamená to, že předá dál `nl-ov`. Zařaď každý
repeater do všech regionů, které obsluhuje, a jen do nich. Které to jsou,
ti řekne tvoje [místní skupina](/community/).

**Blízko hranic se domluv na regionech se sousedy.** Repeater blízko jiné země
může mít i region této země, například `fr` na německé straně Rýna. Zprávy
pro tento region pak předává přes hranici. Nejdřív se na tom domluv se
skupinou na druhé straně.

**Omez, co tvůj repeater předává dál.** Tato nastavení udrží v blízkém okolí provoz, který nemusí putovat daleko:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: adverty, které ohlašují uzel v mesh síti, urazí
  nejvýše 3 skoky.
- `flood.max.unscoped 1`: zpráva bez regionu projde nejvýše jedním
  repeaterem.

**Podívej se, kolik stojí adverty.** V montrealské mesh síti byl advertem více než 1 paket ze 6:
188 927 z 1 051 112 za 30 dní, spočítáno 20. září 2026.
Její provozovatelé teď doporučují
[méně advertů a nižší limit skoků](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/).
Tyto hodnoty platí pro Montreal. Pokud tvoje oblast tato nastavení změnila,
její vlastní hodnoty najdeš v seznamu níže.

## Rychlejší předvolba, nebo méně provozu? {#faster}

Ve vytížené mesh síti se pakety srážejí a zprávy se ztrácejí. Některé skupiny proto přejdou na rychlejší předvolbu. Nižší spreading factor (SF) odešle každý paket za kratší dobu, ale nedosáhne úplně tak daleko.

Nizozemská komunita to měřila 6. až 8. března 2026 na 138 párech uzlů
od 24 provozovatelů. Jejich
[zpráva z testu SF](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) ukazuje:

- U stejných párů dorazilo na druhý konec 33,5 % trasování na SF8, 59,6 % na
  SF7 a 51,5 % na SF6.
- Podle odhadu zprávy slyší SF7 o 3 dB hůř než SF8.
- Hlavní příčinou neúspěšných trasování bylo zahlcení. Spreading factor byl
  na druhém místě.

V této mesh síti kratší pakety vynahradily ztrátu 3 dB. Nizozemsko teď používá
SF7 a [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) popisuje jeho
nastavení krok za krokem.

V říjnu 2025 zvolilo Portugalsko pro 868 MHz SF7. Jeho
[studie](https://www.meshcore.pt/en/docs/articles/estudo868) počítá, jak
dlouho trvá vysílání každého paketu.
[Navazující článek](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
ukazuje, proč se úzký kanál na 869.618 MHz vyhýbá LoRaWAN, síti, kterou
používá mnoho senzorů.

Skupiny v Hamburku a Kielu testovaly SF7 14. listopadu 2026 a MeshCore
Analyzer test změřil. Observery, které přešly na SF7, strávily méně času příjmem.
Podíl spojení, která vydržela, nevybočil z rozptylu běžných dnů.
[Výsledky](https://meshcore-analyzer.eu/#sf7-hamburg-results) jsou v němčině.
Provozovatelé repeaterů z HanseMesh pak poměrem hlasů 16 ku 2 schválili SF7. Hamburk a
jeho okolí
[ho používají od 6. prosince 2026](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Nejdřív zkus omezit provoz.** Nastavení v části
[Omez provoz](#traffic) tě nestojí žádný dosah. Na novou předvolbu přejdi
se všemi uzly v oblasti najednou: uzel slyší jen uzly na své předvolbě.
Domluv se na tom ve své [místní skupině](/community/).
