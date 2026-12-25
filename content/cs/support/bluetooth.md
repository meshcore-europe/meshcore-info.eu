---
title: Aplikace nenajde tvůj uzel nebo s ním neudrží spojení
lead: 'Aplikace MeshCore nevidí tvůj uzel přes Bluetooth, párování selže nebo se spojení pořád přerušuje. Nejdřív zkontroluj firmware: to je nejčastější příčina.'
description: Aplikace MeshCore nenajde tvůj uzel přes Bluetooth? Zkontroluj nahraný firmware, párovací kód, staré párování v telefonu a záchranný režim. Ověřeno s firmwarem 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Tato stránka vychází z firmwaru MeshCore 1.19.0.

## 1. Zkontroluj, že je na desce Bluetooth companion {#firmware}

S aplikací přes Bluetooth komunikuje jen firmware companion pro Bluetooth.

- **Companion USB** funguje jen přes kabel.
- **Repeater a room server** nemají Bluetooth vůbec. Připojíš se k nim přes
  mesh ze svého companionu nebo přes USB v
  [sériové konzoli](/firmware/console/).

Nahraj firmware znovu pomocí [flasheru](/firmware/flasher/) a vyber companion
pro Bluetooth.

## 2. Párovací kód {#pin}

Aplikace se ptá na PIN. Deska s displejem ho zobrazí. Bez displeje je
výchozí PIN `123456`.

## 3. Párování opakovaně selhává {#pairing}

Telefon si možná pamatuje staré párování, třeba když jsi do desky znovu
nahrál firmware. Odeber uzel v nastavení Bluetooth v telefonu, vypni a zapni
Bluetooth a spáruj ho znovu.

## 4. Spojení se pořád přerušuje {#drops}

Měj telefon blízko uzlu. Heltec V3 má malou vestavěnou anténu pro Bluetooth.
Ta dosáhne jen na pár metrů.

## 5. Nic nepomáhá {#rescue}

**Některé desky mají uživatelské tlačítko**, třeba některé desky RAK a Heltec T114.
Podrž ho během prvních 8 sekund po startu desky. Companion pak otevře
záchrannou konzoli přes USB. V konzoli na
[flasher.meshcore.io](https://flasher.meshcore.io) nastavíš příkazem
`set pin <pin>` nový PIN pro Bluetooth. Příkazem `erase` zařízení vymažeš.

**Začni od nuly.** Ve flasheru vymaž flash paměť a znovu nahraj companion pro
Bluetooth. Tím smažeš i svůj klíč a své kontakty. Pokud se aplikace ještě
připojí, nejdřív si nastavení exportuj a potom je znovu naimportuj.

**Pořád si nevíš rady?** Zeptej se své [místní skupiny](/community/) nebo se
podívej na další [problémy](/support/).
