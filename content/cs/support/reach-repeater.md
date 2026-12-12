---
title: Spojení s repeaterem
lead: 'K repeateru se dostaneš přes mesh ze svého companionu: přihlásíš se jeho heslem a přečteš si jeho stav. Přes Bluetooth se k repeateru nepřipojíš.'
description: 'Připoj se k repeateru MeshCore: přihlas se z aplikace přes mesh jako host nebo admin, ověř, že odpovídá, a vysleduj cestu k němu. Ověřeno na firmwaru 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '58a1365d'
  seeded: '2026-12-12'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '37a97b1a', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', '9e32cba7', '0dfff463', '4d146221']
---

Tato stránka vychází z firmwaru MeshCore 1.19.0. Názvy nabídek se mohou
mezi verzemi aplikace trochu lišit.

Repeater nemá Bluetooth. Dostaneš se k němu přes mesh nebo kabelem:

- **Přes mesh**, z aplikace na svém companionu. Funguje to odkudkoli,
  kam mesh dosáhne.
- **Přes USB**, kabelem, v [sériové konzoli](/firmware/console/).

## Přihlášení přes mesh {#login}

1. Najdi repeater ve svých kontaktech. Objeví se tam, jakmile k tobě dorazí
   jeho advert. Repeatery ho posílají každých 47 hodin.
2. Otevři ho a přihlas se.
   - Jako **host** s heslem pro hosty, nebo bez hesla, pokud žádné nemá.
     Uvidíš jeho stav a jeho sousedy.
   - S **heslem jen pro čtení**, pokud ho majitel nastavil. Uvidíš navíc
     jeho senzory. Repeatery toto heslo mají od verze 1.19.
   - Jako **admin** s heslem administrátora. Navíc můžeš měnit jeho
     nastavení. Viz [správa repeateru](/support/manage-repeater/).
3. Po přihlášení si vyžádej jeho stav: baterii, jak dlouho běží
   a kolik paketů odeslal a zachytil.

Každý požadavek znamená provoz v meshi. Přihlašuj se, když to potřebuješ,
ne podle časovače.

## Ověření, že odpovídá {#ping}

Kontrolou je už odpověď na tvé přihlášení: repeater tě slyšel a ty jsi
slyšel jeho. Když odpověď nepřijde, jedna ze dvou zpráv neprošla. Zkus to
znovu z vyššího místa, nebo zkontroluj cestu níže.

**Vysleduj cestu.** Z aplikace můžeš poslat trasování po cestě ke kontaktu.
Každý repeater po cestě přidá, jak dobře slyšel ten předchozí. Pak uvidíš,
který skok je slabý.

## Repeater neodpovídá {#fails}

- **Heslo je špatné.** Na špatné heslo repeater vůbec neodpoví. Vypadá to
  pak, jako by byl mimo dosah.
- **Je mimo dosah.** Jak najít repeater v dosahu, se dočteš v části
  [žádné uzly ani kontakty](/support/no-nodes/#reach).
- **Cesta k němu se přerušila.** V aplikaci resetuj cestu k repeateru.
  Další přihlášení pak proběhne jako flood.

Dále: [správa repeateru](/support/manage-repeater/).
