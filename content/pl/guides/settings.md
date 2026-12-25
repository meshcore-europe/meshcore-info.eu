---
title: Zalecane ustawienia
layout: settings
lead: Preset radiowy używany w twojej okolicy i ustawienia, które zmienili twoi sąsiedzi. Wybierz kraj, ustaw preset i skopiuj polecenia.
description: Preset radiowy MeshCore dla każdego obszaru w Europie, jego regiony oraz ustawienia przekaźnika i companion zmienione przez lokalne grupy, wraz z komendami.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Każdy z obszarów poniżej używa własnego presetu radiowego albo zmienia kilka
domyślnych ustawień MeshCore. Wszystko, czego tu nie wymieniono, zostaje przy
wartości domyślnej. Zmieniasz więc tylko to, co zmienił twój obszar. Przekaźnik
przekazuje dalej wiadomości wszystkich użytkowników. Companion to węzeł, z którego wysyłasz
wiadomości: sparowany z telefonem lub laptopem przez Bluetooth lub USB albo
wyposażony we własny ekran.

[Przewodnik po przekaźniku](/repeater-guide/#config) pokazuje, jak dostać się do
wiersza poleceń twojego przekaźnika. W [konsoli szeregowej](/firmware/console/) na tej
stronie wpisujesz polecenia samodzielnie. Pod każdym obszarem możesz też wysłać jego
ustawienia przez USB. Sprawdź również [limity prawne](/repeater-guide/#legal)
w paśmie 868 MHz.

**Masz tylko węzeł companion?** Wtedy potrzebujesz z tej strony 2 rzeczy: presetu swojej okolicy i jej regionu, jeśli go używa. Reszta jest dla osób, które prowadzą przekaźnik.

## Ograniczaj ruch {#traffic}

Te ustawienia dotyczą każdego obszaru. Każdy przekaźnik nadaje dalej każdą
wiadomość flood, którą odbierze. Jedna twoja wiadomość kosztuje jedną transmisję
i jeszcze po jednej za każdy przekaźnik, który ją odbierze. Przy limicie duty
cycle 10% przekaźnik może nadawać przez 360 sekund na godzinę. Krótka wiadomość
na kanale zajmuje około 0,5 sekundy w presecie EU/UK (Narrow) i 0,23 sekundy
w presecie SF7, takim jak Netherlands. Przekaźnik może więc nadać dalej około
650 lub 1500 takich wiadomości na godzinę. Wszyscy wokół niego dzielą tę pulę.
Wiadomość, która dociera dalej, niż trzeba, zużywa część tej puli.

**Wysyłaj do najmniejszego regionu, który dociera do osób, do których piszesz.**
Regiony zawierają się jeden w drugim: kraj, województwo, lokalna grupa. Każdy
ma własny kod, na przykład `nl`, `nl-ov` i `nl-ov-zwo`. Wiadomość dla
`nl-ov-zwo` zostaje u przekaźników tej grupy. Przekaźnik przekazuje dalej
tylko regiony, które sam ma. Jeśli ma `nl`, nie przekaże przez to `nl-ov`.
Dodaj każdy przekaźnik do każdego regionu, który obsługuje, i tylko do nich.
Twoja [lokalna grupa](/community/) wie, które to są.

**Przy granicy uzgodnij regiony z sąsiadami.** Przekaźnik blisko innego
kraju może obsługiwać też region tego kraju, na przykład `fr` po niemieckiej stronie
Renu. Wtedy przekazuje wiadomości dla tego regionu przez granicę. Najpierw
uzgodnij to z grupą po drugiej stronie.

**Ogranicz to, co twój przekaźnik puszcza dalej.** Te ustawienia zatrzymują
blisko domu ruch, który nie musi docierać daleko:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: ogłoszenia, którymi węzeł zgłasza się w siatce,
  przechodzą najwyżej 3 skoki.
- `flood.max.unscoped 1`: wiadomość bez regionu przechodzi najwyżej przez
  jeden przekaźnik.

**Zobacz, ile kosztują ogłoszenia.** W siatce w Montrealu ponad 1 na 6 pakietów
było ogłoszeniem: 188 927 z 1 051 112 w ciągu 30 dni, według stanu na 20 września 2026.
Jej operatorzy zalecają teraz
[mniej ogłoszeń i niższy limit skoków](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/).
Te wartości dotyczą Montrealu. Jeśli w twojej okolicy zmieniono te ustawienia, tamtejsze
wartości znajdziesz na liście poniżej.

## Szybszy preset czy mniejszy ruch? {#faster}

W zatłoczonej siatce pakiety się zderzają, a wiadomości giną. Niektóre grupy
przechodzą wtedy na szybszy preset. Niższy współczynnik rozpraszania (SF) wysyła
każdy pakiet w krótszym czasie, ale nie sięga aż tak daleko.

Holenderska społeczność zmierzyła to od 6 do 8 marca 2026 na 138 parach węzłów
należących do 24 operatorów. Ich
[raport z testu SF](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) wykazał:

- Na tych samych parach 33,5% śladów dotarło na drugi koniec przy SF8, 59,6% przy
  SF7 i 51,5% przy SF6.
- Według szacunków raportu SF7 słyszy o 3 dB gorzej niż SF8.
- Główną przyczyną nieudanych śladów był tłok w eterze. Współczynnik rozpraszania
  był na drugim miejscu.

W tej siatce krótsze pakiety nadrobiły te 3 dB. Holandia używa teraz SF7, a [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) opisuje te ustawienia krok po kroku.

W październiku 2025 Portugalia wybrała SF7 dla pasma 868 MHz. Jej
[analiza](https://www.meshcore.pt/en/docs/articles/estudo868) wylicza, ile
czasu zajmuje każdy pakiet.
[Kolejny artykuł](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
pokazuje, dlaczego wąski kanał na 869.618 MHz nie koliduje z LoRaWAN, siecią,
z której korzysta wiele czujników.

Grupy z Hamburga i Kilonii przetestowały SF7 14 listopada 2026, a MeshCore
Analyzer wykonał pomiary. Obserwatory, które przeszły na SF7, krócej odbierały.
Odsetek połączeń, które się utrzymały, mieścił się w rozrzucie zwykłych dni.
[Wyniki](https://meshcore-analyzer.eu/#sf7-hamburg-results) są po niemiecku.
Operatorzy przekaźników HanseMesh zagłosowali potem 16 do 2 za SF7. Hamburg
i okolice
[korzystają z niego od 6 grudnia 2026](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Najpierw spróbuj ograniczyć ruch.** Ustawienia z sekcji
[Ograniczaj ruch](#traffic) nie zmniejszają zasięgu. Na nowy preset przejdź
jednocześnie ze wszystkimi węzłami w okolicy: węzeł słyszy tylko węzły na własnym presecie.
Uzgodnij to ze swoją [lokalną grupą](/community/).
