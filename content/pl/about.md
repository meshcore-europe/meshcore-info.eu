---
title: Czym jest MeshCore?
lead: MeshCore przesyła wiadomości tekstowe drogą radiową, od węzła do węzła. Działa bez internetu i bez abonamentu.
description: MeshCore wysyła wiadomości tekstowe przez radio LoRa, od węzła do węzła, bez internetu i abonamentu. Rodzaje węzłów, routing, szyfrowanie i pasmo 868 MHz.
eyebrow: MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '12801d33'
  seeded: '2026-12-25'
  fields: {title: '06eda66b', lead: 'c0174569', description: '545865a8', eyebrow: '559ddc16'}
  sections: ['665d8e7c', '9e1e2d85', '0a55792c', '8bcb0f35', 'efbcc998', 'ed7ee065', '99466d49', '179c1163', 'e6b1bf13']
  blocks: ['b44e13e7', '55e4248c', 'c0324d05', 'b20e61c3', 'b7b981e6', '68ed3005', 'cabeb32d', 'b2ca68ba', '29800589', '62e5cecb', '0d0e2a8b', '0596f602', 'eec63bed', '183a79e4', '47910535', '1decc88c', '4c1e2720', 'da56063f', 'fad1588e', '52e0859f', '446e9527', 'aabff6fd', '10998bc8', 'ba7c6c43', 'a51c9c99', '431021a0', '83c03732', 'e908ca85', '8f79fbf9', 'd4b49252', '3323d83e', '857c37dc', '10d44ee6', 'bd238f09', '794792be', 'd0a691ed', '1a490368', '8bfa5fee', '053d85bc']
---

MeshCore to darmowe oprogramowanie dla małych radiów LoRa. LoRa to technika radiowa,
która przesyła małe ilości danych na duże odległości, zużywając bardzo mało energii. Radio z MeshCore
nazywa się *węzłem*. Gdy sparujesz je z aplikacją na telefonie lub laptopie albo użyjesz jego własnego
ekranu i klawiatury, wyślesz tekst do ludzi oddalonych o wiele kilometrów. Nie pośredniczy w tym żaden maszt, router ani operator.

Oprogramowanie jest otwarte. Powstaje w repozytorium
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore) na licencji MIT.

## Czym MeshCore nie jest {#not}

Dopiero zaczynasz z radiem? Oto rzeczy, których ludzie najczęściej oczekują od MeshCore, a których on nie robi.

- **To nie jest internet ani telefon.** MeshCore wysyła krótkie wiadomości tekstowe,
  mniej więcej długości SMS-a. Nie ma głosu, zdjęć, wideo
  ani stron internetowych. Nie dodzwonisz się też na zwykły numer telefonu.
- **To nie jest służba ratunkowa.** Żadna służba ratunkowa nie obiecuje, że
  będzie nasłuchiwać siatki. Wiemy, że siatka może działać. Czy zadziała w nagłej
  sytuacji, tego nikt nie wie.
- **To nie działa natychmiast ani wszędzie.** Wiadomość skacze od radia do
  radia. Może to potrwać kilka sekund albo wiadomość w ogóle nie dotrze.
  Czy dotrze, zależy od przekaźników wokół ciebie, od wysokości, budynków i twojej
  anteny. Małe radio w pomieszczeniu często nie dociera do nikogo. Przekaźnik na dachu
  sięga na kilometry.
- **To nie jest usługa, którą ktoś prowadzi dla ciebie.** Nie ma operatora,
  pomocy technicznej ani gwarancji zasięgu. Siatka istnieje tam, gdzie ludzie
  ze społeczności postawili przekaźniki.
