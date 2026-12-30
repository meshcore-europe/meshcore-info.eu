---
title: Pierwsze kroki
lead: Od nowego radia do pierwszej wiadomości w siatce. Potrzebujesz małego radia LoRa, komputera, żeby zainstalować na nim MeshCore, oraz telefonu lub laptopa do aplikacji.
description: Zainstaluj MeshCore na swoim radiu z przeglądarki, sparuj aplikację, ustaw preset radiowy i region używane w twojej okolicy i wyślij pierwszą wiadomość.
eyebrow: 6 kroków · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Te kroki są napisane dla oprogramowania MeshCore 1.19.0. W twojej wersji aplikacji menu mogą nazywać się trochę inaczej.

Te słowa wracają w każdym kroku:

- **Płytka** to małe urządzenie LoRa, które kupujesz. LoRa to technika radiowa, która wysyła krótkie wiadomości na duże odległości i zużywa mało energii.
- **Firmware** to oprogramowanie, które działa na płytce. Wgranie go tam nazywa się **flashowanie**.
- **Węzeł** to płytka z MeshCore. Węzeł, z którego wysyłasz własne wiadomości, nazywa się **companion**.
- **Przekaźnik** to węzeł, który przekazuje dalej wiadomości innych.

## 1. Wybierz płytkę {#device}

Na [stronie urządzeń](/devices/) przy każdej płytce jest napisane, do czego się nadaje. Wybierz taką z oznaczeniem companion. Parujesz ją z telefonem lub laptopem przez Bluetooth lub USB. Są też płytki z własnym ekranem i klawiaturą, a do nich nie potrzebujesz telefonu.

Weź wersję na 868 MHz. Z anteną z pudełka możesz spokojnie zacząć.

Masz teraz na płytce Meshtastic? W takim razie zastępujesz go MeshCore. Potem nie możesz już rozmawiać z węzłami Meshtastic.

{{< callout type="warning" >}}
Zawsze najpierw podłącz antenę, a dopiero potem włącz płytkę. Gdy radio LoRa nadaje bez anteny, układ może się zepsuć.
{{< /callout >}}

## 2. Zainstaluj na niej MeshCore {#flash}

1. Podłącz płytkę do komputera kablem USB. Jeśli komputer nie widzi płytki, spróbuj innego kabla. Niektóre kable potrafią tylko ładować.
2. Otwórz [flasher](/firmware/flasher/) w przeglądarce Chrome, Edge lub Opera.
3. Wybierz swoją płytkę, a potem rolę **Companion, Bluetooth**. Jeśli będziesz jej używać tylko z kablem, wybierz **Companion, USB**.
4. Przy nowej płytce wybierz **Świeża instalacja** i naciśnij **Połącz i wgraj**. W przypadku niektórych płytek kopiujesz plik na płytkę samodzielnie. Flasher pokazuje wtedy, jak to zrobić.

Jeśli później chcesz mieć nowszą wersję, wybierz **Aktualizacja**. Zachowujesz wtedy kontakty, a także klucz, po którym inni rozpoznają twój węzeł. Przy świeżej instalacji tracisz jedno i drugie.

Jeśli coś nie działa, zobacz [flasher w przeglądarce nie działa](/support/flasher/).

## 3. Zainstaluj aplikację {#app}

