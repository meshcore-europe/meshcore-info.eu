---
title: Twój przekaźnik nic nie słyszy
lead: Twój przekaźnik działa, ale na jego liście nie widać żadnego węzła z okolicy. Sprawdź po kolei preset, wzmocnienie odbioru, antenę, poziom szumów i zakłócenia.
description: Przekaźnik MeshCore nic nie słyszy? Sprawdź preset radia, wzmocnione wzmocnienie odbioru, antenę, poziom szumów i zakłócenia w pobliżu jego częstotliwości. Do każdego kroku podajemy polecenia. Sprawdzone z firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-12'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

Ta strona opisuje firmware MeshCore 1.19.0. Polecenia wpisujesz w
[konsoli szeregowej](/firmware/console/) przez USB albo po zdalnym zalogowaniu
z companiona. Każde z nich objaśnia strona [Polecenia CLI](/guides/cli/).

## 1. Sprawdź, co słyszy przekaźnik {#check}

`neighbors` pokazuje przekaźniki, które twój przekaźnik usłyszał bezpośrednio.
Lista powstaje z ich ostatnich 8 ogłoszeń. `stats-radio` działa tylko przez USB.
Pokazuje poziom szumów, siłę ostatniego sygnału i błędy odbioru.

## 2. Preset pasuje do twojego obszaru {#preset}

```
get radio
```

Wszystkie 4 wartości muszą zgadzać się z presetem z
[ustawień dla twojego obszaru](/guides/settings/): częstotliwość, szerokość
pasma, współczynnik rozpraszania i współczynnik kodowania. Jeśli choć jedna się
różni, przekaźnik nic nie słyszy.

## 3. Wzmocnienie odbioru jest włączone {#rxgain}

```
get radio.rxgain
```

Powinno pokazać `on`. Jeśli zaktualizowałeś przekaźnik do 1.14.1 lub nowszej
wersji bez kasowania pamięci flash, może tam być `off`. Włączasz je poleceniem
`set radio.rxgain on`.

## 4. Antena {#antenna}

Sprawdź, czy antena jest mocno przykręcona i przeznaczona na 868 MHz. Sprawdź
też, czy jej kabel nie jest zgnieciony ani mokry. O złączach i stratach w
kablu przeczytasz w [poradniku o antenach](/guides/antenna/).

## 5. Odczytaj poziom szumów {#noise}

`stats-radio` pokazuje poziom szumów w dBm. To szum radiowy, który twój
przekaźnik słyszy, gdy nikt nie nadaje. Im niższa wartość, tym ciszej.
2 grudnia 2026 połowa z 1,543 obserwatorów w
[MeshCore Analyzer](https://meshcore-analyzer.eu/#observers) miała -109 dBm lub
mniej. Najcichsza ćwiartka miała -115 lub mniej, najgłośniejsza jedna dziesiąta
-91 lub więcej.

- **-110 lub mniej:** to ciche miejsce. Jeśli przekaźnik mimo to nic nie
  słyszy, przyczyna leży w krokach 2–4.
- **Powyżej -100:** twój przekaźnik jest w połowie głuchy. Każdy dB powyżej
  -110 oznacza, że węzeł potrzebuje o dB silniejszego sygnału, by do niego
  dotrzeć. Dlatego twój przekaźnik nie słyszy słabych węzłów, które słyszy
  cichy przekaźnik. Poszukaj silnego nadajnika blisko anteny, na przykład
  masztu telefonii komórkowej na tym samym dachu. Potem spróbuj kroku 6, a jeśli
  to nie pomoże, załóż filtr.

**Wybierz filtr.** Filtr między radiem a anteną przepuszcza twoje pasmo i
blokuje resztę. Do węzła o małej mocy wystarczy mały filtr SAW. Na maszcie z
antenami telefonii komórkowej albo przy mocy wyższej niż dopuszczalna dla
filtra SAW użyj filtra wnękowego. Ma mniejsze straty i wytrzymuje kilka watów.
[Poradnik o antenach](/guides/antenna/#filters) porównuje oba typy i podpowiada,
co sprawdzić w karcie katalogowej.

Jeśli twój przekaźnik jest też obserwatorem, na jego stronie w MeshCore
Analyzer zobaczysz wykres poziomu szumów dla każdej godziny. Jeśli poziom
skacze o stałych godzinach, to w tych godzinach działa jakiś nadajnik.

## 6. Zakłócenia ogłuszają radio {#agc}

Silny nadajnik blisko częstotliwości twojego przekaźnika może sprawić, że jego
radio przestanie słyszeć słabe sygnały. Pomaga reset regulacji wzmocnienia radia
co kilka sekund:

```
set agc.reset.interval 4
```

Wartość podajesz w sekundach. Przekaźnik zaokrągla ją w dół do wielokrotności 4.
`0` wyłącza tę funkcję i jest to ustawienie domyślne.

**Nadal nie działa?** Zapytaj [lokalną grupę](/community/) albo zajrzyj do
innych [problemów](/support/).
