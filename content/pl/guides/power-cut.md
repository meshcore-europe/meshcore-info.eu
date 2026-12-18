---
title: Gdy prądu nie ma przez kilka dni
lead: MeshCore nie potrzebuje internetu ani prądu z sieci, ale tylko wtedy, gdy przygotujesz go przed awarią. Co załatwić już teraz i jak korzystać z siatki, gdy nie ma prądu.
description: 'Przygotuj MeshCore na długą awarię prądu: naładuj i przetestuj companion, poznaj kanał lokalnej grupy, zasilaj przekaźnik z baterii lub słońca i wysyłaj mniej, gdy nie ma prądu.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4600a45'
  seeded: '2026-12-18'
  fields: {title: 'd0928dc1', lead: 'c2cd8f40', description: '69fbf406'}
  sections: ['1aeff80d', 'c0199dfb', '420b03c9', 'b1c1ebc7', 'ef224612']
  blocks: ['adb0f29e', 'bed6b0c8', 'c9437770', 'c958a61a', 'f25705d0', '390e3cb9', 'c181d419', 'bd673703', '1e1539fa', 'c0c80516', 'df5bb7e6', '5f9ed6c5']
---

Companion i przekaźnik na baterii dalej przekazują wiadomości, gdy znikną
prąd i internet. Działa to tylko wtedy, gdy wszystko przygotujesz wcześniej.
W czasie awarii nie pobierzesz aplikacji, nie sprawdzisz kanału i nie kupisz
płytki. Ta strona opisuje firmware MeshCore w wersji 1.19.0.

{{< callout type="warning" >}}
MeshCore nie jest służbą ratunkową. W razie zagrożenia zadzwoń pod 112. Nikt
nie wie, czy siatka w twojej okolicy przeniesie wiadomość w czasie kryzysu.
To zależy od przekaźników wokół ciebie, ich baterii i ruchu w sieci.
{{< /callout >}}

## Zanim zabraknie prądu {#before}

- **Skonfiguruj companion już teraz.** Companion to węzeł, z którego
  wysyłasz wiadomości, sparowany z twoim telefonem. Aplikacja MeshCore łączy
  się z nim przez Bluetooth, bez internetu. Wgraj firmware, sparuj urządzenie
  i ustaw [preset](/guides/settings/) dla swojej okolicy jeszcze dziś.
- **Zapisz kontakty i kanały.** Dodaj jako kontakty osoby, z którymi chcesz
  się kontaktować, i dołącz do lokalnych kanałów. W czasie awarii nie
  znajdziesz ich na żadnej stronie.
- **Ustal kanał z domownikami.** Wybierz jeden kanał i porę, o której go
  sprawdzacie, na przykład o każdej pełnej godzinie. Zapisz to na kartce.
- **Poznaj lokalną grupę.** Twoja [lokalna grupa](/community/) wie, które
  przekaźniki mają baterie. Może też prowadzić kanał na takie sytuacje.
  Zapytaj już teraz.
- **Ładuj i trzymaj w gotowości.** Miej powerbank do telefonu i companiona
  i ładuj oba co miesiąc. Sprawdź, jak długo twój companion działa na
  jednym ładowaniu.
- **Przetestuj to.** Raz w miesiącu wyślij wiadomość do kogoś kilka ulic
  dalej. Wtedy wiesz, że działa, zanim będzie ci potrzebny.

## Twój przekaźnik {#repeater}

Przekaźnik przekazuje dalej wiadomości od wszystkich. Zasilany z sieci
przestaje działać, gdy zabraknie prądu. Aby działał dalej:

- **Podłącz baterię.** Zaplanuj co najmniej 5 do 7 dni bez słońca. W
  [poradniku o przekaźnikach](/repeater-guide/#power) przeczytasz, jak
  zmierzyć pobór prądu i dobrać baterię oraz panel.
- **Włącz oszczędzanie energii.** Po poleceniu `powersaving on` przekaźnik
  śpi między pakietami.
- **Zadbaj o zegar.** Przekaźnik bez modułu zegara traci czas przy każdej
  awarii prądu. Poleceniem `clock sync` z telefonu ustawisz go ponownie.

## Gdy nie ma prądu {#during}

- **Wysyłaj mniej.** Każdy przekaźnik, który odbierze twoją wiadomość,
  nadaje ją ponownie, a wszystkie dzielą ten sam czas antenowy. Pisz krótko
  i nie powtarzaj wiadomości, na którą nikt jeszcze nie odpowiedział.
- **Trzymaj się swojego regionu.** Wysyłaj do najmniejszego
  [regionu](/guides/settings/#traffic), który dociera do osób, do których piszesz.
- **Oszczędzaj baterie.** Zmniejsz jasność ekranu telefonu. Sprawdzaj
  siatkę o ustalonych porach, a nie przez cały dzień.
- **Licz się z przerwami.** [Mapy zasięgu](/map/) i analizatory potrzebują
  internetu, więc przestaną działać. Przekaźnik z rozładowaną baterią
  wypada z siatki. Wiadomości mogą wtedy pójść inną ścieżką albo nie dotrzeć.

## Co jeszcze będzie ci potrzebne {#else}

MeshCore przenosi krótkie wiadomości tekstowe. Nie zastąpi radia do
słuchania wiadomości ani telefonu do służb ratunkowych. Co jeszcze warto
mieć w domu, podaje rząd twojego kraju, na przykład
[Denk vooruit](https://www.denkvooruit.nl) w Holandii i
[BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html)
w Niemczech.

[Wytyczne dotyczące przygotowania ludności](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness)
Komisji Europejskiej z listopada 2026 zalecają, by domowy plan określał,
jak skontaktujesz się z rodziną i znajomymi, gdy nie działają sieci
komórkowe. Siatka może być jednym ze sposobów, gdy przetestujesz ją z domu.
Wytyczne nie wymieniają żadnego radia mesh.
