---
title: Utwórz prywatny kanał
lead: Prywatny kanał to czat grupowy dla osób, które sam wybierasz. Tworzysz go w aplikacji i przekazujesz tym osobom jego klucz. Tylko one mogą go czytać.
description: 'Prywatny kanał MeshCore: utwórz go w aplikacji, udostępnij klucz jako kod QR, dodaj kanał od kogoś innego i sprawdź, co inni nadal o nim widzą. Sprawdzone z firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '80089642'
  seeded: '2026-12-18'
  fields: {title: '27d3172f', lead: '593be167', description: '7ef445ed'}
  sections: ['f9c5a859', 'a9ae9c5d', '193dbeb7', '9216f733', 'd3100a03']
  blocks: ['587fe5be', '7ddf7c87', 'ccc2006b', '9f0f565b', '03a12842', 'abb2ee55', '1ee8d724', '828ca75b', '531d0f68', '0c0e598e', '092d9e7e', 'cc9a15dc', '1b5d9d77', 'ba483815', '4620754d', 'e1173402', '00e62ccd', '3a8ed65e', '608facbe', '0dcfcae6']
---

Ta strona opisuje firmware MeshCore 1.19.0. Nazwy menu mogą się nieco różnić
w zależności od wersji aplikacji.

Kanał to nazwa i klucz. Kanał Public i kanały z hashtagiem, takie jak
`#utrecht`, mają klucz, który może znać każdy. Prywatny kanał dostaje losowy
klucz. Czytać go mogą tylko osoby, którym ten klucz przekażesz.

## Utwórz kanał {#make}

1. Otwórz kanały w aplikacji i stuknij przycisk dodawania kanału.
2. Wybierz opcję utworzenia prywatnego kanału i nadaj mu nazwę.
3. Aplikacja wygeneruje dla niego losowy klucz. Od razu możesz w nim pisać.

Nazwa to tylko etykieta na twoim własnym węźle. O tym, kto czyta kanał,
decyduje klucz. Dlatego dwa prywatne kanały o tej samej nazwie to nadal dwa
różne kanały.

## Udostępnij klucz {#share}

Otwórz kanał i udostępnij go. Aplikacja pokaże kod QR z nazwą i kluczem.

- **Pokaż kod QR** osobom, które chcesz zaprosić, na przykład na
  [spotkaniu](/meetings/).
- **Wyślij klucz** tylko przez czat, któremu ufasz, albo jako wiadomość
  prywatną przez siatkę. Nigdy nie publikuj go w kanale, czacie grupowym ani na forum.

Każdy, kto ma klucz, może czytać kanał i w nim pisać. Może też przekazać klucz
dalej. Nie da się go odebrać. Jeśli chcesz kogoś wykluczyć, utwórz nowy kanał
i przekaż jego klucz tylko pozostałym osobom.

## Dodaj kanał udostępniony przez kogoś {#add}

1. Otwórz kanały w aplikacji i stuknij przycisk dodawania kanału.
2. Zeskanuj kod QR albo wybierz dołączenie do prywatnego kanału i wpisz nazwę
   oraz klucz.
3. Od tej chwili zobaczysz wiadomości z kanału. Wcześniej wysłanych nie dostaniesz.

Węzeł ma stałą liczbę miejsc na kanały, na większości płytek od 8 do 40. Gdy
wszystkie są zajęte, usuń kanał, którego już nie używasz.

## Kto może go czytać {#who}

Wiadomość mogą przeczytać tylko węzły z kluczem. Przekaźniki przesyłają ją
dalej, nie czytając jej, tak jak [wiadomość prywatną](/support/private-message/).

Co inni nadal widzą i co [obserwatorzy](/network/) przekazują na mapy:

- że wysłano wiadomość w kanale, kiedy i przez które przekaźniki;
- 1-bajtową wskazówkę klucza, o wiele za krótką, by odtworzyć z niej klucz.

Nie widzą nazwy kanału, treści ani autora wiadomości.

W samym kanale nazwa niczego nie dowodzi. Każdy z kluczem może pisać pod
dowolną nazwą. Jeśli coś może powiedzieć tylko jedna osoba, użyj
[wiadomości prywatnej](/support/private-message/).

Wiadomość w kanale zawsze jest wysyłana jako flood, więc zajmuje czas antenowy
w całym obszarze. Pisz krótkie wiadomości.

Dalej: [połącz się z przekaźnikiem](/support/reach-repeater/).
