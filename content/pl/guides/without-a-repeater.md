---
title: Wiadomości w grupie bez przekaźnika
lead: Na szlaku, na łodzi czy na polu festiwalowym żaden przekaźnik może do ciebie nie sięgać. Twoje węzły i tak słyszą się nawzajem w bezpośrednim zasięgu, a przekaźnik, który zabierzesz ze sobą, zwiększy ten zasięg.
description: 'Korzystaj z MeshCore w grupie tam, gdzie nie sięga żaden przekaźnik: wysyłaj wiadomości w bezpośrednim zasięgu, zabierz własny przekaźnik albo użyj Repeat Mode na 869.495 MHz. Sprawdzone z firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-12'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Ta strona opisuje firmware MeshCore 1.19.0.

## W bezpośrednim zasięgu {#direct}

Companiony, czyli węzły, z których wysyłasz wiadomości, słyszą się bez
przekaźnika, gdy są w bezpośrednim zasięgu. Nie potrzebujesz niczego więcej.

- Ustaw u wszystkich ten sam preset.
- Do wiadomości prywatnych obie osoby muszą mieć się nawzajem w kontaktach.
  Wyślij ogłoszenie. W zasięgu wystarczy ogłoszenie z zerową liczbą skoków.
- Dla całej grupy użyj kanału prywatnego ze wspólnym kluczem albo kanału
  z hashtagiem.

Ściany, wzgórza i ludzkie ciała skracają zasięg.

## Zabierz przekaźnik {#repeater}

Przekaźnik to węzeł, który przekazuje wiadomości dalej. Własny przekaźnik to
najlepszy sposób, żeby sięgnąć dalej. Wgraj na płytkę firmware przekaźnika we
[flasherze](/firmware/flasher/). Potem ustaw na nim swój preset, nazwę i nowe
hasło administratora. Kolejne kroki znajdziesz w
[przewodniku po przekaźnikach](/repeater-guide/#config).

Umieść go jak najwyżej: na maszcie namiotu, na maszcie antenowym albo na
wzgórzu. Zasilisz go z power banku albo z akumulatora.

Twoje własne węzły zachowują zwykłe ustawienia. Gdy w pobliżu znajdzie się
któryś z przekaźników siatki, znów jesteś w siatce.

- **Region.** Nowy przekaźnik przekazuje wiadomości bez regionu. Czy czyjaś
  aplikacja wysyła z regionem, jako region domyślny albo na kanale? Dodaj ten
  region do przekaźnika albo usuń go w aplikacji.
- **Czas nadawania.** Wpisz `set dutycycle 10`. Przekaźnik domyślnie ma 50%,
  a w Europie limit w tym paśmie wynosi 10%.

Gdy przekaźnik się przemieszcza, trasy poznane przez twoje węzły przestają
działać. Zresetuj w aplikacji ścieżkę do kontaktu albo użyj kanału.

[Room server](/guides/room-server/) przechowuje ostatnie 32 wpisy dla osób,
które były poza zasięgiem. Domyślnie nie przekazuje wiadomości dalej.

## Repeat Mode {#repeat-mode}

Gdy włączysz Repeat Mode, companion też przekazuje wiadomości dalej. Ta
funkcja istnieje od firmware 1.13. Działa tylko na 3 częstotliwościach:
433.000, 869.495 i 918.000 MHz. W Europie pasuje tylko 869.495 MHz. 433.000
leży tuż poniżej pasma nielicencjonowanego, a 918 ma w dużej części Europy
bardzo restrykcyjny limit.

Ze względu na ograniczenia traktuj ją jako ostateczność:

- **Wychodzisz z siatki.** Żaden europejski preset nie używa 869.495 MHz.
  Wszyscy w grupie ustawiają te same 4 parametry radia, a potem wracają
  do poprzednich.
- **Użyj szerokości pasma 62.5 albo 125 kHz.** 250 kHz wychodzi poza
  krawędź pasma, które obejmuje zakres od 869.4 do 869.65 MHz.
- **Co najmniej jeden węzeł ma włączony Repeat Mode.**
- **Niech grupa będzie mała.** Firmware nie ogranicza, jak daleko przekazywana
  jest wiadomość.
- **Wysyłaj mało.** Limit prawny to 10% czasu, a companion nie zatrzyma cię
  przed 50%.

## Przetestuj w domu {#test}

Skonfiguruj wszystko przed wyjazdem. Odejdź od pozostałych i sprawdź, gdzie
wiadomości przestają docierać. Naładuj każdy węzeł i spakuj zapasowy
akumulator.

## Sytuacje awaryjne {#emergencies}

Nie licz na MeshCore przy wzywaniu pomocy: w zasięgu może nie być nikogo,
a nikt nie ma obowiązku nasłuchiwać. W górach noś osobisty nadajnik
lokalizacyjny (PLB). Na morzu noś PLB i radio VHF.
