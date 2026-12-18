---
title: 'Hub and spoke: chrbtica pre mesh?'
lead: Pár vysoko umiestnených repeaterov ako chrbtica a okolo nich malé bunky companionov. Tu zistíš, čo by to vyriešilo, prečo to MeshCore dnes nedokáže a čím sa k tomu väčšinou dostaneš už teraz.
description: 'Hub and spoke pre MeshCore: chrbtica na vlastnej frekvencii alebo na 2.4 GHz s miestnymi bunkami. Čo by to vyriešilo, čo tomu bráni vo firmvéri 1.19.0 a čo funguje dnes.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '89d3fff4'
  seeded: '2026-12-18'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'c12f568f', '6410a432', '785b33a6']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', 'd36db5ec']
---

Tento nápad sa objaví vždy, keď sa miestny mesh zaplní. MeshCore to dnes
nedokáže. Väčšinu toho, čo sľubuje, ti dajú regióny, menej repeaterov a viac
companionov, a to s firmvérom, ktorý už používaš. Táto stránka vychádza
z firmvéru MeshCore 1.19.0.

## Nápad {#idea}

Hub and spoke rozdelí mesh na dve vrstvy, podobne ako prístupové body Wi-Fi
v kancelárii:

- **Chrbtica.** Pár repeaterov na vysokých miestach prenáša prevádzku medzi
  oblasťami, na vlastnej frekvencii alebo na 2.4 GHz.
- **Bunky.** Okolo každého miesta chrbtice je bunka veľká približne 10 km
  s 1 až 3 repeatermi. Susedné bunky používajú rôzne frekvencie, takže si
  navzájom neberú vysielací čas.

Repeater posiela správy ďalej pre všetkých. Companion je uzol, z ktorého
píšeš správy, spárovaný s tvojím telefónom. V bunke companiony komunikujú cez
vlastné repeatery. Cez chrbticu ide len prevádzka do vzdialenejších miest.

## Prečo to láka {#why}

Všetky uzly, ktoré sa navzájom počujú, zdieľajú jeden kanál. Naraz môže
vysielať len jeden z nich. Každý repeater vysiela najviac 360 sekúnd za
hodinu: to je 10% [duty cycle](/repeater-guide/#duty-cycle). Pri predvoľbe
SF7, napríklad Netherlands, trvá krátka správa v kanáli asi 0,23 sekundy.
Jeden repeater tak za hodinu prepošle asi 1 500 takých správ.

Každý flood stojí jedno vysielanie za každý repeater, ktorý ho počuje. Ak je
5 repeaterov navzájom v dosahu, jedna správa sa vyšle 6-krát. Predstav si
mesto, kde 10 000 ľudí pošle po jednej správe. Pri 1 500 za hodinu je to pre
každý repeater viac ako 6 hodín vysielania.

Hub and spoke mieri na obe čísla. Každá bunka dostane vlastný kanál. Správa
zostane vo svojej bunke, ak nie je určená pre vzdialenejšie miesto.

## Prečo to MeshCore dnes nedokáže {#why-not}

**Uzol má jedno rádio na jednej frekvencii.** Repeater počúva a vysiela na
frekvencii, ktorú nastavíš. Ak chceš prenášať prevádzku medzi bunkou
a chrbticou na inej frekvencii, potrebuješ 2 dosky spojené mostom. MeshCore
to má: cez sériový kábel alebo cez ESP-NOW, Wi-Fi spojenie od Espressifu
medzi doskami ESP32 (`get bridge.type`).

**Most prepošle všetko.** Most prenesie na druhú stranu to, čo vysiela jeho
repeater. Druhá strana to znova rozošle ako flood. Bez
[regiónov](/guides/settings/#traffic) sa každý flood z každej bunky dostane
do každej ďalšej bunky a chrbtica nič neušetrí. Prácu tu robia regióny,
samotná oddelená frekvencia nie.

**Companiony nemenia bunky.** Companion používa jednu frekvenciu, ktorú
nastavíš v aplikácii. MeshCore nevie zaradiť companion do bunky ani ho
presunúť do ďalšej bunky, keď cestuješ. Na oboje by bol potrebný nový
firmvér v každom companione a aplikácia, ktorá by sa na tom podieľala.

**Pásmo má miesto na 4 kanály.** Európske predvoľby MeshCore ležia v rozsahu
869.40 až 869.65 MHz, čo je šírka 250 kHz. Zmestia sa doň 4 kanály po
62.5 kHz. Každý uzol na každom kanáli dodržiava 10% duty cycle. Dve rádiá
v jednej krabičke na susedných kanáloch sa navyše navzájom ohlušujú: kým
jedno vysiela, druhé takmer nič nepočuje.

**2.4 GHz nedosiahne tak ďaleko.** V pásme 2.4 GHz smie uzol vyžarovať
najviac 100 mW e.i.r.p. vrátane zisku antény. Na 869 MHz smie repeater
vyžarovať 500 mW e.r.p., a to na frekvencii, ktorá sa šíri ďalej. Na 10 km
potrebuje spojenie na 2.4 GHz priamu viditeľnosť a parabolu na oboch
koncoch. Je to pevné spojenie medzi 2 stožiarmi, nie sieť, ktorá sa sama
mení.

**Mesh nikto nespravuje.** Repeater si môže postaviť ktokoľvek, na
akúkoľvek strechu, s akýmkoľvek nastavením. Chrbtica funguje, len ak sa
majitelia vysokých miest dohodnú na frekvenciách, regiónoch a na tom, kto sa
spája s kým. Na to treba miestnu skupinu, nie funkciu vo firmvéri.

## Čo funguje dnes {#today}

Týmito krokmi dosiahneš väčšinu toho, čo hub and spoke sľubuje, s firmvérom
1.19.0:

- **Menej repeaterov, viac companionov.** Kde ťa mesh už dosiahne, companion
  pri podkrovnom okne nepridá žiadnu prevádzku. Repeater na tom istom mieste
  pridá vysielanie ku každému floodu. Pozri [potrebuješ ho?](/repeater-guide/#need)
- **Regióny ako bunky.** Každý repeater zaraď len do regiónov, ktorým slúži.
  Správa pre `nl-ov-zwo` potom zostane pri repeateroch v tejto skupine.
  To je bunka, len bez vlastnej frekvencie.
- **Limity hopov.** Pomocou `set flood.max.unscoped 1` a `set flood.max.advert 3`
  udržíš prevádzku bez regiónu blízko domova. Zoznam pre jednotlivé oblasti
  nájdeš v [odporúčaných nastaveniach](/guides/settings/#traffic).
- **Vysoké miesta po dohode.** Pár repeaterov, ktoré spájajú oblasti,
  naplánuj so svojou [miestnou skupinou](/community/): kde budú stáť, ktoré
  regióny budú mať a akým výkonom budú vysielať.
- **Nepúšťaj floody dnu.** V návode [Odolný mesh](/guides/resilient/)
  zistíš, ako flood rozpoznať a ktoré nastavenie ho zastaví.

## Zdroje {#sources}

- Referencia príkazov MeshCore 1.19.0:
  [bridge, regióny a limity hopov](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- 869.40 až 869.65 MHz: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
  príloha 1, pásmo h1.7. Pozri [zákonné limity](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  článok 4.3.2.2: najviac 20 dBm (100 mW) e.i.r.p. Overené 15. decembra 2026.
