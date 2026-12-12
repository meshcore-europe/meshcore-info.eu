---
title: Dodaj kontakt
lead: Ktoś pojawia się w twoich kontaktach, gdy dotrze do ciebie jego ogłoszenie albo gdy zeskanujesz jego kod QR. Wyślij własne ogłoszenie, żeby ta osoba też mogła cię dodać.
description: 'Dodaj kontakt w MeshCore: z ogłoszenia, przez kod QR albo przez udostępnienie własnego. Dlaczego kontakt się nie pojawia i co sprawdzić. Sprawdzone z firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a6680321'
  seeded: '2026-12-12'
  fields: {title: '19897b38', lead: 'b431f4ef', description: '638a823a'}
  sections: ['90c1a352', '8635be24', '8995ae97', '4bdc06a8']
  blocks: ['587fe5be', '14b64bee', '7a1ae2af', 'b16cb6c3', '7c4ea8c6', '81626d1e', '5be82a10', '45f62a9d', '26a1a8d1', 'ba0b41c3', 'df418aff', '1f643418']
---

Ta strona opisuje firmware MeshCore 1.19.0. Nazwy menu mogą się trochę różnić
w zależności od wersji aplikacji.

Kontakt to węzeł, który zna twój companion: osoba, przekaźnik albo room
server. Żeby wysyłać sobie wiadomości prywatne, musicie mieć się nawzajem w kontaktach.

## Z ogłoszenia {#advert}

*Ogłoszenie* to krótki pakiet, w którym węzeł podaje swoją nazwę i klucz.

1. Poproś drugą osobę, żeby wysłała ze swojej aplikacji ogłoszenie flood.
2. Jej nazwa pojawi się w twoich kontaktach, gdy ogłoszenie do ciebie dotrze.
3. Sam też wyślij ogłoszenie flood, żeby ta osoba dostała twoje dane.

Ogłoszenie flood przechodzi przez przekaźniki. Ogłoszenie z zerową liczbą skoków
dociera tylko do radiostacji, które słyszą cię bezpośrednio.

**Twój companion sam dodaje nowe węzły**, chyba że to wyłączyłeś.
W ustawieniach aplikacji widzisz, jakie rodzaje węzłów dodaje: osoby, przekaźniki,
room servery, czujniki. Gdy ta opcja jest wyłączona, sam dodajesz węzeł z listy
odebranych ogłoszeń.

## Przez kod QR {#qr}

Otwórz w aplikacji swój własny kontakt i pokaż jego kod QR. Druga osoba go skanuje
i jesteś w jej kontaktach. Działa to bez radia, na przykład
na [spotkaniu](/meetings/).

## Kontakt się nie pojawia {#missing}

- **Ogłoszenie tej osoby do ciebie nie dotarło.** Bez przekaźnika w zasięgu słyszysz
  tylko radiostacje w pobliżu. Zobacz [brak węzłów lub kontaktów](/support/no-nodes/).
- **Twoja lista kontaktów jest pełna.** Aplikacja może zastąpić najstarszy kontakt
  spoza ulubionych. Usuń kontakty, których już nie używasz.

Dalej: [wyślij wiadomość prywatną](/support/private-message/).
