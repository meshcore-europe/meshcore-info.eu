---
title: Przewodnik po przekaźnikach
lead: Przekaźnik ustawiony wysoko przekazuje wiadomości wszystkim wokół, w całym mieście lub dolinie. Wybierz miejsce, zasil go energią słoneczną, skonfiguruj i działaj zgodnie z prawem.
description: 'Zaplanuj, zasil, skonfiguruj i legalnie uruchom przekaźnik MeshCore w Europie: wybór miejsca, dobór paneli słonecznych, ustawienia CLI, limity mocy i cyklu pracy na 868 MHz.'
eyebrow: 868 MHz · do 500 mW · bez licencji
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'dc269d66'
  seeded: '2026-12-25'
  fields: {title: '4608abcd', lead: 'bc670c65', description: '9e483ce5', eyebrow: '9fd33416'}
  sections: ['a991144a', '53c838fd', 'ede40fa5', '29faa3e7', '53a826f0', 'b9991666', '6011f584', 'b6f31ccc', 'ec903c7d', '4476f476', '92beca03', '17634750', 'cadf6024', 'e9cc6834', '2e6e59ca', 'cc266810']
  blocks: ['154bfe2c', 'ed2b1adf', '432543ee', '4e140e98', '6256f960', 'd0f7543a', '9ef3580f', '945e5c87', 'f10f753e', 'd0ef4c21', '3476aef7', '1bab7bec', 'a0457619', '2b9fab3b', 'b13d1947', 'c2bad16f', '636edc86', 'c2d6bcd1', '1cea1a15', '7f12b175', '98874949', '96d1ebad', 'dbd9fa1f', '0d2b5202', 'ca7fb880', '9958aad3', '73642ab6', 'cca1bbdf', '64ef011d', '797cf601', '8265af24', 'b2b5e54d', 'e57141b3', 'fbe995bb', 'a116fdfc', 'dd084dc7', 'a3836de0', '410efb21', 'f5c0c0ac', 'e7f16724', 'd3af2600', 'efd2aa3c', '1665c889', '2b1d995b', '992bed82', 'e34f0968', '6555ea61', '62eb1543', '002619f6', '061fdd52', '40cff582', 'bdc66db0', 'b59f248c', '7184bd63', 'de5a24f9', '351f01e0', '48c7422f', '9d3c0836', '50af0550', 'dd7c556b', '240126df', 'bba068a3', '81a475b8', 'a53e42b5', '36ff1db4', 'e4ca8602', 'e4594afd', '3b24b8e9', '58330858', '68f2966e', 'd7418228', '23536e60', 'cbc5c2d1', '2ea02ba9', '92540256', '6e21f681', 'a8c12311', '3382ae7f', 'cdeafb0f', '7cf2bc81']
---

Siatka opiera się na przekaźnikach. Companiony, czyli radia, z których wysyłasz wiadomości, nie przekazują ich dalej. Bez przekaźników docierasz więc tylko do osób w bezpośrednim zasięgu. Przekaźnik w dobrym miejscu poszerza siatkę dla wszystkich w okolicy. Ten poradnik dotyczy firmware MeshCore 1.19.0.

Zanim zaczniesz, porozmawiaj ze swoją [lokalną grupą](/community/). Jej
członkowie wiedzą, gdzie brakuje zasięgu, [jakiego presetu używa się w twojej okolicy](/guides/settings/)
i jak nazywać przekaźniki. Sprawdź na [mapach zasięgu](/map/), jakie przekaźniki
działają w pobliżu, i przywitaj się na publicznych lub lokalnych
[kanałach](/guides/channels/).

## Czy potrzebujesz przekaźnika? {#need}

Przekaźnik retransmituje każdą wiadomość flood, którą odbierze. Wszystkie przekaźniki w zasięgu dzielą ten sam czas nadawania. Jeśli siatka już do ciebie dociera, kolejny przekaźnik zwiększa ruch, a nie zasięg. Czasem wystarczy companion ustawiony wysoko, przy oknie na strychu lub na balkonie.

