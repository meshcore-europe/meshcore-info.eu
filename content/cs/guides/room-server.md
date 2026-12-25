---
title: Nastav si room server
lead: Room server je nástěnka zpráv pro tvoje okolí. Kdo byl mimo dosah, přihlásí se později a dostane příspěvky, které zmeškal.
description: 'Nastav si MeshCore room server: nahraj firmware, nastav předvolbu, jméno a hesla, umísti ho tam, kam mesh dosáhne, a přihlas se z aplikace. Ověřeno na firmwaru 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '1a336daa'
  seeded: '2026-12-25'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', '7d2b6306', 'a2cac539', '78f9240f', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '1a58570e', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'e8cd46fa', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Tato stránka vychází z firmwaru MeshCore 1.19.0.

Zprávu v kanálu dostanou jen ti, kdo jsou právě v dosahu. Room server
příspěvky uchovává. Když se přihlásíš, pošle ti ty, které jsi zmeškal,
nejvýš posledních 32. Místní skupina ho používá na oznámení a zápisy ze schůzek.

## Co vědět předem {#limits}

- **Příspěvky drží jen v paměti.** Restart nebo výpadek proudu je smaže. Dej mu stabilní napájení.
- **Ve výchozím nastavení neopakuje.** K tomu dej [repeater](/repeater-guide/) na samostatnou desku.
- **Příspěvek pojme až 151 bajtů**, o něco méně než textová zpráva.

## 1. Nahraj firmware {#flash}

Hodí se každá deska ze [stránky zařízení](/devices/), u které je uveden room server.
Otevři [flasher](/firmware/flasher/), vyber svou desku a zvol
**Room server**.

Firmware MeshCore běží na deskách s LoRa, ne na počítači Raspberry Pi.
Jeho zdrojový kód obsahuje sestavení room serveru pro Raspberry Pi Pico W,
malou desku s mikrokontrolérem.

## 2. Nastav ho přes USB {#setup}

Nech desku na kabelu USB. Otevři [sériovou konzoli](/firmware/console/) v prohlížeči Chrome, Edge nebo Opera a napiš tyto příkazy:

| Co | Příkaz |
| --- | --- |
| Předvolba tvé oblasti | `set radio <freq>,<bw>,<sf>,<cr>` |
| Jeho název | `set name <name>` |
| Heslo správce | `password <new password>` |
| Heslo pro vstup | `set guest.password <password>` |
| Jeho poloha, volitelné | `set lat <lat>` a `set lon <lon>` |
| Restart | `reboot` |

V [Doporučených nastaveních](/guides/settings/) najdeš hodnoty předvolby pro každou oblast.
Bez správné předvolby room server mesh neslyší.

**Změň heslo správce.** Na začátku je to `password` a každý, kdo se jím
přihlásí, se stává správcem. Od verze 1.19 se musí lišit od hesla pro
vstup.

**Vyber heslo pro vstup.** Většina buildů začíná s `hello`; `get
guest.password` ukáže to tvoje. Každý, kdo ho zná, může číst i psát. Dej ho
lidem, které chceš mít v místnosti.

**Nech ostatní číst bez hesla**, jestli chceš: po `set allow.read.only on`
může každý vejít a číst, ale ne psát. Ve výchozím stavu je to vypnuté a špatné heslo
pak nedostane odpověď.

## 3. Umísti ho {#place}

Dej ho tam, kde ho slyší některý repeater v mesh. Každých 47 hodin
vysílá flood advert, aby si ho ostatní mohli přidat. Po umístění jednou zadej
`advert`, ať nikdo nemusí čekat tak dlouho.

## 4. Přihlas se z aplikace {#login}

1. Najdi room server ve svých kontaktech. Objeví se, jakmile k tobě dorazí
   jeho advert.
2. Otevři ho a přihlas se heslem pro vstup.
3. Zmeškané příspěvky přicházejí jeden po druhém. Příspěvek píšeš jako
   zprávu v chatu.

S heslem správce se dostaneš i k jeho nastavení. Pak ho spravuješ přes
rádio, stejnými příkazy jako přes USB. Některé příkazy fungují jen přes USB,
třeba `set freq` a `erase`.

Příkazem `room.post <text>` pošleš zprávu jménem samotného room serveru,
třeba oznámení.

Všechny příkazy, co dělají a jakou mají výchozí hodnotu, najdeš
v [příkazech CLI](/guides/cli/).
