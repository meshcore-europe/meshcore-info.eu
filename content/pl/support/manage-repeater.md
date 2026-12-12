---
title: Zarządzanie przekaźnikiem
lead: Zaloguj się w aplikacji jako admin i zmieniaj ustawienia przekaźnika przez radio, bez wspinania się do niego. Kilka poleceń wymaga kabla USB.
description: 'Zdalna konfiguracja przekaźnika MeshCore: logowanie jako admin w aplikacji, zmiana ustawień przez siatkę, ustawianie zegara i to, co wymaga USB. Sprawdzone z firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98bdd854'
  seeded: '2026-12-12'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '85de7254', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Ta strona opisuje firmware MeshCore 1.19.0. Nazwy menu mogą się trochę różnić
między wersjami aplikacji.

Nowy przekaźnik najpierw konfigurujesz przez USB: preset, nazwę i hasła.
[Poradnik o przekaźnikach](/repeater-guide/#config) pokazuje, jak to zrobić. Gdy
przekaźnik działa już w siatce, zarządzasz nim z każdego miejsca w zasięgu siatki.

## Logowanie jako admin {#login}

1. Znajdź przekaźnik na liście kontaktów i otwórz go.
2. Zaloguj się hasłem admina. Jeśli przekaźnik nie odpowiada, zajrzyj na stronę
   [Jak dotrzeć do przekaźnika](/support/reach-repeater/).
3. Otwórz jego ustawienia albo wiersz poleceń, by wpisywać polecenia.

Na Androidzie i iOS aplikacja każe ci czekać między zapytaniami, chyba że
odblokujesz zdalne zarządzanie zakupem w aplikacji. W aplikacjach na Windows
i macOS ta funkcja jest odblokowana. Zobacz
[Aplikacje MeshCore](/apps/#cost).

## Co możesz zmienić {#settings}

Przez radio używasz tych samych poleceń co przez USB. Te przydają się
najczęściej:

| Co | Polecenie |
| --- | --- |
| Nazwa | `set name <name>` |
| Pozycja | `set lat <degrees>` i `set lon <degrees>` |
| Zegar, według czasu w telefonie | `clock sync` |
| Liczba godzin między ogłoszeniami flood | `set flood.advert.interval <hours>` |
| Ogłoszenie od razu | `advert` |
| Restart | `reboot` |

**Używaj wartości dla swojego regionu.** W twoim regionie mogły się zmienić
niektóre ustawienia domyślne, na przykład liczba godzin między
ogłoszeniami. Strona [Zalecane ustawienia](/guides/settings/) podaje je dla
każdego regionu, razem z poleceniami do skopiowania. Jej część
[Ograniczaj ruch](/guides/settings/#traffic) dotyczy wszystkich regionów.

**Co jakiś czas ustawiaj zegar.** Przekaźnik bez modułu zegara traci czas przy
każdym zaniku zasilania. Polecenie `clock sync` ustawia go według twojego
telefonu.

**Aktualizuj go przez radio.** Polecenie `start ota` uruchamia aktualizację
firmware na płytkach, które to obsługują. Kroki znajdziesz w
[poradniku o przekaźnikach](/repeater-guide/#update).

## Co wymaga USB {#usb}

Niektóre polecenia działają tylko przez USB, na przykład `set freq` i reset do
ustawień fabrycznych `erase`. Zmiana presetu przez radio może też odciąć ci
dostęp: przekaźnik przestaje wtedy słyszeć twój companion. Preset zmieniaj
przez USB.

Wszystkie polecenia, z opisem działania i wartością początkową, znajdziesz na
stronie [Polecenia CLI](/guides/cli/).
