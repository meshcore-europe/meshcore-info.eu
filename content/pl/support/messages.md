---
title: Wiadomości nie docierają
lead: Wysyłasz wiadomość, a druga strona nigdy jej nie dostaje. Ustal, czy to wiadomość prywatna, czy kanał, a potem sprawdź przyczyny dla tego rodzaju.
description: Wiadomości w MeshCore nie docierają? Sprawdź kontakty po obu stronach, regiony na przekaźnikach, nazwę i klucz kanału oraz zasięg swojego węzła. Sprawdzone na firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b9c60bca'
  seeded: '2026-12-12'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '9557c96c', 'bf9df677']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', '5e02c996', '2aac749f', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', 'f9cb8da3', '3526eddc', '203ae516', '9f6efd17']
---

Ta strona opisuje firmware MeshCore 1.19.0. Najpierw sprawdź, czy twój węzeł
w ogóle widzi inne węzły. Jeśli nie, zacznij od strony
[brak węzłów lub kontaktów](/support/no-nodes/).

## Wiadomość prywatna nie dociera {#direct}

**Musicie mieć siebie nawzajem w kontaktach.** Węzeł odrzuca wiadomość od
kogoś, kogo nie zna, i nie informuje o tym nadawcy. Wyślij ogłoszenie flood i
poproś drugą osobę, żeby też je wysłała. Wtedy każde z was pojawi się na liście
drugiego.

**Stare kontakty działają, nowe nigdy.** Pierwsza wiadomość idzie przez flood.
Jeśli jest oznaczona regionem, przekaźnik przesyła ją dalej tylko wtedy, gdy
obsługuje ten region. Wiadomość bez regionu przechodzi, chyba że przekaźnik
takie blokuje. Kolejne wiadomości idą poznaną trasą, której nie zatrzymuje
żadne sprawdzanie regionu. Zapytaj swoją [lokalną grupę](/community/), jakie
regiony obsługują przekaźniki w okolicy, i sprawdź
[ustawienia dla swojego obszaru](/guides/settings/#traffic).

**Wiadomość dociera, a potwierdzenie nie.** Druga osoba przeczytała twoją
wiadomość, a twoja aplikacja nadal czeka. Droga powrotna może być słabsza niż
droga tam. Przy pierwszej wiadomości aplikacja odbiorcy wysyła potwierdzenie
przez flood we własnym regionie. Jeśli twój region i region odbiorcy się różnią i żaden
przekaźnik nie obsługuje obu, potwierdzenie nigdy do ciebie nie dotrze.
Uzgodnij z kontaktem jeden region albo zapytaj swoją
[lokalną grupę](/community/), którego użyć.

**Wcześniej działało, a teraz przestało.** Wiadomość do znanego kontaktu idzie
poznaną trasą. Gdy przekaźnik na tej trasie znika, wiadomość ginie po drodze.
Zresetuj w aplikacji ścieżkę do tego kontaktu. Wtedy następna wiadomość pójdzie
przez flood i znajdzie nową trasę.

## Wiadomość na kanale nie dociera {#channel}

**Używacie tego samego kanału.** Kanał to nazwa i klucz. W kanale z hashtagiem,
takim jak `#nl`, klucz wynika z nazwy. Ta sama nazwa daje więc ten sam kanał.
Sprawdź pisownię razem z `#`. W kanale prywatnym oboje potrzebujecie tego
samego klucza. Na stronie [Znajdź kanały](/guides/channels/) zobaczysz kanały
słyszane w twoim kraju razem z ich kluczami.

**Przekaźniki w twojej okolicy obsługują region kanału.** Wiadomość na kanale
zawsze idzie przez flood. Jeśli jest oznaczona regionem, przekaźnik, który nie
obsługuje tego regionu, nie przesyła jej dalej, tak jak przy pierwszej
wiadomości prywatnej powyżej. Bez regionu wiadomość przechodzi, chyba że
przekaźnik takie blokuje.

## Twoja wiadomość nie wychodzi {#reach}

Czytasz, co piszą inni, a nikt ci nie odpowiada. Twój preset jest więc dobry:
przy złym nie słyszałbyś nic.

**Sprawdź, czy usłyszał cię przekaźnik.** Aplikacja może policzyć, ile razy
twój węzeł usłyszał, jak przekaźnik przesyła dalej twoją wiadomość. Jeśli tak
się stało, przekaźnik w pobliżu ma twoją wiadomość. O odbiorcy nic to jednak
nie mówi. Wiadomość prywatna dostaje potwierdzenie od odbiorcy, wiadomość na
kanale nigdy.

**Przekaźnik dociera do ciebie, a ty do niego nie.** Wysoko umieszczony
przekaźnik z dobrą anteną dociera do małego węzła. Za to sygnał tego węzła jest
zbyt słaby, żeby przebić się przez szum przy przekaźniku. Przekaźnik z twojej
listy kontaktów nie zawsze jest w zasięgu: przekaźniki przesyłają ogłoszenia
dalej, domyślnie do 8 skoków. Na [mapach](/map/) zobaczysz, gdzie są
przekaźniki. Wyjdź z węzłem na zewnątrz albo postaw go przy wysokim oknie
i sprawdź, czy antena jest przykręcona. Osoby budujące węzły trafiają na anteny
sprzedawane jako 868 MHz, które są zrobione na 915 MHz. Zajrzyj do
[poradnika o antenach](/guides/antenna/).
[Prześledź trasę](/support/reach-repeater/#ping), żeby zobaczyć, który skok
jest słaby.

**Twoje wiadomości nie mają regionu.** Nowy companion nie ma ustawionego
regionu. W wielu okolicach przekaźniki odrzucają wiadomość bez regionu od razu
albo po określonej liczbie skoków. Twój węzeł nie filtruje odbieranych
wiadomości według regionu, więc nadal czytasz innych. Zapytaj swoją
[lokalną grupę](/community/), jaki region ustawić.

**Ustawiłeś dłuższe hashe ścieżki.** Przekaźniki z firmware 1.13 lub starszym
odrzucają wiadomości z hashem ścieżki o długości 2 lub 3 bajtów. Przywróć
1 bajt w eksperymentalnych ustawieniach aplikacji i wyślij jeszcze raz.

**Aplikacja pokazuje 10 dBm na Heltec V4.** To prawidłowa wartość, więc jej nie
zwiększaj: wzmacniacz na płytce podnosi ją do około 22 dBm.

**Nadal nie działa?** Zapytaj swoją [lokalną grupę](/community/) albo zajrzyj
do innych [problemów](/support/).
