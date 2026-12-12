---
title: Ako sa dostaneš k repeateru
lead: 'K repeateru sa dostaneš cez mesh zo svojho companionu: prihlásiš sa jeho heslom a prečítaš si jeho stav. Cez Bluetooth sa k repeateru nepripojíš.'
description: 'Pripojenie k repeateru MeshCore: z aplikácie sa cez mesh prihlásiš ako hosť alebo admin, overíš, či odpovedá, a vystopuješ cestu k nemu. Overené na firmvéri 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '58a1365d'
  seeded: '2026-12-12'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '37a97b1a', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', '9e32cba7', '0dfff463', '4d146221']
---

Táto stránka vychádza z firmvéru MeshCore 1.19.0. Názvy v menu sa môžu
v jednotlivých verziách aplikácie trochu líšiť.

Repeater nemá Bluetooth. Dostaneš sa k nemu cez mesh alebo cez kábel:

- **Cez mesh**, z aplikácie na svojom companione. Funguje to všade, kam
  mesh dosiahne.
- **Cez USB**, káblom, v [sériovej konzole](/firmware/console/).

## Prihlásenie cez mesh {#login}

1. Nájdi repeater vo svojich kontaktoch. Objaví sa tam, keď k tebe dorazí
   jeho advert. Repeatery ho posielajú každých 47 hodín.
2. Otvor ho a prihlás sa.
   - Ako **hosť**, s heslom pre hostí, alebo bez hesla, ak žiadne nemá.
     Uvidíš jeho stav a jeho susedov.
   - S **heslom len na čítanie**, ak ho majiteľ nastavil. Uvidíš aj jeho
     senzory. Repeatery majú toto heslo od verzie 1.19.
   - Ako **admin**, s heslom správcu. Môžeš aj meniť jeho nastavenia.
     Pozri [správa repeatera](/support/manage-repeater/).
3. Keď si prihlásený, vyžiadaj si jeho stav: batériu, ako dlho beží
   a koľko paketov odoslal a zachytil.

Každá požiadavka znamená prevádzku v meshi. Prihlasuj sa, keď to potrebuješ,
nie v pravidelných intervaloch.

## Overenie, či odpovedá {#ping}

Kontrolou je samotná odpoveď na tvoje prihlásenie: repeater ťa počul a ty si
počul jeho. Ak odpoveď nepríde, jeden z tých dvoch smerov neprešiel. Skús to
znova z vyššieho miesta alebo skontroluj cestu podľa postupu nižšie.

**Vystopuj cestu.** V aplikácii môžeš poslať trasovanie po ceste ku kontaktu.
Každý repeater po ceste pridá údaj, ako dobre počul ten predchádzajúci.
Potom vidíš, ktorý hop je slabý.

## Neodpovedá {#fails}

- **Heslo je nesprávne.** Na nesprávne heslo repeater vôbec neodpovie,
  takže to vyzerá, akoby bol mimo dosahu.
- **Je mimo dosahu.** Ako nájsť repeater v dosahu, sa dozvieš v časti
  [žiadne uzly ani kontakty](/support/no-nodes/#reach).
- **Cesta k nemu sa prerušila.** V aplikácii resetuj cestu k repeateru,
  aby ďalšie prihlásenie išlo cez flood.

Ďalej: [správa repeatera](/support/manage-repeater/).
