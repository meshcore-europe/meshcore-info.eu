---
title: Konsola szeregowa
layout: console
lead: Wpisuj polecenia dla swojego przekaźnika w przeglądarce, przez USB.
description: Skonfiguruj przekaźnik, room server albo czujnik MeshCore przez USB w Chrome, Edge lub Operze. Konsola szeregowa działa w przeglądarce i niczego nie musisz instalować.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6f9b21c4'
  seeded: '2026-12-25'
  fields: {title: '4e3c41fa', lead: 'f0d52063', description: '5d53ba06'}
  sections: ['6f9b21c4']
  blocks: ['dc8e6e10', '81b697e3']
---

Przekaźnik przekazuje wiadomości dalej, room server przechowuje wpisy grupy, a czujnik zgłasza odczyty. Nie mają aplikacji, więc konfigurujesz je, wpisując polecenia przez USB. Podłącz węzeł do komputera, otwórz tę stronę w przeglądarce Chrome, Edge lub Opera na komputerze i wybierz port swojego węzła. Konsola najpierw wysyła `get role` i `ver`, żeby wiedzieć, czym jest twój węzeł. Oba tylko odczytują. Potem pokazuje, co mówi twój węzeł; wpisz polecenie, na przykład `get name`, i naciśnij Enter. Podczas pisania podpowiada polecenia, które twój węzeł rozumie, a Tab wstawia pierwsze z nich.

Companion, czyli węzeł, z którego wysyłasz wiadomości, łączy się natomiast przez USB z aplikacją. Jego wiersz poleceń znajdziesz w
aplikacji MeshCore w wersji 1.50 lub nowszej.
