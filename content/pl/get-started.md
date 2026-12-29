---
title: Pierwsze kroki
lead: Od nowego radia do pierwszej wiadomości w siatce. Potrzebujesz małego radia LoRa, komputera, żeby zainstalować na nim MeshCore, oraz telefonu lub laptopa do aplikacji.
description: Zainstaluj MeshCore na swoim radiu z przeglądarki, sparuj aplikację, ustaw preset radiowy i region używane w twojej okolicy i wyślij pierwszą wiadomość.
eyebrow: 6 kroków · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Te kroki opisują firmware MeshCore 1.19.0. Nazwy menu w aplikacji mogą się nieco różnić między wersjami.

Te słowa wracają w każdym kroku:

- **Płytka** to małe radio LoRa, które kupujesz. LoRa przenosi krótkie wiadomości na duże odległości przy małym zużyciu energii.
- **Firmware** to oprogramowanie na płytce. **Flashowanie** to instalowanie go na niej.
- **Węzeł** to płytka, na której działa MeshCore. Twój staje się węzłem typu **companion**: węzłem, z którego piszesz.
- **Przekaźnik** to węzeł, który przekazuje dalej wiadomości innych.

## 1. Wybierz płytkę {#device}

Wybierz na [stronie urządzeń](/devices/) płytkę z oznaczeniem companion. Parujesz ją z telefonem lub laptopem przez Bluetooth lub USB. Niektóre płytki mają własny ekran i klawiaturę i działają bez telefonu.

Weź wersję 868 MHz. Antena z pudełka wystarczy.

Na twojej płytce działa teraz Meshtastic? MeshCore go zastępuje, a te 2 systemy nie mogą ze sobą rozmawiać.

{{< callout type="warning" >}}
Podłącz antenę, zanim włączysz radio. Radio LoRa, które nadaje bez anteny,
może uszkodzić własny układ.
{{< /callout >}}

## 2. Zainstaluj na niej MeshCore {#flash}

1. Podłącz płytkę do komputera kablem USB do transmisji danych. Niektóre kable tylko ładują i wtedy komputer nie widzi płytki.
2. Otwórz [flasher](/firmware/flasher/) w przeglądarce Chrome, Edge lub Opera.
3. Wybierz swoją płytkę i **Companion, Bluetooth** jako rolę. Wybierz **Companion, USB**, jeśli będziesz jej używać tylko z kablem.
4. Wybierz **Świeża instalacja** dla nowej płytki i naciśnij **Połącz i wgraj**. W przypadku niektórych płytek zamiast tego kopiujesz plik na płytkę; flasher pokazuje, jak to zrobić.

Wybierz **Aktualizacja**, gdy później będziesz instalować nowszą wersję. Zachowuje twoje kontakty i twój klucz, po którym inni rozpoznają twój węzeł. Nowa instalacja kasuje jedno i drugie.

Zatrzymuje się w połowie? Zobacz [flasher w przeglądarce nie działa](/support/flasher/).

## 3. Zainstaluj aplikację {#app}

Oficjalna aplikacja MeshCore działa na systemach Android, iOS, Windows, macOS i Linux. [Aplikacje MeshCore](/apps/) zawiera linki do każdej wersji i podaje, ile kosztuje. Na komputerze możesz też użyć [app.meshcore.nz](https://app.meshcore.nz) w Chrome lub Edge, z kablem USB.

Lubimy też [KiekR](https://kiekr.app/), aplikację na telefon do pisania wiadomości, która również mapuje zasięg. Jest w wersji beta. Następne kroki opisują oficjalną aplikację.

## 4. Sparuj swój węzeł {#pair}

Włącz węzeł, otwórz aplikację i połącz się z nim przez Bluetooth. Gdy aplikacja
zapyta o PIN:

- węzeł **z** ekranem wyświetla PIN, wpisz właśnie ten;
- węzeł **bez** ekranu używa `123456`.

Następnie nadaj węzłowi nazwę. Widzi ją każdy w siatce, więc nie podawaj pełnego imienia i nazwiska ani adresu, chyba że chcesz je udostępnić.

## 5. Ustaw preset i region swojej okolicy {#preset}

**Preset jest wymagany.** Ustawia częstotliwość i 3 inne wartości radiowe. Przy wartościach innych niż w węzłach wokół ciebie nie słyszysz nic. W ustawieniach radia w aplikacji wybierz preset używany w twojej okolicy:

{{< presets >}}

Twojego kraju nie ma na liście? Użyj wtedy **EU/UK (Narrow)**. Twojego presetu nie ma w aplikacji? Wpisz jego wartości ręcznie.

**Ustaw region, jeśli twoja okolica go używa.** Region to krótki kod obszaru, dla którego przeznaczona jest wiadomość, na przykład `nl` dla Holandii. Nowy companion nie ma żadnego, a w niektórych okolicach przekaźniki odrzucają wiadomość bez regionu. Wtedy czytasz innych, ale twoje wiadomości nie przechodzą.

1. Znajdź swoją okolicę w [zalecanych ustawieniach](/guides/settings/) albo zapytaj swoją [lokalną grupę](/community/), jakiego kodu użyć.
2. Wpisz go jako region domyślny w ustawieniach eksperymentalnych aplikacji.

Twoja okolica nie używa regionów? Zostaw pole puste.

## 6. Przywitaj się {#hello}

1. **Ogłoś się.** Naciśnij w aplikacji przycisk ogłoszenia i wybierz *flood*. *Ogłoszenie* (advert) to krótka wiadomość z nazwą twojego węzła. Przekaźniki przekazują ogłoszenie flood dalej, żeby osoby mieszkające dalej też mogły cię dodać.
2. **Napisz na kanale Public.** Ten kanał jest już w aplikacji i nie potrzebujesz kontaktów, żeby z niego korzystać. Każdy, kto odbierze twoją wiadomość, może ją przeczytać.
3. **Daj liście kontaktów trochę czasu.** Ktoś pojawia się na niej, gdy dotrze do ciebie jego ogłoszenie. Przekaźniki domyślnie wysyłają ogłoszenie flood co 47 godzin, więc pusta lista pierwszego dnia jest normalna.
4. **Dodaj kogoś ręcznie.** Nie musisz czekać na ogłoszenie: zeskanuj aplikacją kod QR jego węzła. [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) pokazuje taki kod na stronie każdego węzła, który usłyszał.
5. **Wyślij wiadomość prywatną.** Otwórz kontakt i napisz. Druga osoba też musi mieć cię w kontaktach.
6. **Dodaj kanał.** Stuknij 3 kropki w prawym górnym rogu aplikacji, wybierz *Add Channel*, potem *Join a Hashtag Channel* i wpisz nazwę. Do prób używaj `#test`. Twoja [lokalna grupa](/community/) wie, które kanały są aktywne w twojej okolicy, na przykład `#nl`.

Chcesz poznać innych osobiście? Zobacz [spotkania](/meetings/) w pobliżu.

## Gdy coś nie działa {#troubleshooting}

- **Aplikacja nie znajduje twojego węzła albo parowanie się nie udaje.** Na płytce może być wersja USB. Zobacz [Bluetooth i parowanie](/support/bluetooth/).
- **Lista kontaktów jest pusta po 2 dniach.** Zobacz [brak węzłów i kontaktów](/support/no-nodes/).
- **Czytasz innych, a nikt nie odpowiada.** Najpierw sprawdź swój region. Zobacz [wiadomości nie docierają](/support/messages/#reach).
- **Coś innego.** [Pomoc](/support/) ma osobną stronę dla każdego problemu, a twoja [lokalna grupa](/community/) zna siatkę wokół ciebie.
