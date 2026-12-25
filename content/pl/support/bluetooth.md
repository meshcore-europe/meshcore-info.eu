---
title: Aplikacja nie znajduje węzła albo traci z nim połączenie
lead: 'Aplikacja MeshCore nie widzi twojego węzła przez Bluetooth, parowanie się nie udaje albo połączenie ciągle się zrywa. Najpierw sprawdź firmware: to najczęstsza przyczyna.'
description: Aplikacja MeshCore nie znajduje węzła przez Bluetooth? Sprawdź wgrany firmware, kod parowania, stare parowanie w telefonie i tryb ratunkowy. Sprawdzone z firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Ta strona opisuje firmware MeshCore 1.19.0.

## 1. Sprawdź, czy na płytce jest companion Bluetooth {#firmware}

Tylko firmware companion dla Bluetooth łączy się z aplikacją przez Bluetooth.

- **Companion USB** działa wyłącznie przez kabel.
- **Przekaźnik i room server** w ogóle nie mają Bluetooth. Łączysz się z nimi
  przez siatkę ze swojego companiona albo przez USB w
  [konsoli szeregowej](/firmware/console/).

Wgraj firmware ponownie [flasherem](/firmware/flasher/) i wybierz companion dla
Bluetooth.

## 2. Kod parowania {#pin}

Aplikacja prosi o PIN. Płytka z ekranem go wyświetla. Bez ekranu domyślny PIN
to `123456`.

## 3. Parowanie ciągle się nie udaje {#pairing}

Telefon może wciąż pamiętać stare parowanie, na przykład po ponownym wgraniu
firmware na płytkę. Usuń węzeł z ustawień Bluetooth telefonu, wyłącz
i włącz Bluetooth, a potem sparuj ponownie.

## 4. Połączenie ciągle się zrywa {#drops}

Trzymaj telefon blisko węzła. Heltec V3 ma małą wbudowaną antenę Bluetooth.
Jej zasięg to tylko kilka metrów.

## 5. Nic nie pomaga {#rescue}

**Niektóre płytki mają przycisk użytkownika**, na przykład część płytek RAK
i Heltec T114. Przytrzymaj go w ciągu pierwszych 8 sekund po starcie płytki.
Companion otworzy wtedy konsolę ratunkową przez USB. W konsoli na
[flasher.meshcore.io](https://flasher.meshcore.io) polecenie `set pin <pin>`
ustawia nowy PIN Bluetooth, a `erase` czyści urządzenie.

**Zacznij od nowa.** We flasherze wyczyść pamięć flash i ponownie wgraj
companion dla Bluetooth. To usuwa też twój klucz i kontakty. Jeśli aplikacja
wciąż się łączy, najpierw wyeksportuj ustawienia, a potem je zaimportuj.

**Dalej nie działa?** Zapytaj swoją [lokalną grupę](/community/) albo przejrzyj
inne [problemy](/support/).
