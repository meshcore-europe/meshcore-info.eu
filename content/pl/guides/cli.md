---
title: Polecenia CLI
layout: cli
lead: Każde polecenie dla twojego przekaźnika, room servera, czujnika lub companiona, pogrupowane według tego, co chcesz zrobić. Przeczytaj, co robi i od jakiej wartości startuje, wpisz własną i skopiuj je.
description: 'Każda komenda firmware MeshCore 1.19.0 dla przekaźników, room serverów, czujników i companionów, pogrupowana według zadania: co robi, z jaką wartością startuje firmware i które węzły ją mają.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b746e6d8'
  seeded: '2026-12-12'
  fields: {title: 'a13cc6cb', lead: 'ee254060', description: '5a6ce316'}
  sections: ['b746e6d8']
  blocks: ['0107ac0c', '66c83d82', '25f92f81', 'f28cf8b4']
---

Opisane tu polecenia dotyczą firmware MeshCore 1.19.0 i pochodzą z jego kodu źródłowego. Przy poleceniu dodanym w nowszej wersji podajemy wersję, której wymaga. Przekaźnik przesyła wiadomości dalej, room server przechowuje posty grupy, a czujnik wysyła odczyty. Room servery, czujniki i companiony mają wiele wspólnych poleceń. Przy każdym poleceniu widzisz, które węzły je mają. „Który węzeł?” pokazuje tylko polecenia dla twojego węzła.

Na przekaźniku, room serverze lub czujniku wpisujesz polecenia przez USB z komputera, na przykład w [konsoli szeregowej](/firmware/console/) na tej stronie. Aplikacja MeshCore wysyła je przez siatkę.
[Poradnik o przekaźniku](/repeater-guide/#config) opisuje oba sposoby.

Od wersji 1.18 companion (węzeł, z którego piszesz, sparowany z telefonem lub laptopem albo
mający własny ekran) też ma wiersz
poleceń. Otwórz Command Line w ustawieniach aplikacji MeshCore w wersji 1.50 lub
nowszej. Kontakt z uprawnieniem Remote CLI może przez siatkę wysłać twojemu companionowi te
same polecenia. Dotyczy to także poleceń Wi-Fi i PIN.

Wartość początkowa przy poleceniu to wartość przekaźnika. Room server, czujnik lub
companion może mieć inną wartość początkową. Polecenie, które ma tylko companion, podaje jego własną wartość.
