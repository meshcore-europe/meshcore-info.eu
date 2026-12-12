---
title: Mapy zasięgu
layout: map
lead: Zobacz, dokąd sięga siatka, gdzie są węzły i jak wędrują wiadomości. Te mapy prowadzą społeczności z całej Europy.
description: 'Mapy MeshCore na żywo, mapy zasięgu i analizatory pakietów dla Europy i poszczególnych krajów: zobacz węzły w pobliżu i dokąd sięga siatka.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6063c41f'
  seeded: '2026-12-12'
  fields: {title: '4b9f20a0', lead: 'fedb89bb', description: '1221974d'}
  sections: ['6063c41f']
  blocks: ['dd5f039e', '9d4a2ad8', '763fc710', '290333c4', '9fef7e16']
---

Węzeł pojawia się na tych mapach, gdy opublikuje go właściciel albo gdy usłyszy go
*obserwator*: węzeł, który przekazuje to, co słyszy, przez MQTT. Dlatego żadna mapa
nie jest kompletna. Analizatory pokazują ruch, który odbierają ich obserwatorzy: pakiety,
trasy i aktywność na kanałach. Wiadomości prywatne pozostają zaszyfrowane, więc żaden analizator
nie pokazuje ich treści.

Węzeł widnieje na mapie tam, gdzie umieścił go właściciel. To miejsce może być błędne
albo nieaktualne. Wiadomość flood wędruje naraz kilkoma ścieżkami. Trasa na mapie to ścieżka
kopii, która dotarła pierwsza. Pozostałych nikt nie zapisuje.

Trasa na mapie wydaje się mało prawdopodobna? Sprawdź 2 jej węzły funkcją Line of Sight
w aplikacji MeshCore. [Przewodnik po przekaźnikach](/repeater-guide/#check-site) pokazuje, jak to zrobić.

Te mapy potrzebują internetu, a siatka nie. Dlaczego tak jest, wyjaśnia strona [Sieć](/network/).

Masz przekaźnik, czyli węzeł, który przekazuje wiadomości dalej? Ustaw jego pozycję poleceniami `set lat` i `set lon`, a mapy
będą mogły go umieścić. Jak to zrobić, pokazuje [poradnik o przekaźnikach](/repeater-guide/#config).
