---
title: Lista kontrolna przekaźnika
lead: Sprawdź przekaźnik, zanim trafi na górę. Przy każdym punkcie znajdziesz, co sprawdzić, jakim poleceniem to zobaczysz i który poradnik to wyjaśnia.
description: 'Lista kontrolna dla przekaźnika MeshCore, zanim trafi na dach lub maszt: co sprawdzić przez USB, jak go zamontować i jaki test zrobić przed odejściem.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-12'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

Do przekaźnika na dachu trudno się dostać, więc sprawdź go, póki jeszcze leży na twoim biurku.
[Przewodnik po przekaźnikach](/repeater-guide/) opisuje każdy krok. Wartości,
takie jak preset i limity skoków, znajdziesz w
[ustawieniach dla twojej okolicy](/guides/settings/). Polecenia wpisuj przez USB,
na przykład w [konsoli szeregowej](/firmware/console/). Ta lista dotyczy
firmware MeshCore 1.19.0.

## Zanim zaczniesz {#start}

- [ ] [Mapy zasięgu](/map/) lub twoja [lokalna grupa](/community/) wskazują,
      że w okolicy potrzebny jest przekaźnik. Zobacz [Czy go potrzebujesz?](/repeater-guide/#need)
- [ ] Właściciel obiektu wyraził zgodę, a ty masz dostęp do przekaźnika
      w celu konserwacji. Zobacz [Przekaźnik na twoim budynku](/guides/host-a-repeater/).
- [ ] Akumulator i panel są dobrane do najgorszego zimowego miesiąca. Zobacz
      [Zasilanie i dobór paneli słonecznych](/repeater-guide/#power).

## Na biurku, przez USB {#usb}

- [ ] Na płytce działa firmware **Repeater**: `ver` pokazuje jego wersję. Zobacz
      [Konfiguracja](/repeater-guide/#config).
- [ ] Na płytce nRF52 odpowiedź na `get bootloader.ver` zawiera `OTAFIX`.
      Zobacz [Aktualizacja przez radio](/repeater-guide/#update).
- [ ] `get radio` pokazuje preset dla twojej okolicy.
- [ ] `get dutycycle` pokazuje 10. Zobacz [Duty cycle](/repeater-guide/#duty-cycle).
- [ ] `get tx` razem z zyskiem twojej anteny nie przekracza 500 mW e.r.p. Zobacz
      [Moc: e.r.p. i twoja antena](/repeater-guide/#erp).
- [ ] Hasło administratora nie brzmi już `password`.
- [ ] `get guest.password` pokazuje hasło.
- [ ] `get name` pokazuje nazwę, której twoja lokalna grupa używa dla swoich przekaźników.
- [ ] `get lat` i `get lon` pokazują położenie miejsca instalacji.
- [ ] `get owner.info` pokazuje, jak inni operatorzy mogą się z tobą skontaktować.
- [ ] `region` pokazuje regiony twojej okolicy. `get flood.max.advert`
      i `get flood.max.unscoped` pokazują jej limity skoków. Zobacz
      [Ogranicz ruch](/guides/settings/#traffic).
- [ ] Klucz prywatny z `get prv.key` przechowujesz w bezpiecznym miejscu.
- [ ] `clock` pokazuje aktualny czas w UTC.
- [ ] Przy zasilaniu z paneli słonecznych `powersaving` pokazuje `on`.

## Na dachu {#roof}

- [ ] Antena jest podłączona, zanim przekaźnik dostanie zasilanie.
- [ ] Antena stoi pionowo na szczycie masztu, z dala od metalu. Zobacz
      [Montaż](/guides/antenna/#mounting).
- [ ] Każde złącze zewnętrzne jest uszczelnione, a kabel ma pętlę okapową.
- [ ] Obudowa jest zamknięta i ma otwór wentylacyjny lub odpływowy. Zobacz
      [Sprzęt](/repeater-guide/#hardware).
- [ ] Na skrzynce jest etykieta z informacją, jak się z tobą skontaktować, i z linkiem
      `meshcore-info.eu/found`. Wyjaśnia znalazcy,
      [czym jest ta skrzynka](/found-a-repeater/).

## Zanim odejdziesz {#leave}

- [ ] Z pewnej odległości twój companion łączy się w aplikacji z przekaźnikiem.
- [ ] Wysłałeś `advert`, więc węzły w całej siatce dowiadują się o przekaźniku.
- [ ] Twoja [lokalna grupa](/community/) wie, że przekaźnik działa.
