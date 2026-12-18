---
title: 'Hub and spoke: páteř pro mesh?'
lead: Pár vysoko umístěných repeaterů tvoří páteř a kolem nich jsou malé buňky companionů. Tady najdeš, co by to vyřešilo, proč to MeshCore dnes neumí a co tě už teď dostane většinu cesty.
description: 'Hub and spoke pro MeshCore: páteř na vlastní frekvenci nebo na 2.4 GHz a kolem ní místní buňky. Co by to vyřešilo, co tomu ve firmware 1.19.0 brání a co funguje už dnes.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '89d3fff4'
  seeded: '2026-12-18'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'c12f568f', '6410a432', '785b33a6']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', 'd36db5ec']
---

Tenhle nápad se objeví pokaždé, když se místní mesh zaplní. MeshCore to dnes neumí. Většinu toho, co slibuje, ti dají regiony, méně repeaterů a více companionů. Stačí k tomu firmware, který už máš. Tato stránka vychází z firmwaru MeshCore 1.19.0.

## Nápad {#idea}

Hub and spoke dělí mesh na dvě vrstvy, podobně jako přístupové body Wi-Fi v kanceláři:

- **Páteř.** Pár repeaterů na vysokých místech předává provoz mezi oblastmi. Vysílají na vlastní frekvenci nebo na 2.4 GHz.
- **Buňky.** Kolem každého místa páteře je buňka velká asi 10 km s 1 až 3 repeatery. Sousední buňky používají různé frekvence, takže si navzájem neberou vysílací čas.

Repeater předává zprávy dál pro všechny. Companion je uzel, ze kterého píšeš zprávy, spárovaný s tvým telefonem. V buňce si companiony posílají zprávy přes vlastní repeatery. Přes páteř jde jen provoz, který míří dál.

## Proč to láká {#why}

Všechny uzly, které se navzájem slyší, sdílejí jeden kanál. Vysílat může vždy jen jeden z nich. Každý repeater vysílá nejvýš 360 sekund za hodinu: to je 10% [duty cycle](/repeater-guide/#duty-cycle). U předvolby SF7, například Netherlands, trvá krátká zpráva v kanálu asi 0,23 sekundy. Jeden repeater jich tak za hodinu předá asi 1 500.

Každý flood stojí jedno vysílání za každý repeater, který ho slyší. Když je 5 repeaterů navzájem v dosahu, jedna zpráva se odvysílá 6krát. Představ si město, kde každý z 10 000 lidí pošle jednu zprávu. Při 1 500 zprávách za hodinu to pro každý repeater znamená přes 6 hodin vysílání.

Hub and spoke jde po obou číslech. Každá buňka dostane vlastní kanál. Zpráva zůstane ve své buňce, pokud nemíří dál.

## Proč to MeshCore dnes neumí {#why-not}

**Uzel má jedno rádio na jedné frekvenci.** Repeater poslouchá a vysílá na frekvenci, kterou nastavíš. Chceš-li předávat provoz mezi buňkou a páteří na jiné frekvenci, potřebuješ 2 desky spojené mostem. Ten MeshCore má: přes sériový kabel nebo přes ESP-NOW, což je Wi-Fi spojení firmy Espressif mezi deskami ESP32 (`get bridge.type`).

**Most předává všechno.** Most přenese na druhou stranu vše, co vysílá jeho repeater. Druhá strana to znovu rozešle floodem. Bez [regionů](/guides/settings/#traffic) se každý flood z každé buňky dostane do všech ostatních buněk a páteř nic neušetří. Práci tu odvádějí regiony, ne samostatná frekvence.

**Companiony buňky nemění.** Companion používá jedinou frekvenci, kterou nastavíš v aplikaci. MeshCore neumí companion zařadit do buňky ani ho přesunout do další buňky, když cestuješ. Obojí by vyžadovalo nový firmware v každém companionu a aplikaci, která se zapojí.

**V pásmu je místo na 4 kanály.** Evropské předvolby MeshCore leží v pásmu 869.40 až 869.65 MHz o šířce 250 kHz. Do toho se vejdou 4 kanály po 62.5 kHz. Každý uzel na každém kanálu musí dodržet 10% duty cycle. Dvě rádia v jedné krabičce na sousedních kanálech se navíc navzájem ohlušují: když jedno vysílá, druhé skoro nic neslyší.

**2.4 GHz má menší dosah.** V pásmu 2.4 GHz smí uzel vyzařovat nejvýš 100 mW e.i.r.p., včetně zisku antény. Na 869 MHz smí repeater vyzařovat 500 mW e.r.p., a to na frekvenci, která dosáhne dál. Na 10 km potřebuje spoj na 2.4 GHz přímou viditelnost a parabolu na obou koncích. Je to pevný spoj mezi 2 stožáry, ne síť, která se sama mění.

**Mesh nikdo neřídí.** Repeater může postavit kdokoli, na jakoukoli střechu, s jakýmkoli nastavením. Páteř funguje jen tehdy, když se majitelé vysokých míst dohodnou na frekvencích, regionech a na tom, kdo se s kým spojí. K tomu je potřeba místní skupina, ne funkce ve firmwaru.

## Co funguje dnes {#today}

S firmwarem 1.19.0 dosáhneš většiny toho, co hub and spoke slibuje:

- **Méně repeaterů, více companionů.** Kde k tobě mesh už dosáhne, companion u půdního okna žádný provoz nepřidá. Repeater na stejném místě přidá ke každému floodu jedno vysílání. Viz [potřebuješ ho?](/repeater-guide/#need)
- **Regiony jako buňky.** Zařaď každý repeater jen do regionů, které obsluhuje. Zpráva pro `nl-ov-zwo` pak zůstane u repeaterů v této skupině. To je buňka, jen bez vlastní frekvence.
- **Limity skoků.** Pomocí `set flood.max.unscoped 1` a `set flood.max.advert 3` udržíš provoz bez regionu blízko domova. V [doporučeném nastavení](/guides/settings/#traffic) je najdeš pro jednotlivé oblasti.
- **Vysoká místa po dohodě.** Naplánuj s [místní skupinou](/community/) těch pár repeaterů, které propojují oblasti: kde stojí, které regiony drží a jakým výkonem vysílají.
- **Nepouštěj floody dovnitř.** V návodu [Udělej mesh odolný](/guides/resilient/) zjistíš, jak flood poznat a které nastavení ho zastaví.

## Zdroje {#sources}

- Přehled příkazů MeshCore 1.19.0:
  [most, regiony a limity skoků](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- 869.40 až 869.65 MHz: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
  Annex 1, pásmo h1.7. Viz [zákonné limity](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  článek 4.3.2.2: nejvýš 20 dBm (100 mW) e.i.r.p. Ověřeno 15. prosince 2026.
