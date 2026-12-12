---
title: Wyślij wiadomość prywatną
lead: 'Otwórz kontakt i napisz. Tylko ta osoba przeczyta wiadomość: jest szyfrowana end-to-end, a aplikacja pokazuje, kiedy dotarła.'
description: 'Wyślij prywatną (bezpośrednią) wiadomość w MeshCore: otwórz kontakt i napisz, sprawdź, kiedy dotarła, i co zrobić, gdy nie dociera. Sprawdzone z firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '84f28bf0'
  seeded: '2026-12-12'
  fields: {title: '06d6ad69', lead: '9694b25d', description: 'e8dd93f7'}
  sections: ['4540cad4', 'd3d493b0', '8bcdfc98', 'c26b7b75']
  blocks: ['587fe5be', 'e469a54c', '793b71d0', 'cdc84c48', '954af594', '32fca9b3', 'ddd00071', '35ba6c14', '71af397b', '0bc49614', '0dcfcae6']
---

Ta strona opisuje firmware MeshCore 1.19.0. Nazwy menu mogą się trochę
różnić w zależności od wersji aplikacji.

Wiadomość prywatna (inaczej bezpośrednia) trafia do jednego kontaktu.
Wiadomość na kanale trafia do wszystkich, którzy mają ten kanał.

## Wysyłanie {#send}

1. Musisz mieć tę osobę w kontaktach, a ona ciebie. Zobacz
   [dodawanie kontaktu](/support/add-contact/).
2. Otwórz kontakt w aplikacji i wpisz wiadomość.
3. Wyślij ją. Aplikacja oznacza ją, gdy druga strona potwierdzi odbiór.

Przeczyta ją tylko ten kontakt: wiadomość jest szyfrowana end-to-end.
Przekaźniki po drodze przekazują ją dalej, ale jej nie czytają.

## Jak wiadomość znajduje drogę {#route}

Twoja pierwsza wiadomość do kontaktu idzie trybem flood: każdy przekaźnik,
który ją usłyszy, przekazuje ją dalej. W potwierdzeniu wraca trasa, którą
przeszła wiadomość. Kolejne wiadomości idą tą trasą i nadają
tylko przekaźniki, które na niej leżą.

Gdy trasa się zerwie, aplikacja wysyła wiadomość ponownie. Domyślnie ostatnią
próbę wysyła trybem flood. Nowa trasa zastępuje wtedy starą. Trasę do tego
kontaktu możesz też samodzielnie zresetować w aplikacji.

## Wiadomość nie dociera {#fails}

Jeśli wiadomość nie ma potwierdzenia, nie dotarła do drugiej strony albo
potwierdzenie zgubiło się w drodze powrotnej. Przyczyny, od najbardziej
prawdopodobnej, znajdziesz w artykule
[wiadomości nie docierają](/support/messages/#direct).

Dalej: [połączenie z przekaźnikiem](/support/reach-repeater/).