- **Nie wszystko jest tu prywatne.** Wiadomości prywatne są szyfrowane. Kanał
  Public i kanały z hashtagiem może jednak czytać każdy. Nazwę twojego węzła
  i udostępnioną pozycję widzi każdy w zasięgu.
  [Obserwatorzy](/network/) przekazują to, co słyszą, na publiczne mapy.
  [Sekcja o szyfrowaniu](#encryption) wyjaśnia, co pozostaje prywatne.
- **To nie działa bez ograniczeń.** Wszyscy na danym obszarze dzielą jeden kanał radiowy.
  Zasady dla [pasma 868 MHz](#band) ograniczają, jak długo każde radio może nadawać.
  Każda wiadomość zabiera czas antenowy wszystkim innym. Dlatego boty, częste ogłoszenia
  i wiadomości testowe spowalniają siatkę dla wszystkich.
- **To nie jest Meshtastic.** Meshtastic to inny system, który działa
  w dużej mierze na tych samych płytkach. Te dwa systemy nie potrafią się ze sobą komunikować.

## Siatka w minutę {#mesh}

Jedno radio LoRa sięga w mieście na kilka kilometrów, a ze wzgórza lub dachu znacznie dalej. Żeby dotrzeć dalej, radia przekazują sobie nawzajem wiadomości: to jest *siatka*. W MeshCore przekazywaniem zajmują się radia zwane *przekaźnikami*. Przekaźnik, który usłyszy wiadomość, nadaje ją ponownie. Dzięki temu może ona przejść przez cały region.

Siatka nie ma właściciela. Każdy węzeł i każdy przekaźnik należy do kogoś ze społeczności. Siatka sięga tak daleko, jak ich przekaźniki.

## Rodzaje węzłów {#roles}

To, jakim rodzajem węzła będzie urządzenie, wybierasz przy instalowaniu na nim MeshCore. Twój pierwszy węzeł to companion. Oprócz 3 poniższych jest jeszcze węzeł czujnikowy, który mierzy różne rzeczy: zobacz, [do czego ludzie go używają](#uses).

**Companion.** Twoje własne radio. Łączysz je z aplikacją MeshCore na telefonie lub laptopie przez Bluetooth lub USB. Niektóre mają własny ekran i klawiaturę. W aplikacji czytasz i piszesz. Companion przechowuje twoje kontakty i kanały oraz wiadomości, które przyszły, gdy aplikacja nie była połączona. Companion nie przekazuje wiadomości innych osób.

**Przekaźnik.** Radio umieszczone wysoko, które przekazuje wiadomości dla wszystkich. Większość działa na energii słonecznej. Własnego potrzebujesz tylko tam, gdzie siatka jeszcze nie sięga. Przekaźnik nie ma własnej aplikacji. Konfigurujesz go przez USB albo logujesz się hasłem i zarządzasz nim drogą radiową. Jak to zrobić, pokazuje [poradnik o przekaźnikach](/repeater-guide/).

**Room server.** Mała tablica ogłoszeń w siatce. Gdy się zalogujesz, dostaniesz posty, które przegapiłeś poza zasięgiem, do 32 ostatnich. Room server trzyma je tylko w pamięci, więc restart lub awaria zasilania je kasuje. Lokalna grupa używa go do ogłoszeń.

## Jak wiadomość znajduje drogę {#routing}

Każdy węzeł ma klucz tajny i klucz publiczny. Klucz publiczny to jego tożsamość. Węzeł przedstawia się *ogłoszeniem*: to podpisany pakiet z jego nazwą i, jeśli chcesz, z jego pozycją. Ktoś pojawia się w twoich kontaktach, gdy dotrze do ciebie jedno z jego ogłoszeń albo gdy zeskanujesz jego kod QR. Własne ogłoszenie wysyłasz przyciskiem w aplikacji.

Twoja pierwsza wiadomość do kontaktu idzie w sieć jako *flood*. Każdy przekaźnik, który
ją usłyszy, przekazuje ją raz i po drodze dopisuje swój krótki identyfikator. Odpowiedź
wraca z tą listą identyfikatorów. Od tej chwili twoje wiadomości do tego kontaktu
idą zapisaną trasą i nadają tylko leżące na niej przekaźniki. Gdy trasa się zerwie,
aplikacja znów wysyła flood. Każdy kierunek ma własną trasę, więc
twoje wiadomości i odpowiedzi mogą przechodzić przez różne przekaźniki.

Odbiorca potwierdza każdą wiadomość prywatną, a twoja aplikacja oznacza ją wtedy jako dostarczoną. Czasem w drodze powrotnej ginie samo potwierdzenie. Druga osoba już przeczytała twoją wiadomość, a twoja aplikacja wciąż czeka.

Wiadomości na kanale nie mają jednego adresata, więc zawsze rozchodzą się jako flood.
Nikt ich nie potwierdza: nie widzisz, kto je odebrał, a węzeł poza zasięgiem
traci taką wiadomość na zawsze. Tylko [room server](#roles) przechowuje posty na później.

Przekaźniki pamiętają, co niedawno przekazały, i odrzucają kopie, które docierają
ponownie inną drogą. Wiadomość może przejść przez maksymalnie 64 przekaźniki albo 32, gdy preset używa 2-bajtowych
identyfikatorów.

## Jak daleko dociera wiadomość {#reach}

Obserwatorzy to węzły, które zgłaszają to, co słyszą, do [meshcore-analyzer.eu](https://meshcore-analyzer.eu/). Ich zgłoszenia pokazują, jak daleko wiadomości docierają w praktyce. Te liczby pochodzą z 25 grudnia 2026.

Obserwatorzy usłyszeli około 590 000 różnych pakietów w 24 godziny, z 38 krajów. Na samym kanale Public ludzie pisali w poprzednim tygodniu od 7500 do 9500 wiadomości dziennie.

Większość połączeń jest krótka. Ponad połowa połączeń między 2 węzłami jest krótsza niż 20 km, a 9 na 10 jest krótszych niż 100 km. Najdłuższe połączenie z Holandii, które działa w obie strony, sięga 149 km, aż do Niemiec.

Większość pakietów dociera po kilku skokach. Skok to jeden krok od jednego przekaźnika do następnego. Połowa wszystkich ogłoszeń jest słyszana w zasięgu 4 skoków, a 9 na 10 w zasięgu 8.

Docierasz więc do swojego miasta i regionu, a czasem do sąsiedniego kraju. Nie rozmawiasz z drugim końcem Europy i tak ma być: [regiony](/guides/settings/) zatrzymują wiadomości lokalnie, dzięki czemu zostaje czas nadawania dla ludzi w pobliżu.

## Szyfrowanie i prywatność {#encryption}

Twoje wiadomości prywatne są szyfrowane od końca do końca: przeczytać je możesz tylko ty i twój rozmówca. Przekaźnik widzi adresata pakietu tylko jako 1-bajtową wskazówkę.

Kanały są szyfrowane wspólnym kluczem. To, kto może je czytać, zależy więc od tego, kto ma ten klucz:

- **Public** jest ustawiony na każdym companionie. Jego klucz jest opublikowany, więc każdy może go czytać.
- **Kanały z hashtagiem**, takie jak `#utrecht`, biorą klucz ze swojej nazwy. Każdy, kto zna nazwę, może dołączyć, więc traktuj je również jako publiczne.
- **Kanały prywatne** używają losowego klucza, który sam udostępniasz, na przykład jako kod QR.

Nazwa nadawcy w wiadomości na kanale to zwykły tekst. Nikt jej nie sprawdza, więc
każdy, kto ma klucz, może pisać pod dowolną nazwą. Wiadomość prywatną nadawca podpisuje
swoim kluczem, więc wiesz, kto ją napisał.

Ogłoszenia są podpisane, ale nie szyfrowane. Nazwę twojego węzła i jego pozycję, jeśli ją udostępniasz, widzą wszyscy w zasięgu. Wybierz nazwę, która nie zdradza więcej, niż chcesz.

## Pasmo 868 MHz w Europie {#band}

W Europie MeshCore korzysta z małej części pasma 868 MHz, z której każdy może korzystać bez licencji. *Preset* to gotowy zestaw wartości radiowych. Europejski, EU/UK (Narrow), używa 869.618 MHz z kanałem 62.5 kHz. Mieści się w podpaśmie 869.40-869.65 MHz, które dopuszcza do 500 mW e.r.p. Urządzenie może tam nadawać najwyżej przez 10% czasu. [Część prawna przewodnika po przekaźnikach](/repeater-guide/#legal) podaje szczegóły i limity dla poszczególnych krajów.

Wszyscy w danym obszarze używają tego samego presetu, bo inaczej ich radia się nie słyszą. Niektóre kraje i regiony używają wariantu: który, wie twoja [lokalna grupa](/community/).

## Do czego ludzie go używają {#uses}

- Kontakt na wędrówkach, na morzu i na festiwalach, gdzie sieć komórkowa
  jest przeciążona albo jej nie ma. Działa to też
  [bez przekaźnika](/guides/without-a-repeater/).
- Zapasowy kanał dla rodziny lub sąsiadów, gdy zawiedzie prąd lub sieć komórkowa.
  28 kwietnia 2025 r. Hiszpania i Portugalia zostały bez prądu, miejscami nawet
  na 20 godzin. Poradnik [Gdy prądu nie ma przez kilka dni](/guides/power-cut/)
  pokazuje, co przygotować, zanim do tego dojdzie.
- Zapasowa łączność dla władz lokalnych, gdy zawiodą ich zwykłe sieci. W
  Amsterdamie [Waag i miasto](https://waag.org/en/project/nodenet/)
  testowały to od grudnia 2025 do maja 2026 na 30 węzłach MeshCore, które
  mieszkańcy trzymali w swoich domach.
  W Drenthe [region bezpieczeństwa i 2 firmy](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/) umieściły
  przekaźnik na wieży telewizyjnej w Hoogersmilde, żeby to przetestować.
- Lokalny czat na radiach, które należą do samych użytkowników.
- Łączność w zespole poszukiwawczo-ratowniczym tam, gdzie nie ma sieci komórkowej.
  MeshCore SAR, aplikacja społeczności z działu [Projekty](/projects/), dodaje mapy
  i udostępnianie pozycji.
- Sprawdzanie odległego miejsca z domu. Przekaźniki i węzły z czujnikami podają
  napięcie baterii i inne odczyty, gdy o nie poprosisz.
- Monitorowanie czujnika. Węzeł z czujnikiem działa na firmware MeshCore przeznaczonym
  do pomiarów. Zapisuje historię napięcia baterii. Zaloguj się jako admin,
  a powiadomi cię, gdy bateria będzie słaba. Powiadomienia o innych odczytach
  dodajesz własnym kodem.
- Zdalne przełączanie czegoś, na przykład pompy. Dodajesz to do firmware
  czujnika własnym kodem.
- Eksperymenty z radiem, antenami, energią słoneczną i otwartym oprogramowaniem.

Niektóre instytucje publiczne budują lub testują zapasową łączność opartą na MeshCore. Te przykłady sprawdziliśmy w listopadzie 2026 r.

- Cyklon Gabrielle odciął całą łączność w Tairāwhiti w Nowej Zelandii. We
  wrześniu 2025 r. regionalne służby zarządzania kryzysowego wymieniły MeshCore jako
  [jeden z co najmniej 6 zapasowych sposobów komunikacji](https://www.scoop.co.nz/stories/AK2509/S00669.htm).
  Budowały też przekaźniki zasilane energią słoneczną jako szkielet sieci.
- Niemiecki powiat Bad Kissingen
  [buduje sieć do wiadomości tekstowych opartą na MeshCore](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html)
  dla urzędów, służb ratunkowych i obiektów infrastruktury krytycznej. Jako pierwsze
  podłączają się remizy strażackie.
- Rada miasta Hilversum w Holandii
  [przegłosowała próbę stosunkiem głosów 34 do 1](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien).
  Próba obejmuje przekaźnik na wieży ratusza. Gmina
  [oceni ją jesienią 2027 r.](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/)
- 2 holenderskie regiony bezpieczeństwa, które organizują reagowanie na kryzysy,
  testują MeshCore:
  [Limburgia Południowa](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  i [Drenthe](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Drenthe uważa, że jest za wcześnie, by powiedzieć, jak i kiedy mogłaby z niego korzystać.
- W Dalfsen, również w Holandii, wolontariusze
  [prowadzą pilotaż razem z gminami](https://noodnetoverijssel.nl/).
  Najpierw korzystają z łączności radiowej głosem, a MeshCore to druga warstwa do wiadomości tekstowych.

Czy siatka w twojej okolicy zadziała w sytuacji awaryjnej, tego nikt nie wie.
