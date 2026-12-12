---
title: Twojego węzła nie ma na mapie
lead: Twój węzeł działa, ale nie widać go na mapie. Każda mapa dowiaduje się o węzłach na swój sposób. Najpierw sprawdź więc, na którą mapę patrzysz.
description: Twojego węzła MeshCore nie ma na mapie? Na mapę MeshCore musisz dodać węzeł sam. W MeshCore Analyzer obserwator musi usłyszeć jego ogłoszenie. Obie mapy potrzebują lokalizacji. Sprawdzone z firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'c9c05714'
  seeded: '2026-12-12'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', '4bcffc69', '91dcd131']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'a13b20c9', 'd4541e59', 'ee0db989', '60cf70ad', '9f6efd17']
---

Ta strona opisuje firmware MeshCore 1.19.0. Na [stronie z mapami](/map/) znajdziesz
mapy dla Europy i dla poszczególnych krajów.

## Mapa MeshCore {#meshcore-map}

Na [mapie MeshCore](https://map.meshcore.io) są tylko węzły, które dodał ich właściciel.
Nic nie pojawia się tam samo.

- **Twój companion:** w aplikacji otwórz menu w prawym górnym rogu, potem
  `Internet Map` i wybierz `Add me to the Map`.
- **Twój przekaźnik lub room server:** na liście kontaktów otwórz menu obok
  niego, potem `Share` i wybierz `Upload to Internet Map`.

Tym samym companionem usuniesz je z mapy.

## MeshCore Analyzer i inne mapy na żywo {#live}

Mapa na żywo pokazuje węzeł, gdy obserwator usłyszy jego ogłoszenie. Obserwator
to przekaźnik, który przez MQTT zgłasza to, co słyszy.

- **Wyślij ogłoszenie.** Domyślnie przekaźnik wysyła ogłoszenie flood tylko co 47
  godzin. Gdy postawisz nowy przekaźnik, wyślij raz `advert` po zdalnym
  zalogowaniu lub przez USB. Wtedy mapa dowie się o nim od razu.
- **Obserwator musi go usłyszeć.** Jeśli w pobliżu nie ma obserwatora, twoje
  ogłoszenia nigdy nie trafią na mapę. Na stronie [Sieć](/network/) zobaczysz,
  gdzie są obserwatorzy. W poradniku [MQTT na twoim obserwatorze](/guides/mqtt/)
  dowiesz się, jak zrobić obserwatora z własnego przekaźnika.

## Każda mapa potrzebuje lokalizacji {#location}

Węzeł bez lokalizacji nie ma miejsca na żadnej mapie. W companionie ustawiasz
ją w aplikacji. W przekaźniku lub room serverze ustawiasz ją poleceniami:

```
set lat 52.0907
set lon 5.1214
```

Podaj szerokość i długość geograficzną miejsca, w którym stoi przekaźnik, a nie twojego domu.

**Nadal masz problem?** Zapytaj swoją [lokalną grupę](/community/) albo przejrzyj inne
[problemy](/support/).
