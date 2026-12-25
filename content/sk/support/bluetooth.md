---
title: Aplikácia nenájde tvoj uzol alebo s ním nedrží spojenie
lead: 'Aplikácia MeshCore nevidí tvoj uzol cez Bluetooth, párovanie zlyhá alebo spojenie stále padá. Najprv skontroluj firmvér: to je najčastejšia príčina.'
description: Aplikácia MeshCore nenájde tvoj uzol cez Bluetooth? Skontroluj nahraný firmvér, párovací kód, staré párovanie v telefóne a záchranný režim. Overené na firmvéri 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Táto stránka vychádza z firmvéru MeshCore 1.19.0.

## 1. Skontroluj, či je na doske Bluetooth companion {#firmware}

S aplikáciou cez Bluetooth komunikuje len firmvér companion pre Bluetooth.

- **Companion USB** funguje len cez kábel.
- **Repeater a room server** Bluetooth vôbec nemajú. Dostaneš sa k nim cez
  mesh zo svojho companionu alebo cez USB v
  [sériovej konzole](/firmware/console/).

Nahraj firmvér znova cez [flasher](/firmware/flasher/) a vyber companion pre
Bluetooth.

## 2. Párovací kód {#pin}

Aplikácia si vypýta PIN. Doska s displejom ho zobrazí. Bez displeja je
predvolený PIN `123456`.

## 3. Párovanie stále zlyháva {#pairing}

Telefón si môže ešte pamätať staré párovanie, napríklad keď si dosku znova
preflashoval. Odstráň uzol z nastavení Bluetooth v telefóne, vypni a zapni
Bluetooth a spáruj ho znova.

## 4. Spojenie stále padá {#drops}

Drž telefón blízko uzla. Heltec V3 má malú vstavanú anténu pre Bluetooth s
dosahom len niekoľko metrov.

## 5. Nič nepomáha {#rescue}

**Niektoré dosky majú používateľské tlačidlo**, napríklad niektoré dosky RAK a
Heltec T114. Podrž ho počas prvých 8 sekúnd po štarte dosky a companion otvorí
záchrannú konzolu cez USB. V konzole na
[flasher.meshcore.io](https://flasher.meshcore.io) nastavíš príkazom
`set pin <pin>` nový PIN pre Bluetooth a príkazom `erase` zariadenie vymažeš.

**Začni odznova.** Vo flasheri vymaž flash pamäť a nahraj znova companion pre
Bluetooth. Tým vymažeš aj svoj kľúč a kontakty. Ak sa aplikácia ešte pripojí,
najprv exportuj nastavenia a potom ich znova naimportuj.

**Stále si v koncoch?** Opýtaj sa svojej [miestnej skupiny](/community/) alebo
si pozri ďalšie [problémy](/support/).
