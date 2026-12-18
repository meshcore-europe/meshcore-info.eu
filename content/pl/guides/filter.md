---
title: Filtr pakietów
lead: 'Nie pozwól, by twój przekaźnik przekazywał śmieci: floody z daleka, bota, który nigdy nie milknie, hałaśliwy kanał. Najpierw wypróbuj ustawienie, potem je włącz.'
description: 'Filtr pakietów w firmware przekaźnika DMC: co odrzuca, gotowe ustawienia dla zwykłego i obciążonego przekaźnika, każde polecenie filtra z wartością domyślną oraz jak sprawdzić, co odrzucił.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-18'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', 'ea1c2257', '5c3bb152', '', '9662f282', '', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

Przekaźnik (węzeł, który przekazuje wiadomości dalej) powtarza wszystko, co usłyszy.
W ruchliwej siatce trafiają się wśród tego śmieci. Jakiś bot wysyła wpis co minutę. Jeden węzeł co kilka minut ponownie nadaje
swoje ogłoszenie, czyli powitanie, dzięki któremu inni mogą go znaleźć.
Docierają wiadomości, które przeszły przez pół kraju. Każde powtórzenie zabiera
czas antenowy wszystkim wokół ciebie. Dzięki filtrowi pakietów twój przekaźnik odrzuca
ten ruch, zamiast przekazywać go dalej. Co najpierw zalewa twoją siatkę
i co pomaga poza filtrem, sprawdzisz w
[Zrób siatkę odporną](/guides/resilient/).

{{< callout type="warning" >}}
Filtr pakietów jest częścią **firmware przekaźnika DMC**, czyli wersji przekaźnika
z [Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore). Standardowy
MeshCore nie ma filtra pakietów. Ma za to `region denyf *` oraz
`set flood.max.unscoped`, opisane na stronie [Polecenia CLI](/guides/cli/). Ten
poradnik opiera się na wersji deweloperskiej 1.19.0.1 z 5 grudnia 2026 (`99e4f96`).
Stabilna wersja 1.19.0 nie ma `filter snr`, nie ma `filter allow` i nie obsługuje
prywatnych kanałów na liście obserwowanych.
{{< /callout >}}

## Co robi filtr {#what}

Filtr sprawdza tylko pakiety, które twój przekaźnik przekazuje przez flood (wysyła
je do każdego węzła w zasięgu). Nigdy nie rusza tego, co twój przekaźnik wysyła
sam, ani pakietów, które idą znaną trasą do jednego węzła. Przechodzą też wiadomości prywatne
i zapytania od twoich kontaktów i do nich. Filtr może odrzucać:

- pakiety, które przeszły już przez tyle przekaźników (skoków), ile dopuszczasz,
  osobno dla każdego typu pakietu;
- więcej pakietów jednego typu na minutę, niż dopuszczasz;
- ogłoszenie od węzła, który wysłał już jedno w ostatnich godzinach;
- floody, które twój przekaźnik usłyszał zbyt słabo, by miały znaczenie;
- wiadomości na kanale, który blokujesz;
- wszystko, co przyszło przez jeden przekaźnik, który blokujesz;
- wiadomości grupowe od jednego nadawcy albo z jednym słowem lub wzorcem,
  wszystkie albo tylko część z nich;
- wiadomości grupowe, które są uszkodzone albo mają datę dalej w przeszłości
  lub w przyszłości, niż dopuszczasz.

