---
title: 'Hub and spoke: szkielet dla siatki?'
lead: Kilka wysoko postawionych przekaźników tworzy szkielet, a wokół nich działają małe komórki companionów. Tutaj przeczytasz, co by to rozwiązało i dlaczego MeshCore dziś tego nie potrafi. Dowiesz się też, co już teraz daje ci większość tych korzyści.
description: 'Hub and spoke dla MeshCore: szkielet na własnej częstotliwości albo na 2.4 GHz, z lokalnymi komórkami. Co by to rozwiązało, co blokuje to w firmware 1.19.0 i co działa już dziś.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '89d3fff4'
  seeded: '2026-12-18'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'c12f568f', '6410a432', '785b33a6']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', 'd36db5ec']
---

Ten pomysł wraca za każdym razem, gdy lokalna siatka się zapełnia. MeshCore
dziś tego nie potrafi. Regiony, mniej przekaźników i więcej companionów dają
ci większość obiecanych korzyści. Wystarczy firmware, którego już używasz.
Ta strona opisuje firmware MeshCore 1.19.0.

## Pomysł {#idea}

Hub and spoke dzieli siatkę na dwie warstwy, jak punkty dostępowe Wi-Fi w biurze:

- **Szkielet.** Kilka przekaźników w wysokich miejscach przenosi ruch między
  obszarami. Pracują na własnej częstotliwości albo na 2.4 GHz.
- **Komórki.** Wokół każdego punktu szkieletu jest komórka wielkości około
  10 km, z 1 do 3 przekaźników. Sąsiednie komórki używają różnych
  częstotliwości, więc nie zabierają sobie nawzajem czasu nadawania.

Przekaźnik przekazuje wiadomości dalej dla wszystkich. Companion to węzeł,
z którego wysyłasz wiadomości, sparowany z twoim telefonem. W komórce
companiony komunikują się przez własne przekaźniki. Szkieletem idzie tylko
ruch przeznaczony dla dalszych obszarów.

## Dlaczego to kusi {#why}

Wszystkie węzły, które się nawzajem słyszą, dzielą jeden kanał. Naraz może
nadawać tylko jeden z nich. Każdy przekaźnik nadaje najwyżej 360 sekund na
godzinę: to [cykl pracy](/repeater-guide/#duty-cycle) 10%. Na presecie SF7,
takim jak Netherlands, krótka wiadomość na kanale trwa około 0,23 sekundy.
Jeden przekaźnik przekaże więc około 1500 takich wiadomości na godzinę.

Każdy flood kosztuje jedną transmisję na każdy przekaźnik, który go słyszy.
Gdy 5 przekaźników jest nawzajem w swoim zasięgu, jedna wiadomość wychodzi
6 razy. Wyobraź sobie miasto, w którym 10 000 osób wysyła po jednej
wiadomości. Przy 1500 na godzinę każdy przekaźnik nadawałby ponad 6 godzin.

Hub and spoke celuje w obie te liczby. Każda komórka dostaje własny kanał.
Wiadomość zostaje w swojej komórce, chyba że jest przeznaczona dla dalszego
obszaru.

## Dlaczego MeshCore dziś tego nie potrafi {#why-not}

**Węzeł ma jedno radio na jednej częstotliwości.** Przekaźnik słucha i nadaje
na częstotliwości, którą ustawisz. Aby przenosić ruch między komórką
a szkieletem na innej częstotliwości, potrzebujesz 2 płytek połączonych
mostkiem. MeshCore to obsługuje: przez kabel szeregowy albo przez ESP-NOW,
łącze Wi-Fi firmy Espressif między płytkami ESP32 (`get bridge.type`).

**Mostek przekazuje wszystko.** Mostek przesyła na drugą stronę to, co nadaje
jego przekaźnik. Druga strona znowu rozsyła to floodem. Bez
[regionów](/guides/settings/#traffic) każdy flood z każdej komórki trafia do
każdej innej komórki, a szkielet niczego nie oszczędza. Całą pracę wykonują
tu regiony, nie osobna częstotliwość.

**Companiony nie zmieniają komórek.** Companion używa jednej częstotliwości,
którą ustawisz w aplikacji. MeshCore nie potrafi przypisać companiona do
komórki ani przenieść go do następnej, gdy podróżujesz. Obie rzeczy
wymagałyby nowego firmware na każdym companionie i aplikacji, która w tym
współpracuje.

**W paśmie mieszczą się 4 kanały.** Europejskie presety MeshCore leżą
w zakresie od 869.40 do 869.65 MHz, czyli w 250 kHz. Mieszczą się tam
4 kanały po 62.5 kHz. Każdy węzeł na każdym kanale musi trzymać się cyklu
pracy 10%. Dwa radia w jednej obudowie, na sąsiednich kanałach, dodatkowo
się nawzajem zagłuszają. Gdy jedno nadaje, drugie słyszy niewiele.

**2.4 GHz ma mniejszy zasięg.** W paśmie 2.4 GHz węzeł może wypromieniować
najwyżej 100 mW e.i.r.p., wliczając zysk anteny. Na 869 MHz przekaźnik może
wypromieniować 500 mW e.r.p., na częstotliwości o większym zasięgu. Na
odległość 10 km łącze 2.4 GHz wymaga bezpośredniej widoczności i anteny
talerzowej po obu stronach. To stałe łącze między 2 masztami, nie sieć,
która sama się przestawia.

**Nikt nie zarządza siatką.** Każdy może postawić przekaźnik, na dowolnym
dachu, z dowolnymi ustawieniami. Szkielet działa tylko wtedy, gdy właściciele
wysokich miejsc uzgodnią częstotliwości, regiony i to, kto łączy się z kim.
Do tego potrzebujesz lokalnej grupy, nie funkcji w firmware.

## Co działa już dziś {#today}

Z firmware 1.19.0 te kroki dają ci większość tego, co obiecuje hub and spoke:

- **Mniej przekaźników, więcej companionów.** Tam, gdzie siatka już do ciebie
  dociera, companion w oknie na poddaszu nie dodaje ruchu. Przekaźnik w tym
  samym miejscu dodaje transmisję do każdego floodu. Zobacz
  [czy potrzebujesz przekaźnika?](/repeater-guide/#need)
- **Regiony jako komórki.** Przypisz każdy przekaźnik tylko do regionów,
  które obsługuje. Wiadomość dla `nl-ov-zwo` zostaje wtedy u przekaźników
  z tej grupy. To jest komórka, tylko bez własnej częstotliwości.
- **Limity skoków.** `set flood.max.unscoped 1` i `set flood.max.advert 3`
  trzymają ruch bez regionu blisko domu.
  [Zalecane ustawienia](/guides/settings/#traffic) podają je dla każdego
  obszaru.
- **Uzgodnione wysokie miejsca.** Kilka przekaźników, które łączą obszary,
  zaplanuj razem ze swoją [lokalną grupą](/community/): gdzie stoją, które
  regiony obsługują i z jaką mocą nadają.
- **Nie wpuszczaj floodów.** Na stronie
  [Jak uodpornić siatkę](/guides/resilient/) dowiesz się, jak rozpoznać flood
  i które ustawienie go zatrzymuje.

## Źródła {#sources}

- Opis poleceń MeshCore 1.19.0:
  [mostek, regiony i limity skoków](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- 869.40 do 869.65 MHz: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
  załącznik 1, pasmo h1.7. Zobacz [limity prawne](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  punkt 4.3.2.2: najwyżej 20 dBm (100 mW) e.i.r.p. Sprawdzono 15 grudnia 2026.
