---
title: Web flasher nie działa
lead: Przeglądarka nie widzi twojej płytki albo wgrywanie zatrzymuje się w połowie. Sprawdź przeglądarkę, kabel i tryb pracy płytki.
description: Web flasher MeshCore nie działa? Użyj Chrome, Edge lub Opery, kabla do transmisji danych i właściwego portu. Płytkę nRF52 przełącz w tryb DFU, a na Linuksie nadaj sobie dostęp do portu szeregowego. Sprawdzone z firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '18c721ad'
  seeded: '2026-12-18'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

Ta strona opisuje firmware MeshCore 1.19.0 i flasher dostępny w tym serwisie.

## 1. Użyj Chrome, Edge lub Opery {#browser}

[Flasher](/firmware/flasher/) łączy się z płytką przez obsługę portu
szeregowego w przeglądarce. Otwórz go w Chrome, Edge lub Operze na komputerze.

## 2. Użyj kabla do transmisji danych {#cable}

Niektóre kable USB służą tylko do ładowania. Z takim kablem płytka dostaje
zasilanie, ale przeglądarka jej nie widzi. Spróbuj innego kabla i podłącz
płytkę bezpośrednio do komputera, bez huba.

## 3. Wybierz właściwy port {#port}

Gdy przeglądarka zapyta o port, odłącz płytkę i sprawdź, która pozycja
zniknie. To twoja płytka.

## 4. Przełącz płytkę nRF52 w tryb DFU {#dfu}

Płytki z układem nRF52, na przykład RAK i Seeed T1000-E, przyjmują nowy
firmware w trybie DFU. Na [flasher.meshcore.io](https://flasher.meshcore.io)
najpierw naciśnij `Enter DFU mode`, a potem wgraj firmware. Możesz też
skopiować plik UF2 z [flashera](/firmware/flasher/) na dysk, który płytka
pokazuje w trybie DFU.

## 5. Na Linuksie nadaj sobie dostęp do portu {#linux}

Na Linuksie flasher może zgłosić błąd `Failed to open serial port`. Twój
użytkownik potrzebuje dostępu do portu:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Płytki, które łączą się przez własny port USB układu, na przykład Heltec V4,
widać natomiast jako `/dev/ttyACM0`. Wpisz tę nazwę w poleceniu. Aby znaleźć
swoją, uruchom `ls /dev/ttyACM* /dev/ttyUSB*` z podłączoną płytką, a potem
jeszcze raz bez niej. Nazwa, która zniknie, należy do twojej płytki.

Możesz też dodać się do grupy `dialout` i zalogować ponownie.

## 6. Wgrywanie się udało, ale płytka nie startuje {#erase}

Na [flasher.meshcore.io](https://flasher.meshcore.io) naciśnij `Erase Flash`,
a potem wgraj firmware jeszcze raz. To usuwa też klucz węzła i kontakty.

**Nadal nie działa?** Zapytaj [lokalną grupę](/community/) albo zajrzyj do
innych [problemów](/support/).