Filtr jest **wyłączony**, dopóki go nie włączysz. Ustawiasz go poleceniami. Wpisz
je przez USB w [konsoli szeregowej](/firmware/console/) na tej stronie. Możesz też
wysłać je z aplikacji MeshCore, jak w
[poradniku przekaźnika](/repeater-guide/#config).

## Pobierz firmware {#firmware}

Wgraj **DutchMeshCore Repeater** za pomocą flashera w
[DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/). Firmware observera
ze strony [MQTT na twoim observerze](/guides/mqtt/) ma ten sam filtr.

## Najpierw wypróbuj {#dryrun}

W trybie dry-run filtr liczy każdy pakiet, który by odrzucił, ale mimo to przepuszcza
go dalej. Przetestuj tak ustawienie, zanim filtr cokolwiek odrzuci:

```text
filter on
filter dryrun on
```

Gdy dry-run jest włączony, wiersz stanu polecenia `filter` kończy się na `(dry-run)`. Liczniki
pokazują, co filtr by odrzucił. Zostaw go włączonego na dobę, potem je
sprawdź (zobacz [Co odrzucił](#stats)). Gdy liczby wyglądają dobrze, włącz
filtr naprawdę:

```text
filter dryrun off
```

## Zalecane konfiguracje {#configs}

### Zwykły przekaźnik {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Wiadomości grupowe przechodzą do 20 na minutę, wiadomości prywatne do 5 na minutę,
a uszkodzone wiadomości grupowe są odrzucane. Zwykła konfiguracja zapisana w samym
firmware dopuszcza 20 wiadomości prywatnych na minutę. Od floodu wiadomości prywatnych w lipcu 2026
ta strona przyjmuje 5, które zaleca firmware.

### Obciążony przekaźnik {#busy}

Dla przekaźnika w wysokim miejscu, który słyszy cały region, albo zalewanego floodem:

```text
filter on
filter malformed on
filter rate 05 10 60
filter rate 02 5 60
filter rate 04 5 60
filter advert 24
filter hops 05 16
filter hops 02 16
filter hops 04 8
```

Ta konfiguracja zmniejsza o połowę liczbę wiadomości grupowych i ogłoszeń. Ogłoszenie każdego węzła
przechodzi raz na dobę. Odrzucane są wiadomości, które minęły już 16 przekaźników. Po
restarcie przechodzi jedno ogłoszenie od każdego węzła. Dokumentacja firmware ustawia tu też
`filter hash 2`. Ta strona to pomija (powód znajdziesz w
[Wszystkie ustawienia](#settings)).

### Zablokuj hałaśliwy kanał {#channel}

```text
filter channel add #bot
```

Twój przekaźnik nadal słyszy ten kanał. Nie przekazuje go już innym
przekaźnikom ani companionom (węzłom, z których ludzie piszą wiadomości). Maksymalnie 16 kanałów.
Nazwa kanału zaczyna się od `#` albo brzmi `Public`.

Kanały używają 1-bajtowego hasha, więc około 1 kanał na 256 ma taki sam hash jak
`#bot`. Filtr sprawdza też klucz kanału, więc tamte kanały
nadal przechodzą. `filter channel add hash #bot` blokuje na podstawie samego hasha,
więc odrzuca też tamte kanały.

### Spowolnij jednego nadawcę {#sender}

Bot, który publikuje zbyt często na kanale, który chcesz zachować:

```text
filter watch add #test
filter sender add Bob 60
```

Wiadomości Boba na kanale Public i na `#test` przechodzą teraz raz na minutę. Resztę filtr odrzuca. Filtr rozpoznaje nadawcę po nazwie w wiadomości, więc nadawca, który zmieni nazwę, go ominie.

Regułę, która łapie za dużo, na przykład `filter sender add *` dla wszystkich,
możesz wyłączyć dla jednego nadawcy:

```text
filter allow add PA1XYZ Public
```

PA1XYZ omija teraz każdą regułę nadawcy i tekstu na kanale Public. Maksymalnie 8 wyjątków.
Pomiń kanał, aby objąć każdy kanał, który sprawdzają reguły.

### Nadawca, który zmienia nazwę {#changing-name}

Część spamu przychodzi z każdą wiadomością pod nową nazwą. Sprawdź, co się nie
zmienia, i na to napisz regułę.

Nazwa zachowuje początek i zmienia się w niej tylko liczba, na przykład `Spammer278`,
a potem `Spammer540`. Dopasuj początek:

```text
filter sender add Spammer*
```

Nazwa za każdym razem wygląda tak samo, ale jest zapisana łudząco podobnymi literami
z innych alfabetów. Twoja aplikacja pokazuje jedną nazwę, a filtr widzi ich dziesiątki. Gdy
tekst się nie zmienia, dopasuj słowo z tekstu:

```text
filter text add #SpamSlogan
```

Wybierz słowo, którego nie ma w zwykłych wiadomościach, i najpierw przetestuj regułę
poleceniem `filter dryrun on`. Reguła z popularnym słowem odrzuca też prawdziwe wiadomości.

### Zablokuj jeden przekaźnik po drodze {#path}

Gdy śmieci przychodzą przez jeden przekaźnik, zablokuj jego prefiks: pierwszą
część jego ID, zapisaną szesnastkowo (hex).

```text
filter path add a1b2
filter path list
filter stats path
```

`filter path list` pokazuje blokowane prefiksy, a `filter stats path`, ile odrzucił
każdy z nich. `filter path remove a1b2` znowu go przepuszcza.
Krótki prefiks, taki jak `a1`, blokuje też każdy inny przekaźnik, którego ID zaczyna się
od `a1`. Używaj najdłuższego prefiksu, jaki możesz. Maksymalnie 8 prefiksów.

## Wszystkie ustawienia {#settings}

Typy pakietów mają numery. Na przekaźniku `filter types` pokazuje te same
numery z nazwami z firmware, takimi jak `TXT_MSG` i `GRP_TXT`:

| Numer | Typ | Numer | Typ |
| --- | --- | --- | --- |
| `00` | zapytanie | `06` | dane grupowe |
| `01` | odpowiedź | `07` | anonimowe zapytanie |
| `02` | wiadomość prywatna | `08` | ścieżka |
| `03` | potwierdzenie | `09` | trace |
| `04` | ogłoszenie | `10` | wieloczęściowy |
| `05` | wiadomość grupowa | `11` | sterowanie |

| Polecenie | Co robi | Ustawienie początkowe |
| --- | --- | --- |
| `filter on` / `filter off` | Włącza lub wyłącza filtr. | wyłączony |
| `filter dryrun on` / `off` | Liczy odrzucenia, ale nadal przekazuje wszystko dalej. | wyłączony |
| `filter hops <type> <max>` | Odrzuca pakiety danego typu, które przeszły już przez tyle przekaźników, od 0 do 64. | 32 dla wiadomości grupowych, 8 dla reszty |
| `filter rate <type> <limit> <secs> [soft]` | Przepuszcza najwyżej `limit` pakietów danego typu w ciągu `secs` sekund. Z `soft` przepuszczanie słabnie stopniowo od `soft` do `limit`. `0` wyłącza limit. | 20 na 60 s dla wiadomości prywatnych i grupowych, 10 dla ogłoszeń, 5 dla reszty |
| `filter advert <hours>` | Przepuszcza ogłoszenie każdego węzła raz na tyle godzin, najwyżej 720. `filter advert clear` czyści listę węzłów, których ogłoszenia już przeszły. | 0 (wyłączony) |
| `filter snr <dB>` / `off` | Nie przekazuje floodu odebranego przy stosunku sygnału do szumu niższym niż ta wartość, od -30 do 20. | wyłączony |
| `filter channel add <#name>` | Przestaje przekazywać wiadomości z kanału. `filter channel add hash <#name>` blokuje każdy kanał o tym samym hashu. | brak |
| `filter path add <hex>` | Odrzuca wszystko, co przeszło przez przekaźnik o tym prefiksie, od 2 do 8 cyfr hex. | brak |
| `filter sender add <name> [secs] [prob]` | Odrzuca wiadomości grupowe od nadawcy na kanale Public i na obserwowanych kanałach. `Bot*` pasuje do każdej nazwy zaczynającej się od Bot. | brak |
| `filter text add <word> [secs] [prob]` | Odrzuca wiadomości grupowe zawierające dane słowo, na kanale Public i na obserwowanych kanałach. `^word` pasuje tylko na początku, `word$` tylko na końcu. | brak |
| `filter allow add <sender> [channel]` | Zwalnia nadawcę ze wszystkich reguł nadawcy i tekstu, najwyżej 8 nadawców. | brak |
| `filter watch add <#name>` | Reguły nadawcy i tekstu sprawdzają też ten kanał, najwyżej 4 kanały. Kanał Public sprawdzają zawsze. `filter watch add <name> <key>` dodaje prywatny kanał według klucza zapisanego w hex. | Public |
| `filter malformed on` / `off` | Odrzuca wiadomości na kanale Public, które są puste, uszkodzone albo mają datę przesuniętą o więcej niż tydzień (sprawdzanie daty czeka na ustawienie zegara). | wyłączony |
| `filter age <minutes>` / `off` | Odrzuca wiadomości grupowe, których data odbiega w przeszłość lub przyszłość bardziej niż ta wartość, na kanale Public i na obserwowanych kanałach, od 1 do 10080. | wyłączony |
| `filter hash <bytes>` | Odrzuca pakiety, których ID ścieżki jest krótsze niż ta wartość, od 1 do 3. | 1 |
| `filter reset` | Przywraca każde ustawienie do wartości domyślnej. | |

Każde `add` ma swoje `remove` i `list`, na przykład `filter channel remove #bot`.
W regułach nadawcy i tekstu `secs` przepuszcza jedną wiadomość na tyle sekund.
`prob` stosuje regułę tylko do takiego odsetka dopasowań, od 1 do 100. Maksymalnie 8
reguł nadawcy i 8 reguł tekstu. Nazwy i słowa rozróżniają wielkość liter. Nazwa ma maksymalnie
15 znaków, słowo maksymalnie 23.

Nazwa lub słowo może być wzorcem. `[0-9]` pasuje do jednej cyfry, `{2,4}` powtarza
to, co stoi przed nim, od 2 do 4 razy, a `a|b` pasuje do a albo do b. `.{0,6}` pasuje
do najwyżej 6 dowolnych znaków. Zatem `Bot[0-9]{2,4}` wyłapie Bot12, Bot123 i Bot1234.
Wzorzec nie może zawierać spacji: przekaźnik dzieli polecenie na każdej spacji.
Zamiast jednej spacji wpisz `.{1}`, na przykład `buy.{1}now`.

Te ustawienia odrzucają więcej, niż się spodziewasz:

- `filter hash 2` odrzuca prawie cały ruch. Węzły domyślnie wysyłają 1-bajtowe ID ścieżki.
- `filter age` opiera się na zegarze twojego przekaźnika. Ustaw go poleceniem `clock sync` z aplikacji i sprawdź poleceniem `clock`. Zacznij z dużym zapasem: `filter age 60`. Przekaźnik, do którego nie masz dostępu, może po włączeniu `clock mesh on` pobierać czas z ogłoszeń, które słyszy.

Każde ustawienie zostaje zachowane po restarcie.

## Co odrzucił {#stats}

`filter` pokazuje sumy według powodu:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

`filter stats <topic>` pokazuje szczegóły jednego ustawienia. Dostępne tematy to
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` i `age`. `filter stats top` pokazuje pierwszy bajt ID węzłów,
które stoją za największą liczbą odrzuceń. Ten sam bajt ma wiele węzłów.
`filter stats air` pokazuje czas antenowy, który twój przekaźnik zaoszczędził, bo nie
przekazał tych pakietów dalej.

Liczniki zaczynają znowu od 0 po restarcie i po `clear stats`.