Oficjalna aplikacja MeshCore jest dostępna na systemy Android, iOS, Windows, macOS i Linux. Na stronie [Aplikacje MeshCore](/apps/) są wszystkie wersje i ich ceny. Na komputerze nie musisz nic instalować: otwórz [app.meshcore.nz](https://app.meshcore.nz) w Chrome lub Edge i podłącz węzeł kablem USB.

Lubimy też [KiekR](https://kiekr.app/). W tej aplikacji wysyłasz wiadomości i widzisz na mapie, gdzie masz zasięg. KiekR jest jeszcze w wersji beta i tylko na telefon. Następne kroki dotyczą oficjalnej aplikacji.

## 4. Sparuj swój węzeł {#pair}

Włącz węzeł, otwórz aplikację i połącz się przez Bluetooth. Jeśli aplikacja zapyta o PIN, znajdziesz go na ekranie węzła. Jeśli węzeł nie ma ekranu, PIN to `123456`.

Potem nadaj węzłowi nazwę. Widzą ją wszyscy w siatce, więc lepiej nie używaj pełnego imienia i nazwiska ani adresu.

## 5. Ustaw swój preset i region {#preset}

Twoje radio musi mieć te same wartości co węzły wokół ciebie, inaczej nic nie słyszysz. Do tego służą **presety**: 1 wybór ustawia wszystkie wartości tak, jak trzeba. W ustawieniach radia w aplikacji wybierz preset, którego używa się w twojej okolicy.

{{< presets >}}

Jeśli twojego kraju nie ma na liście, wybierz **EU/UK (Narrow)**. Jeśli twojego presetu brakuje w aplikacji, możesz też wpisać wartości samodzielnie.

W niektórych okolicach potrzebujesz też **regionu**. To krótki kod obszaru, do którego ma trafić twoja wiadomość, na przykład `nl` dla Holandii. Nowy companion jeszcze go nie ma. Możesz wtedy czytać, co piszą inni, ale przekaźniki, które sprawdzają region, nie przekazują twoich wiadomości.

1. Znajdź swoją okolicę w [zalecanych ustawieniach](/guides/settings/) albo zapytaj swoją [lokalną grupę](/community/), jakiego kodu potrzebujesz.
2. Wpisz ten kod w aplikacji jako region domyślny. Pole znajduje się w ustawieniach eksperymentalnych.

Jeśli w twojej okolicy nie używa się regionów, zostaw pole puste.

## 6. Przywitaj się {#hello}

1. **Daj znać, że jesteś.** Naciśnij w aplikacji przycisk ogłoszenia i wybierz *flood*. *Ogłoszenie* (advert) to krótka wiadomość z nazwą twojego węzła. Przekaźniki przekazują je dalej, żeby osoby mieszkające dalej też mogły cię dodać.
2. **Napisz coś na kanale Public.** Ten kanał jest już w twojej aplikacji. Nie potrzebujesz do niego kontaktów, a każdy, kto odbierze twoją wiadomość, może ją przeczytać.
3. **Daj liście kontaktów trochę czasu.** Widzisz kogoś dopiero wtedy, gdy odbierzesz ogłoszenie z jego węzła. Przekaźniki domyślnie wysyłają je co 47 godzin, więc pierwszego dnia lista może być jeszcze pusta.
4. **Dodaj kogoś samodzielnie.** Da się to zrobić też bez ogłoszenia: zeskanuj aplikacją kod QR węzła. Na [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) jest on na stronie każdego węzła, który tam usłyszano.
5. **Wyślij wiadomość prywatną.** Otwórz kontakt i wpisz wiadomość. Druga osoba też musi mieć cię w kontaktach.
6. **Dodaj kanał.** Stuknij 3 kropki w prawym górnym rogu, wybierz *Dodaj kanał*, potem *Dołącz do kanału hashtagowego* i wpisz nazwę. Do testu użyj `#test`. Twoja [lokalna grupa](/community/) wie, jakie kanały są w twojej okolicy, na przykład `#nl`.

Chcesz też poznać innych osobiście? Sprawdź, czy w pobliżu jest jakieś [spotkanie](/meetings/).

## Gdy coś nie działa {#troubleshooting}

- **Aplikacja nie znajduje twojego węzła albo parowanie się nie udaje.** Być może na płytce jest wersja USB. Czytaj dalej na stronie [Bluetooth i parowanie](/support/bluetooth/).
- **Lista kontaktów jest pusta nawet po 2 dniach.** Czytaj dalej na stronie [brak węzłów i kontaktów](/support/no-nodes/).
- **Czytasz innych, ale nikt nie odpowiada.** Najpierw sprawdź, czy twój region się zgadza. Czytaj dalej na stronie [wiadomości nie docierają](/support/messages/#reach).
- **Coś innego.** W dziale [Pomoc](/support/) jest strona dla każdego problemu, a twoja [lokalna grupa](/community/) zna siatkę wokół ciebie.