Więcej przekaźników w jednym miejscu nie dzieli się pracą. Każdy, który usłyszy
wiadomość, nadaje ją ponownie po krótkiej, losowej przerwie. Gdy 5 przekaźników
jest we wzajemnym zasięgu, jedna wiadomość trafia w eter 6 razy. Każdy przekaźnik
zużywa na nią własny [duty cycle](#duty-cycle). Szósty przekaźnik w tym miejscu
nie przepuści ani jednej dodatkowej wiadomości. Doda tylko siódmą transmisję.
Przekaźniki dają więcej miejsca tylko tam, gdzie przenoszą różne wiadomości:
gdzie się nawzajem nie słyszą albo w różnych [regionach](/guides/settings/#traffic).
Na stronie [hub and spoke](/guides/hub-and-spoke/) przeczytasz, dlaczego osobny
szkielet z komórkami wokół niego jeszcze tego nie rozwiązuje.

Postaw przekaźnik tam, gdzie brakuje zasięgu:

- [mapy zasięgu](/map/) nie pokazują żadnego przekaźnika w pobliżu albo tylko
  takie, których twój companion nie słyszy;
- twoja lokalna grupa mówi, że okolica go potrzebuje.

Mapa pokazuje, gdzie stoją przekaźniki, ale nie to, czy twój companion do nich dociera.
Sprawdź to, zanim podejmiesz decyzję:

- **Wykryj pobliskie węzły.** To narzędzie w aplikacji MeshCore prosi
  przekaźniki w bezpośrednim zasięgu o odpowiedź i pokazuje, jak dobrze każdy
  z nich cię słyszy. Twój companion potrzebuje firmware'u 1.10.0 lub nowszego.
- **Przejdź się po okolicy.** Weź ze sobą companiona, pinguj
  przekaźniki i wysyłaj wiadomości testowe. Tam, gdzie przestają docierać,
  brakuje zasięgu.
- **Prześledź wiadomość testową.** Wyślij wiadomość na kanał i znajdź ją w
  [analizatorze](/map/). Zobaczysz tam, które przekaźniki przekazały ją dalej.

W ruchliwej okolicy twój przekaźnik słyszy wiele innych. Wtedy może wystarczyć niższa
[moc nadawania](#erp). Dzięki niej twój przekaźnik nie dokłada ruchu
w odległych miejscach.

## Wybierz miejsce {#site}

Wysokość wygrywa z mocą. LoRa na 868 MHz najlepiej rozchodzi się w linii
wzroku bez przeszkód. Wzgórza, budynki i gęste drzewa zabierają dużo więcej
zasięgu, niż odzyskasz kilkoma dodatkowymi miliwatami.

- **Montuj wysoko.** Dach, maszt, wysoki budynek lub wzgórze dają dużo większy zasięg
  niż parapet. Pomaga nawet kilka metrów ponad okolicznymi dachami.
  Przykłady znajdziesz wśród [lokalizacji, z których korzysta DTIS](https://www.dtis.io/locaties)
  w Holandii: 30 przekaźników na wysokości od 10 do 208 m. W Drenthe przekaźnik
  stoi na [wieży telewizyjnej w Hoogersmilde](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/).
- **Nie zasłaniaj anteny.** Zamontuj ją ponad krawędzią dachu, z dala
  od metalu, rynien i innych anten.
- **Sprawdź widoczność.** Narzędzia takie jak [HeyWhatsThat](https://www.heywhatsthat.com/)
  pokazują, co widać z danego miejsca. Aplikacja MeshCore
  [oblicza, dokąd sięgnie stojący tam przekaźnik](#check-site).
- **Zostaw wolny pas.** Ścieżka radiowa potrzebuje wolnej przestrzeni wokół
  bezpośredniej linii, nie tylko samej linii. Przy 868 MHz ta przestrzeń wynosi około 20 m wokół
  środka 5-kilometrowej ścieżki. Przy 20 km to około 40 m.
- **Zapytaj o zgodę.** Uzyskaj zgodę właściciela dachu lub masztu i ustal z nim,
  jak dostaniesz się do przekaźnika w razie konserwacji. Wyślij mu poradnik
  [Przekaźnik na twoim budynku](/guides/host-a-repeater/). Odpowiada on na jego
  pytania i zawiera krótką umowę do podpisania.

### Sprawdź miejsce w aplikacji {#check-site}

Aplikacja MeshCore od wersji 1.33 ma te narzędzia w menu, w pozycji **Narzędzia**.
Działają bez podłączonego radia.

- **Line of Sight** rysuje teren między 2 punktami i wolną przestrzeń nad nim
  potrzebną sygnałowi. Przytrzymaj palec na 2 punktach mapy albo stuknij przekaźniki.
- **Antenna Coverage** pokazuje na mapie, dokąd sięga antena ustawiona w 1 punkcie.
  Przytrzymaj palec na punkcie albo stuknij przekaźnik. Dodaj więcej punktów, aby porównać lokalizacje.

Na komputerze wybierz **Add Point** w menu narzędzia i wpisz współrzędne.

Oba narzędzia domyślnie przyjmują antenę w twoim miejscu na wysokości 5 m, więc
w ustawieniach narzędzia wpisz planowaną wysokość. Antenna Coverage domyślnie
przyjmuje antenę odbiorczą na wysokości 1 m. Bez podłączonego radia Line of Sight
domyślnie używa 915 MHz: w jego ustawieniach wpisz częstotliwość swojego [presetu](/guides/settings/).

Narzędzia liczą na podstawie danych o wysokości terenu i nie testują twojego radia. Drzewa i
nowe budynki sprawdź sam, a potem weź companiona na miejsce i zobacz, które
przekaźniki słyszy.

[Pomiar w Bonn](https://github.com/mclab-hbrs/lora-bonn) pokazuje, dlaczego.
Czujniki na śmieciarkach przez 230 dni wysyłały wiadomości LoRa do 9 odbiorników
na dachach. W tej samej odległości sygnał często różnił się dziesięciokrotnie między
sąsiednimi ulicami. Obliczenie oparte na szczegółowych danych wysokościowych
nie przewidziało go lepiej niż prosty wzór. Większość wiadomości docierała z około
3 km, a najdalsza z 13 km, przy ustawieniach LoRaWAN, nie tych z MeshCore.

![Line of Sight w aplikacji MeshCore: teren między 2 punktami i przestrzeń nad nim potrzebna sygnałowi](/media/guides/line-of-sight.webp)

![Antenna Coverage w aplikacji MeshCore: obszar na mapie, do którego sięga antena na wzgórzu](/media/guides/antenna-coverage.webp)

## Sprzęt {#hardware}

- **Płytka.** Wybierz energooszczędną płytkę nRF52, na przykład
  [Heltec T114](/devices/), RAK WisBlock lub SenseCAP Solar Node. Płytki ESP32
  pobierają więcej prądu (strona urządzeń oznacza je jako High). Przez to trudno
  zasilać je energią słoneczną.
- **Antena.** Używaj anteny przeznaczonej na 868 MHz, zamontowanej pionowo.
  [Poradnik o antenach](/guides/antenna/) omawia rodzaje, złącza, kable i
  montaż. Zysk anteny wlicza się do prawnego limitu mocy. Zobacz
  [Limity prawne](#legal).
- **Kabel.** Używaj krótkiego kabla koncentrycznego albo kabla o niskich stratach. Przy 868 MHz
  kilka metrów cienkiego kabla może pochłonąć połowę mocy.
- **Obudowa.** Wybierz wodoszczelną skrzynkę (IP65 lub lepszą) z dławnicą kablową
  i otworem wentylacyjnym lub odpływowym przeciw kondensacji. Skrzynka powinna mieć jasny kolor lub osłonę przed słońcem.
  Akumulatory źle znoszą upał i nie da się ich ładować poniżej zera.
- **Pioruny.** Antena na dachu jest narażona na uderzenie pioruna. Przestrzegaj lokalnych przepisów
  o uziemieniu albo zamontuj ją tam, gdzie wyładowanie nie dosięgnie instalacji
  elektrycznej budynku.

**Zobacz gotowe konstrukcje.** Czeska społeczność opisuje
[konstrukcje przekaźników](https://meshcore.cz/en:hardware:stavby) wraz z częściami,
cenami i oceną ryzyka pożaru. To przykłady, a wiki ich nie sprawdziła.
Akumulatory mogą się zapalić: buduj sam tylko wtedy, gdy znasz się
na elektronice.

## Zasilanie i dobór paneli słonecznych {#power}

Przekaźnik na energię słoneczną musi przetrwać najciemniejsze tygodnie zimy. Najpierw włącz oszczędzanie energii: po `powersaving on` przekaźnik śpi między pakietami. Działa to na płytkach nRF52 oraz na płytkach ESP32, których firmware nie ma mostka. Potem dobierz akumulator i panel:

1. **Zmierz pobór.** Podłącz skonfigurowany przekaźnik na dobę przez miernik
   mocy USB. Odczytaj zużytą energię w watogodzinach (Wh). Ruch w twojej
   okolicy wpływa na wynik, więc w miarę możliwości mierz na miejscu.
2. **Dodaj rezerwę.** Zaplanuj pojemność akumulatora na co najmniej 5 do 7 dni
   bez przydatnego słońca.
3. **Sprawdź zimowe nasłonecznienie.** Darmowe unijne
   [narzędzie PVGIS](https://re.jrc.ec.europa.eu/pvg_tools/en/) pokazuje dla
   dowolnego miejsca, ile energii panel wytwarza w każdym miesiącu. Weź miesiąc
   z najmniejszym nasłonecznieniem.
4. **Dobierz panel.** Panel musi pokryć dzienne zużycie w tym najgorszym
   miesiącu, z zapasem na straty przy ładowaniu.

Przykład z założonymi liczbami: przekaźnik zużywający 1 Wh na dobę potrzebuje
akumulatora o pojemności co najmniej 7 Wh na tydzień rezerwy. To około 2 Ah
pojemności użytkowej przy 3.7 V. Jeśli według PVGIS panel 1 W daje w twoim
miejscu 0.5 Wh na dobę w grudniu, potrzebujesz panelu co najmniej 2 W. Panel
3 do 5 W zostawia zapas na chmury, śnieg i starzenie się.

### Pochyl panel {#panel}

Zimowe słońce stoi nisko, więc panel leżący płasko łapie mało światła. Skieruj go
na południe i pochyl o 60 do 70°. Śnieg też szybciej się zsuwa.

Tak wygląda dzienny uzysk z każdego wata panelu w przeciętny dzień grudnia:

| Miejsce | Poziomo | Nachylenie 60° |
| --- | --- | --- |
| Rzym | 1,34 Wh | 3,13 Wh |
| Monachium | 0,71 Wh | 1,85 Wh |
| Amsterdam | 0,37 Wh | 1,08 Wh |
| Sztokholm | 0,08 Wh | 0,54 Wh |
| Trondheim | 0,01 Wh | 0,08 Wh |
| Tromsø | 0 Wh | 0 Wh |

Obliczono w PVGIS 5.2 dla panelu skierowanego na południe, przy stratach 14%. Drzewa,
budynki i śnieg obniżają te wartości. Ostatnio sprawdzono: 3 grudnia 2026.

**Na dalekiej północy** słońce nie utrzyma przekaźnika przez zimę. W okolicach
Tromsø w grudniu i styczniu nie daje nic, przy żadnym nachyleniu. Wybierz miejsce
z zasilaniem sieciowym albo licz się z tym, że przekaźnik przestanie działać do powrotu słońca.

### Dopasuj panel do płytki {#panel-voltage}

Za wysokie napięcie może uszkodzić wejście solarne płytki. Zanim kupisz panel, sprawdź limit swojej płytki:

- Płytka bazowa RAK19007 przyjmuje
  [najwyżej 5,5 V](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/).
- Do Heltec T114 firma Heltec zaleca
  [panel o napięciu około 5 V](https://heltec.org/project/mesh-node-t114/).
- Heltec MeshSolar potrzebuje panelu
  [od 18 do 24 V](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf).

Panel 12 V wymaga przeznaczonej do niego ładowarki, podłączonej między panelem a akumulatorem.

## Konfiguracja {#config}

**Wgraj firmware.** Użyj [flashera](/firmware/flasher/) i wybierz **Przekaźnik** jako rolę swojej płytki. Kroki flashowania znajdziesz w [Pierwsze kroki](/get-started/#flash).

**Skonfiguruj przez USB.** Gdy przekaźnik jest jeszcze podłączony do komputera, otwórz [konsolę szeregową](/firmware/console/) na tej stronie albo [config.meshcore.io](https://config.meshcore.io). Możesz też użyć dowolnego terminala szeregowego z prędkością 115200 bodów. Najważniejsze polecenia:

| Co | Polecenie |
|---|---|
| Zmień hasło administratora | `password <new password>` |
| Hasło dla gości, którzy mogą odczytać jego stan | `set guest.password <password>` |
| Hasło, które pozwala odczytać też czujniki, od wersji 1.19 | `set ro.password <password>` |
| Nadaj mu nazwę | `set name <name>` |
| Preset radia: częstotliwość, szerokość pasma, SF, CR (zmiana zadziała po restarcie) | `set radio <freq>,<bw>,<sf>,<cr>` |
| Limit współczynnika wypełnienia (duty cycle), w procentach | `set dutycycle 10` |
| Moc nadawania układu radiowego, w dBm | `set tx <dBm>` |
| Pozycja, żeby pojawił się na mapach | `set lat <degrees>` i `set lon <degrees>` |
| Dane kontaktowe dla innych operatorów | `set owner.info <text>` |
| Liczba godzin między ogłoszeniami flood, które słyszy cała siatka | `set flood.advert.interval <hours>` |
| Ogłoś go teraz | `advert` |
| Restart | `reboot` |

Domyślne hasło administratora to `password`, a każdy, kto się nim zaloguje,
zostaje administratorem. Zmień je, zanim przekaźnik zacznie nadawać.

Hasło dla gości jest domyślnie puste. Każdy może się wtedy zalogować jako gość
bez hasła i odczytać status przekaźnika oraz jego sąsiadów. Każde takie
zapytanie to ruch w siatce. Ustaw hasło dla gości i przekaż je osobom, które go
potrzebują.

Od wersji 1.19 przekaźnik może mieć też hasło tylko do odczytu. Kto się nim zaloguje, odczyta też czujniki przekaźnika, ale niczego nie zmieni. Domyślnie to hasło jest puste i wtedy nikt nie może go użyć. Wszystkie 3 hasła muszą się od siebie różnić.

**Ogranicz liczbę ogłoszeń.** Przekaźnik kieruje ruch także bez ogłoszeń. Jego ogłoszenia
dodają go tylko do list kontaktów innych osób. Ogłoszenie flood rozchodzi się jak pierwsza
wiadomość: każdy przekaźnik, który je usłyszy, wysyła je ponownie, domyślnie do 8 skoków.
Przekaźnik domyślnie wysyła je co 47 godzin. Wyłącz je poleceniem
`set flood.advert.interval 0`, chyba że twoja [lokalna grupa](/community/) prosi
o nie. Jeśli je zostawisz, najdłuższy odstęp to 168 godzin. Ogłoszenie bez skoków
dociera tylko do węzłów w bezpośrednim zasięgu i kosztuje jedną transmisję. Nowy przekaźnik
wysyła je co 2 minuty, dopóki nie zapiszesz jakiegoś ustawienia. Jeśli chcesz je zachować,
ustaw `advert.interval` na wartość od 60 do 240 minut.

**Wybierz nazwę.** Nazwij go tak, jak twoja lokalna grupa nazywa swoje przekaźniki.
Jeśli nie należysz do grupy, wpisz w nazwę kraj, miejscowość i krótką nazwę, np.
`DE-63477-MUF1`. Inni operatorzy widzą wtedy, gdzie stoi przekaźnik. Nazwa
może mieć do 31 bajtów, a w ogłoszeniu, które zawiera też pozycję, mieści się 23.

**Użyj presetu swojej okolicy.** [Zalecane ustawienia](/guides/settings/) podaje wartości `set radio` dla każdego kraju. Przy innych wartościach twój przekaźnik nie słyszy siatki. Dla EU/UK (Narrow) polecenie to `set radio 869.618,62.5,8,8`.

**Ustaw zegar.** Bez modułu zegara (RTC) przekaźnik traci czas przy każdej przerwie
w zasilaniu i znowu zaczyna liczyć od maja 2024. W trakcie pracy jego zegar też dryfuje:
coraz bardziej się spieszy albo spóźnia. Dlatego co jakiś czas ustaw zegar: zaloguj
się zdalnie z aplikacji i użyj `clock sync` albo ustaw czas przez USB. Z modułem RTC
rzadko musisz to robić: moduł utrzymuje czas podczas przerw w zasilaniu i dryfuje dużo
mniej. Firmware sam wykrywa moduł DS3231, RV3028, PCF8563 lub RX8130.

**Płytka z GPS** ustawia jedno i drugie za ciebie. Po poleceniu `gps on` przekaźnik co 30 minut pobiera czas z GPS, a `gps setloc` kopiuje jego pozycję do `lat` i `lon`. GPS zużywa prąd przez cały czas, gdy jest włączony. Przy zasilaniu z panelu słonecznego wykonaj `gps setloc` raz na miejscu instalacji i wyłącz GPS poleceniem `gps off`. Potem zegar znów trzeba ustawić poleceniem `clock sync`. Od wersji 1.19 `gps period 1h` budzi GPS raz na godzinę, zamiast trzymać go włączonym.

**Zarządzaj zdalnie.** Gdy przekaźnik jest już w siatce, zaloguj się do niego
z aplikacji MeshCore hasłem administratora. Tam odczytasz jego stan i użyjesz
tych samych poleceń przez radio. Niektóre polecenia działają tylko przez USB,
na przykład `set freq` i reset fabryczny `erase`.

**Zachowaj tożsamość.** Przed wymazaniem wpisz przez USB `get prv.key`
i zapisz wyświetlony klucz prywatny w bezpiecznym miejscu. Po wymazaniu
polecenia `set prv.key <key>` i `reboot` przywracają przekaźnikowi dawną
tożsamość, więc węzły, które go znają, znajdą go pod tym samym prefiksem.

Pełna lista poleceń jest w
[dokumentacji CLI MeshCore](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).

## Aktualizacja bezprzewodowa {#update}

Gdy przekaźnik jest już zamontowany wysoko, aktualizujesz go z ziemi. Zaloguj się w
aplikacji MeshCore hasłem administratora, otwórz jego wiersz poleceń i wpisz
`start ota`. Poniżej znajdziesz kroki dla płytek nRF52 i ESP32. Każda inna płytka odpowie `Error`:
zaktualizuj ją przez USB.

**Płytki nRF52**, takie jak RAK, Heltec T114, Seeed XIAO i SenseCAP Solar:

1. Pobierz z [web flashera](https://flasher.meshcore.io) plik **ZIP** nowego
   firmware dla swojej płytki.
2. Wpisz `start ota`. Przekaźnik odpowiada `OK` i jest widoczny przez Bluetooth
   jako `<board>_OTA`, na przykład `RAK4631_OTA`.
3. Otwórz na telefonie aplikację nRF Device Firmware Update, wybierz plik ZIP
   i przekaźnik, a potem wyślij aktualizację. Trwa to kilka minut.

Zainstaluj [bootloader OTAFIX](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX)
na płytce nRF52, zanim zamontujesz ją wysoko. Ze standardowym bootloaderem
nieudaną aktualizację naprawisz tylko przez USB. Z OTAFIX płytka wraca do
trybu aktualizacji, a ty próbujesz ponownie przez Bluetooth. `get bootloader.ver`
pokazuje, który bootloader ma płytka: przy OTAFIX odpowiedź zawiera `OTAFIX`.

Po aktualizacji `ver` pokazuje wersję firmware, która teraz działa.

**Płytki ESP32**, takie jak Heltec V3 i V4:

1. Pobierz z web flashera plik `.bin` **bez scalenia** (non-merged) dla swojej płytki:
   ten, który nie ma w nazwie słowa „merged”.
2. Wpisz `start ota`. Przekaźnik uruchamia sieć Wi-Fi o nazwie `MeshCore-OTA`
   i odsyła adres swojej strony do wgrywania plików.
3. Gdy jesteś w zasięgu Wi-Fi, połącz telefon lub laptop z tą siecią, otwórz ten
   adres i wgraj plik.

## Limity prawne {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
Europejskie presety MeshCore mieszczą się w podpaśmie **869.40-869.65 MHz**.
W UE, Wielkiej Brytanii, Szwajcarii i Norwegii urządzenia krótkiego zasięgu
mogą z niego korzystać bez licencji, w następujących granicach:

- maksymalnie **500 mW e.r.p.** mocy promieniowanej;
- maksymalnie **10% cyklu pracy**: nie więcej niż 360 sekund nadawania w każdej
  godzinie, na urządzenie. Alternatywnie urządzenie może stosować
  listen-before-talk z adaptacyjną zmianą częstotliwości, zgodnie z definicją
  w ETSI EN 300 220-2;
- cały sygnał, o szerokości maksymalnie 250 kHz, musi mieścić się w podpaśmie.

Pasmo jest współdzielone: nie wolno ci zakłócać służb licencjonowanych, a inni
mogą zakłócać ciebie.
Radio musi mieć oznakowanie CE (w Wielkiej Brytanii CE lub UKCA).
{{< /callout >}}

Źródła: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
Załącznik 1, pasmo h1.7;
[Decyzja Komisji 2006/771/WE](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123)
wraz ze zmianami;
[ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf),
pasmo O.

### Moc: e.r.p. i twoja antena {#erp}

Limit dotyczy mocy *promieniowanej*, mierzonej względem prostej anteny dipolowej
(e.r.p.). Zysk anteny się wlicza, straty w kablu się odejmuje. Producenci
podają zysk anteny w dBi, a ta wartość jest o 2.15 dB wyższa niż ten sam zysk
w dBd (względem dipola). Utrzymaj tę sumę na poziomie 27 dBm (500 mW) lub niżej:

> moc nadawania (dBm) + zysk anteny (dBi) − straty kabla (dB) − 2.15 ≤ 27

- Płytka nadaje 22 dBm do anteny 5 dBi przez kabel o stratach 1 dB:
  22 + 5 − 1 − 2.15 = 23.85 dBm, około 240 mW e.r.p. Mieści się w limicie.
- Płytka ze wzmacniaczem 30 dBm (1 W) nadaje do anteny 3 dBi:
  30 + 3 − 2.15 = 30.85 dBm, około 1.2 W e.r.p. Limit przekroczony, zmniejsz
  moc nadawania.

`set tx` ustawia moc wyjściową układu LoRa w dBm. Sam układ SX1262 osiąga
najwyżej 22 dBm. Firmware nie sprawdza wpisanej liczby. Płytki z dodatkowym
wzmacniaczem, takie jak Heltec V4 czy Station G2, nadają z dużo większą mocą,
niż ustawisz. Zanim ją ustawisz, sprawdź tabelę producenta i zacznij od niskiej
wartości.

### Cykl pracy {#duty-cycle}

Przekaźnik nadaje dla wszystkich wokół, więc zużywa swój czas antenowy szybciej
niż companion. Ogranicznik cyklu pracy w MeshCore ma domyślnie 50%, czyli
więcej, niż pozwala to pasmo. Ustaw 10% na każdym przekaźniku:

```text
set dutycycle 10
```

### Dokładność częstotliwości {#frequency}

Kanał EU/UK (Narrow), 869.618 MHz przy szerokości pasma 62.5 kHz, sięga do
869.649 MHz: mniej niż 1 kHz poniżej górnej granicy podpasma. Sygnał musi
mieścić się w paśmie w każdej temperaturze. Do tego potrzebny jest kwarc
z kompensacją temperatury (TCXO). Ma go prawie każda obecna płytka. Starsze
płytki bez niego, takie jak Heltec V2, dryfują zbyt mocno, by niezawodnie
działać przy 62.5 kHz.

### Uwagi dla poszczególnych krajów {#countries}

- **Państwa członkowskie UE** muszą udostępnić to podpasmo na tych warunkach
  (Decyzja 2006/771/WE, artykuł 3).
- **Wielka Brytania:** te same limity, w dokumencie Ofcom
  [IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices).
- **Szwajcaria i Liechtenstein:** te same limity, w dokumencie OFCOM
  [RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09).
- **Norwegia:** te same limity, w
  [rozporządzeniu o zezwoleniach ogólnych](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77)
  (fribruksforskriften).

Te uwagi nie są poradą prawną. Przepisy się zmieniają. W razie wątpliwości
sprawdź je u krajowego regulatora.

## Lista kontrolna przed montażem {#checklist}

Zanim zamontujesz przekaźnik, przejrzyj
[listę kontrolną przekaźnika](/guides/repeater-checklist/). Podaje każdy punkt
do sprawdzenia wraz z poleceniem, które go pokazuje.
