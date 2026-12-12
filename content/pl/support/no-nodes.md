---
title: Nie widać żadnych węzłów ani kontaktów
lead: Twój companion jest włączony, aplikacja jest połączona, a lista kontaktów pozostaje pusta. Sprawdź te 4 rzeczy, zaczynając od najbardziej prawdopodobnej.
description: MeshCore nie pokazuje węzłów ani kontaktów? Sprawdź preset radia, wyślij ogłoszenie flood, znajdź przekaźnik w zasięgu i sprawdź zegar. Sprawdzone z firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'df4a3078'
  seeded: '2026-12-12'
  fields: {title: 'f2065b3e', lead: 'c6cf143e', description: '9a6d88cf'}
  sections: ['83a99ea7', 'b9e83500', '6685312e', 'e5022857', '6c90aa03', 'eb515a45']
  blocks: ['83a99ea7', 'b94e1928', '581cdc25', 'b48d4393', 'ffb1cdc7', '2b8e3c89', '2290e84b', 'b762c6c1', '51486804', 'c545c4d1', '13154768', 'ec98b4ee', '7a403f9b', '198356de', 'ed578a03']
---

Ta strona opisuje firmware MeshCore 1.19.0.

## 1. Twój preset pasuje do twojego obszaru {#preset}

Dwa węzły słyszą się tylko wtedy, gdy używają tej samej częstotliwości,
szerokości pasma, współczynnika rozpraszania i współczynnika kodowania. Razem
tworzą one preset radia. Jeśli jedna z tych wartości się różni, twój węzeł nie
słyszy niczego, choćby inne były tuż obok.

Znajdź preset używany w twoim obszarze w [ustawieniach dla twojego obszaru](/guides/settings/)
i ustaw ten sam w aplikacji. Sama nazwa presetu nie wystarczy: sprawdź
wszystkie 4 wartości.

## 2. Wysłałeś ogłoszenie {#advert}

Ogłoszeniem węzeł przekazuje siatce swoją nazwę i klucz. Companion, czyli węzeł,
z którego wysyłasz wiadomości, wysyła je tylko wtedy, gdy naciśniesz przycisk
ogłoszenia w aplikacji. Wybierz ogłoszenie flood: przekaźniki przekazują je
dalej, więc dalsze węzły dowiadują się o tobie, a ich odpowiedzi wracają do ciebie.

Przekaźniki same wysyłają ogłoszenie flood, ale domyślnie tylko co 47 godzin.
Cicha siatka może przez dobę po dołączeniu wyglądać na pustą. Jeśli chcesz
szybciej zobaczyć przekaźnik, poproś jego właściciela albo [lokalną grupę](/community/)
o wysłanie ogłoszenia.

## 3. Przekaźnik jest w zasięgu {#reach}

Twój companion nie przekazuje wiadomości dalej. Bez przekaźnika w zasięgu
słyszysz tylko radia w pobliżu. W budynku ściany ograniczają zasięg.

- Wynieś węzeł na zewnątrz albo do wysoko położonego okna i ponownie wyślij ogłoszenie flood.
- Poszukaj przekaźników w pobliżu na [mapach](/map/) albo zapytaj
  [lokalną grupę](/community/), gdzie jest najbliższy przekaźnik.
- Sprawdź, czy antena jest przykręcona. Radio, które nadaje bez anteny, może
  się uszkodzić.

## 4. Aplikacja dodaje nowe kontakty {#auto-add}

W aplikacji jest ustawienie, które samo dodaje nowe kontakty. Gdy jest wyłączone,
słyszane węzły nie trafiają na twoją listę. Aplikacja dodaje też tylko węzły
w granicach swojego limitu skoków. Sprawdź oba ustawienia w aplikacji.

## Sprawdź też {#also}

**Kontakt ma „ostatnio widziany” sprzed kilku dni, choć jest aktywny.** Jeden
z 2 węzłów ma złą godzinę. Companion pobiera czas z twojego telefonu. Przekaźnik
lub room server dostaje czas od swojego właściciela: poleceniem `clock sync` po
zdalnym logowaniu albo poleceniem `time` przez USB.

**Nadal nic?** Zapytaj [lokalną grupę](/community/) albo zajrzyj do innych
[problemów](/support/).
