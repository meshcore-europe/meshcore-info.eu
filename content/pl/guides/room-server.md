---
title: Uruchom room server
lead: Room server to tablica ogłoszeń dla twojej okolicy. Kto był poza zasięgiem, loguje się później i dostaje wpisy, które go ominęły.
description: 'Uruchom room server MeshCore: wgraj firmware, ustaw preset, nazwę i hasła, postaw go w zasięgu siatki i zaloguj się z aplikacji. Sprawdzone z firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'e6b089dc'
  seeded: '2026-12-12'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', 'd5a2ba81', 'a2cac539', 'd9f101ec', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '7e664843', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'ab1e7d03', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Ta strona opisuje firmware MeshCore 1.19.0.

Wiadomość na kanale trafia tylko do osób, które są w tej chwili w zasięgu.
Room server przechowuje wpisy. Gdy się zalogujesz, wyśle ci te, które cię
ominęły, maksymalnie 32 ostatnie. Lokalna grupa używa go do ogłoszeń i notatek
ze spotkań.

## Co warto wiedzieć na początku {#limits}

- **Wpisy trzyma tylko w pamięci.** Restart lub brak prądu je kasuje.
  Zapewnij mu stałe zasilanie.
- **Nie przekazuje wiadomości dalej.** Do tego postaw [przekaźnik](/repeater-guide/)
  na osobnej płytce.
- **Wpis mieści maksymalnie 151 bajtów**, trochę mniej niż SMS.

## 1. Wgraj firmware {#flash}

Pasuje każda płytka ze [strony urządzeń](/devices/), przy której widnieje room
server. Otwórz [flasher](/firmware/flasher/), wybierz swoją płytkę i wskaż
**Room server**.

Firmware MeshCore działa na płytkach LoRa, a nie na komputerze Raspberry Pi.
W kodzie źródłowym jest wersja room servera dla Raspberry Pi Pico W, małej
płytki z mikrokontrolerem.

## 2. Skonfiguruj go przez USB {#setup}

Zostaw płytkę podłączoną kablem USB. Otwórz [konsolę szeregową](/firmware/console/)
w Chrome lub Edge i wpisz te polecenia:

| Co | Polecenie |
| --- | --- |
| Preset twojej okolicy | `set radio <freq>,<bw>,<sf>,<cr>` |
| Jego nazwa | `set name <name>` |
| Hasło administratora | `password <new password>` |
| Hasło dostępu | `set guest.password <password>` |
| Jego pozycja, opcjonalnie | `set lat <lat>` i `set lon <lon>` |
| Restart | `reboot` |

W [Zalecanych ustawieniach](/guides/settings/) znajdziesz wartości presetu dla każdej okolicy.
Bez właściwego presetu room server nie słyszy sieci mesh.

**Zmień hasło administratora.** Na początku brzmi `password`, a każdy, kto się nim
zaloguje, zostaje administratorem. Od wersji 1.19 musi się różnić od hasła
dostępu.

**Wybierz hasło dostępu.** Większość buildów zaczyna od `hello`; `get
guest.password` pokaże twoje. Każdy, kto je zna, może czytać i pisać. Podaj je
osobom, które chcesz mieć w pokoju.

**Pozwól innym czytać bez hasła**, jeśli chcesz: po `set allow.read.only on`
każdy może wejść i czytać, ale nie pisać. Domyślnie jest to wyłączone, a wtedy błędne hasło
nie dostaje odpowiedzi.

## 3. Postaw go {#place}

Postaw go tam, gdzie usłyszy go przekaźnik siatki. Co 47 godzin wysyła
ogłoszenie flood, więc inni mogą go dodać. Po ustawieniu wpisz raz `advert`,
żeby nikt nie musiał czekać tak długo.

## 4. Zaloguj się z aplikacji {#login}

1. Znajdź room server w swoich kontaktach. Pojawi się, gdy dotrze do ciebie
   jego ogłoszenie.
2. Otwórz go i zaloguj się hasłem dostępu.
3. Wpisy, które cię ominęły, przychodzą jeden po drugim. Wpis piszesz jak
   wiadomość na czacie.

Hasło administratora daje ci też dostęp do ustawień. Wtedy zarządzasz nim
przez radio, tymi samymi poleceniami co przez USB. Niektóre polecenia działają
tylko przez USB, na przykład `set freq` i `erase`.

Poleceniem `room.post <text>` publikujesz wiadomość w imieniu samego room
servera, na przykład ogłoszenie.

Wszystkie polecenia, z opisem działania i wartością domyślną, znajdziesz w
[poleceniach CLI](/guides/cli/).
