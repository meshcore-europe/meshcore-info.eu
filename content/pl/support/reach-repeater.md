---
title: Połącz się z przekaźnikiem
lead: 'Z przekaźnikiem łączysz się przez siatkę, ze swojego companiona: logujesz się jego hasłem i odczytujesz jego stan. Przez Bluetooth z przekaźnikiem się nie połączysz.'
description: 'Połącz się z przekaźnikiem MeshCore: zaloguj się przez siatkę z aplikacji jako gość lub administrator, sprawdź, czy odpowiada, i prześledź trasę do niego. Sprawdzone z firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '58a1365d'
  seeded: '2026-12-12'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '37a97b1a', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', '9e32cba7', '0dfff463', '4d146221']
---

Ta strona opisuje firmware MeshCore 1.19.0. Nazwy menu mogą się nieco różnić
w zależności od wersji aplikacji.

Przekaźnik nie ma Bluetooth. Łączysz się z nim przez siatkę albo kablem:

- **Przez siatkę**, z aplikacji na swoim companionie. Działa to wszędzie,
  dokąd sięga siatka.
- **Przez USB**, kablem, w [konsoli szeregowej](/firmware/console/).

## Logowanie przez siatkę {#login}

1. Znajdź przekaźnik na liście kontaktów. Pojawi się, gdy dotrze do ciebie
   jego ogłoszenie. Przekaźniki wysyłają je co 47 godzin.
2. Otwórz go i zaloguj się.
   - Jako **gość**, hasłem gościa albo bez hasła, jeśli przekaźnik go nie ma.
     Odczytujesz wtedy jego stan i sąsiadów.
   - **Hasłem tylko do odczytu**, jeśli właściciel je ustawił. Odczytujesz
     wtedy także czujniki. Przekaźniki mają to hasło od wersji 1.19.
   - Jako **administrator**, hasłem administratora. Możesz wtedy także zmieniać
     ustawienia. Zobacz [zarządzanie przekaźnikiem](/support/manage-repeater/).
3. Po zalogowaniu poproś o stan przekaźnika: poziom baterii, czas pracy
   oraz liczbę wysłanych i odebranych pakietów.

Każde zapytanie to ruch w siatce. Loguj się, gdy tego potrzebujesz, a nie
cyklicznie.

## Sprawdź, czy odpowiada {#ping}

Sprawdzianem jest sama odpowiedź na logowanie: przekaźnik cię usłyszał, a jego
odpowiedź dotarła do ciebie. Brak odpowiedzi oznacza, że jedna z tych transmisji
nie dotarła. Spróbuj ponownie z wyżej położonego miejsca albo sprawdź trasę
według opisu poniżej.

**Prześledź trasę.** W aplikacji możesz wysłać pakiet śledzący wzdłuż trasy do
kontaktu. Każdy przekaźnik po drodze dopisuje, jak dobrze słyszał poprzedni.
Widzisz wtedy, który skok jest słaby.

## Przekaźnik nie odpowiada {#fails}

- **Hasło jest błędne.** Przekaźnik w ogóle nie odpowiada na błędne hasło.
  Wygląda to tak, jakby był poza zasięgiem.
- **Jest poza zasięgiem.** Jak znaleźć przekaźnik w zasięgu, opisuje strona
  [brak węzłów lub kontaktów](/support/no-nodes/#reach).
- **Trasa do niego się zerwała.** Zresetuj ścieżkę do przekaźnika w aplikacji.
  Wtedy następne logowanie pójdzie przez flood.

Dalej: [zarządzanie przekaźnikiem](/support/manage-repeater/).
