---
title: Zmień swój klucz
lead: Twój klucz publiczny to tożsamość twojego węzła. Nadaj przekaźnikowi klucz z wolnym prefiksem albo przenieś klucz swojego companiona na nową płytkę.
description: 'Zmiana klucza publicznego węzła MeshCore: ustaw nowy klucz na przekaźniku przez USB albo zaimportuj klucz do companiona w aplikacji. Do tego: co się zmienia dla twoich kontaktów. Sprawdzone z firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-12'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

Ta strona opisuje firmware MeshCore 1.19.0. Nazwy menu mogą się nieco różnić
w zależności od wersji aplikacji.

Każdy węzeł ma klucz prywatny i klucz publiczny. Oba powstają losowo przy
pierwszym wgraniu firmware. Klucz publiczny to tożsamość węzła: kontakty
rozpoznają go po tym kluczu. Ścieżka wskazuje przekaźnik po pierwszych
bajtach klucza, czyli po *prefiksie*.

**Z nowym kluczem jesteś dla wszystkich nowym węzłem.** Kontakty, które znały
stary klucz, nie dotrą już do ciebie. Wyślij potem ogłoszenie flood, żeby
mogły dodać cię ponownie.

## Utwórz klucz {#make}

W [generatorze kluczy](/guides/keygen/) tworzysz klucz w przeglądarce, z
wybranym przez siebie prefiksem. Wybierz taki, którego nie używa żaden
przekaźnik w twojej okolicy.

## Na przekaźniku lub room serverze {#repeater}

Przez USB, w [konsoli szeregowej](/firmware/console/):

1. `get prv.key` wyświetla obecny klucz prywatny. Zapisz go w bezpiecznym miejscu.
2. `set prv.key <key>` ustawia nowy klucz.
3. `reboot` uruchamia węzeł ponownie i nowy klucz zaczyna działać.

## Na companionie {#companion}

Zanim cokolwiek zmienisz, wyeksportuj w aplikacji klucz prywatny swojego
companiona. Potem zaimportuj nowy klucz w ustawieniach aplikacji.

W ten sam sposób przeniesiesz swoją tożsamość na nową płytkę: wyeksportuj
klucz ze starego companiona i zaimportuj go na nowym. Twoje kontakty dotrą
wtedy do ciebie tak jak wcześniej.

## Chroń swój klucz {#safe}

Każdy, kto ma twój klucz prywatny, może wysyłać wiadomości jako ty. Nie
udostępniaj go nikomu i nie pokazuj go na zrzutach ekranu.
