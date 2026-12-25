---
title: Współtwórz
lead: Tę stronę piszą, sprawdzają i tłumaczą wolontariusze. Zobacz, jak możesz pomóc, z kontem GitHub lub bez niego.
description: Dodaj swoją społeczność, urządzenie lub projekt, sprawdź tłumaczenie albo popraw przewodnik na meshcore-info.eu.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '112aae38'
  seeded: '2026-12-25'
  fields: {title: '97b0c61b', lead: '676d9d91', description: '3bd97cd2'}
  sections: ['6e9d4b61', '8f48f564', '7b37f7d6', 'd4848d5b', 'a0dc19b2', '4b12bb2c', '645c82d3', 'c755b654']
  blocks: ['2f9dd6e8', '44167907', '2c974708', '889ecdf5', 'b020e1a4', 'f54feb97', '2e9d1fdd', 'b2a902ba', 'b15ce10b', 'f2d98f41', '3db6cb63', '27956f26', 'ee2d6e5e', '2e3c2fc0', '693a5d9d', '8aa01985', '96d8689d', 'c67fd14a', 'f92f7e49', '12ddca6c', 'e947e2a9', '526df4bb', 'e0d3559e']
---

Cała zawartość tej strony znajduje się w publicznym
[repozytorium GitHub](https://github.com/meshcore-europe/meshcore-info.eu). Drobne zmiany
zgłaszasz przez formularz na GitHub (issue). Większe zmiany przesyłasz jako pull
request: to propozycja zmian w plikach, którą sprawdza opiekun. Opiekun
sprawdza każdą zmianę, zanim pojawi się na stronie.

Nie masz konta GitHub? Napisz do nas na [Discord](https://discord.meshcore-info.eu/):
o brakującej grupie, błędnej informacji albo tłumaczeniu, które brzmi dziwnie. Dalej
zajmie się tym wolontariusz.

## Dlaczego to robimy {#why}

Tworzymy meshcore-info.eu i [meshcore-analyzer.eu](https://meshcore-analyzer.eu/), bo lubimy tę technikę: radio, anteny i sieć, którą budujesz samodzielnie. I dlatego, że dobrze działająca siatka pomaga każdemu, kto z niej korzysta. Tam, gdzie wiele przekaźników stoi blisko siebie, siatka działa dalej, gdy jeden z nich przestanie działać. Do tego potrzeba ludzi, którzy wiedzą, jakich ustawień używają ich sąsiedzi, i którzy mogą zobaczyć, co robi ich węzeł. Ta strona to wyjaśnia, a analizator to pokazuje. Oba są darmowe, bez reklam, linków do sklepów i śledzenia.

## Dodaj swoją społeczność {#community}

Prowadzisz lokalną grupę MeshCore, do której każdy może dołączyć? Wypełnij
[formularz społeczności](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-community.yml)
i podaj w nim nazwę, obszar oraz publiczne linki. Po dodaniu twoja grupa pojawi się
na stronie [Lokalne grupy](/community/) we wszystkich wersjach językowych.

## Zaproponuj urządzenie lub projekt {#device-project}

Na [stronie urządzeń](/devices/) podajemy specyfikacje z dokumentacji producentów.
Nigdy nie linkujemy tam do sklepów. Sprzęt zaproponujesz przez
[formularz urządzenia](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-device.yml).
Zbudowałeś aplikację, narzędzie, mostek lub projekt sprzętu dla MeshCore z publicznym kodem źródłowym?
Dodaj go przez
[formularz projektu](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-project.yml).

## Sprawdź tłumaczenie {#translate}

Strony w innych językach powstają najpierw jako tłumaczenia maszynowe. Informacja o tym widnieje na
górze strony. Tłumaczenia mają własne repozytorium,
[meshcore-i18n](https://github.com/meshcore-europe/meshcore-i18n), więc
nie musisz dotykać kodu strony. Jeśli dobrze znasz jeden z tych języków,
możesz poprawić tłumaczenie:

1. Otwórz stronę i kliknij „Help improve this translation”. Otworzysz wtedy
   plik na GitHub i zmienisz go w przeglądarce.
2. Popraw sformułowania. Linki, kod, liczby i nazwy, takie jak MeshCore, zostaw
   dokładnie tak, jak są.
3. W bloku `translation` na górze zmień `status: ai` na
   `status: human` i zaproponuj zmianę.

Krótkie teksty, na przykład opis społeczności lub projektu, znajdziesz w
`data/i18n/<language>.json`. Zastąp wpis przetłumaczony maszynowo własnymi słowami,
zapisanymi jako zwykły tekst w cudzysłowie.

Pracujesz z agentem AI? Niech pracuje w
[repozytorium tłumaczeń](https://github.com/meshcore-europe/meshcore-i18n).
Znajdziesz tam instrukcje dla agentów. Agent tłumaczy to, czego brakuje, i pokazuje
ci resztę do sprawdzenia. Jako sprawdzone liczy się tylko to, co przeczytałeś.

Widzisz błędne słowo, ale nie masz czasu go poprawić? Zgłoś je przez
[formularz tłumaczenia](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=translation-bug.yml).

## Popraw przewodnik {#guides}

Przewodniki powstają najpierw po angielsku, a potem je tłumaczymy. Poprawki
i nowe tematy zgłosisz przez
[formularz treści](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=new-content.yml)
albo pull request. Każdy fakt musi mieć źródło: firmware lub dokumentację MeshCore,
urząd regulacyjny, producenta albo opiekuna projektu. Pisz własnymi słowami. Krótki
cytat z podaniem źródła jest w porządku.

[Przewodnik dla współtwórców](https://github.com/meshcore-europe/meshcore-info.eu/blob/main/CONTRIBUTING.md)
wyjaśnia, jak pracować nad stroną na własnym komputerze.

## Stan tłumaczeń {#coverage}

„Reviewed” oznacza tłumaczenie sprawdzone
przez człowieka. „Machine” oznacza tłumaczenie maszynowe, jeszcze niesprawdzone.
„Outdated” oznacza, że tekst angielski zmienił się po powstaniu tłumaczenia.
„Missing” oznacza, że strona nie ma jeszcze tłumaczenia.

{{< coverage >}}

## Podziękowania {#credits}

Strona powstała w [Astro](https://astro.build/). Używa krojów pisma
IBM Plex Sans i IBM Plex Mono na licencji SIL Open Font License. Tłumaczenia
stosują
zasady [kiekr-i18n](https://github.com/marcelverdult/kiekr-i18n) i
korzystają z jego glosariuszy MeshCore. Sam MeshCore powstaje w
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore).

Teksty i tłumaczenia są dostępne na licencji CC BY 4.0, a kod na licencji
MIT.
