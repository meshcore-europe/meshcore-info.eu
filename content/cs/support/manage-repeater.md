---
title: Správa repeateru
lead: Přihlas se v aplikaci jako admin a měň nastavení repeateru přes rádio. Nemusíš za ním lézt. Pár příkazů vyžaduje USB kabel.
description: 'Vzdálená správa repeateru MeshCore: přihlášení jako admin v aplikaci, změna nastavení přes mesh, nastavení hodin a co vyžaduje USB. Ověřeno na firmwaru 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98bdd854'
  seeded: '2026-12-12'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '85de7254', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Tato stránka vychází z firmwaru MeshCore 1.19.0. Názvy nabídek se mohou mezi
verzemi aplikace trochu lišit.

Nový repeater nejdřív nastavíš přes USB: předvolbu, název a hesla. Postup
najdeš v [průvodci repeaterem](/repeater-guide/#config). Jakmile je repeater
v mesh síti, spravuješ ho odkudkoli, kam mesh dosáhne.

## Přihlášení jako admin {#login}

1. Najdi repeater ve svých kontaktech a otevři ho.
2. Přihlas se heslem admina. Když repeater neodpovídá, podívej se na
   [dosažení repeateru](/support/reach-repeater/).
3. Otevři jeho nastavení nebo příkazový řádek, kde píšeš příkazy.

Na Androidu a iOS musíš mezi požadavky čekat. Čekání odpadne, když si
vzdálenou správu odemkneš nákupem v aplikaci. Aplikace pro Windows a macOS ji
mají odemčenou. Viz [aplikace MeshCore](/apps/#cost).

## Co můžeš změnit {#settings}

Přes rádio používáš stejné příkazy jako přes USB. Tyto budeš potřebovat
nejčastěji:

| Co | Příkaz |
| --- | --- |
| Název | `set name <name>` |
| Poloha | `set lat <degrees>` a `set lon <degrees>` |
| Hodiny podle času v telefonu | `clock sync` |
| Počet hodin mezi flood adverty | `set flood.advert.interval <hours>` |
| Ohlásit repeater hned | `advert` |
| Restart | `reboot` |

**Používej hodnoty své oblasti.** Ve tvé oblasti možná změnili některé výchozí
hodnoty, třeba počet hodin mezi adverty. [Doporučená nastavení](/guides/settings/)
je uvádějí pro každou oblast i s příkazy ke zkopírování. Část o
[omezení provozu](/guides/settings/#traffic) platí pro všechny oblasti.

**Občas nastav hodiny.** Repeater bez modulu hodin ztratí čas při každém
výpadku napájení. Příkazem `clock sync` mu ho nastavíš z telefonu.

**Aktualizuj ho bezdrátově.** Příkazem `start ota` spustíš aktualizaci firmwaru
na deskách, které to podporují. Postup najdeš v
[průvodci repeaterem](/repeater-guide/#update).

## Co vyžaduje USB {#usb}

Některé příkazy fungují jen přes USB, například `set freq` a tovární reset
`erase`. Změnou předvolby přes rádio se navíc můžeš odříznout: repeater pak
tvůj companion už neslyší. Předvolbu proto měň přes USB.

Všechny příkazy s popisem a výchozí hodnotou najdeš v
[příkazech CLI](/guides/cli/).
