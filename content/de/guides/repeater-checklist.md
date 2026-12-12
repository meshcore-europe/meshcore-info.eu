---
title: Repeater-Checkliste
lead: Prüf deinen Repeater, bevor er nach oben kommt. Jede Zeile nennt, was du prüfst, den Befehl, der es anzeigt, und die Anleitung, die es erklärt.
description: 'Eine Checkliste für einen MeshCore-Repeater, bevor er auf ein Dach oder einen Mast kommt: was du über USB prüfst, wie du ihn montierst und der Test, bevor du gehst.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-12'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

Ein Repeater auf dem Dach ist schwer zu erreichen. Prüfe ihn deshalb, solange er noch auf deinem Schreibtisch liegt. Der [Repeater-Leitfaden](/repeater-guide/) erklärt jeden Schritt. Die Werte, etwa das Preset und die Hop-Limits, findest du in den [Einstellungen für deine Gegend](/guides/settings/). Gib die Befehle über USB ein, zum Beispiel in der [seriellen Konsole](/firmware/console/). Diese Liste gilt für die MeshCore-Firmware 1.19.0.

## Bevor du anfängst {#start}

- [ ] Die [Abdeckungskarten](/map/) oder deine [lokale Gruppe](/community/) zeigen,
      dass die Gegend einen Repeater braucht. Siehe [Brauchst du einen?](/repeater-guide/#need)
- [ ] Der Eigentümer des Standorts ist einverstanden, und du kommst für die Wartung
      an den Repeater heran. Siehe [Ein Repeater auf deinem Gebäude](/guides/host-a-repeater/).
- [ ] Akku und Solarpanel sind für den schlechtesten Wintermonat ausgelegt. Siehe
      [Strom und Solarauslegung](/repeater-guide/#power).

## Am Schreibtisch, über USB {#usb}

- [ ] Auf dem Board läuft die **Repeater**-Firmware: `ver` zeigt ihre Version. Siehe
      [Einrichten](/repeater-guide/#config).
- [ ] Auf einem nRF52-Board enthält die Antwort auf `get bootloader.ver` den Text
      `OTAFIX`. Siehe [Über Funk aktualisieren](/repeater-guide/#update).
- [ ] `get radio` zeigt das Preset deiner Gegend.
- [ ] `get dutycycle` zeigt 10. Siehe [Duty Cycle](/repeater-guide/#duty-cycle).
- [ ] `get tx` und dein Antennengewinn ergeben zusammen höchstens 500 mW e.r.p. Siehe
      [Leistung: e.r.p. und deine Antenne](/repeater-guide/#erp).
- [ ] Das Admin-Passwort ist nicht mehr `password`.
- [ ] `get guest.password` zeigt ein Passwort.
- [ ] `get name` zeigt den Namen, den deine lokale Gruppe für ihre Repeater verwendet.
- [ ] `get lat` und `get lon` zeigen die Position des Standorts.
- [ ] `get owner.info` zeigt, wie andere Betreiber dich erreichen.
- [ ] `region` zeigt die Regionen deiner Gegend. `get flood.max.advert` und
      `get flood.max.unscoped` zeigen die Hop-Limits deiner Gegend. Siehe
      [Datenverkehr gering halten](/guides/settings/#traffic).
- [ ] Du hast den privaten Schlüssel aus `get prv.key` sicher aufbewahrt.
- [ ] `clock` zeigt die aktuelle Zeit in UTC.
- [ ] Bei Solarbetrieb zeigt `powersaving` den Wert `on`.

## Auf dem Dach {#roof}

- [ ] Die Antenne ist angeschlossen, bevor der Repeater Strom bekommt.
- [ ] Die Antenne steht senkrecht oben auf dem Mast, mit Abstand zu Metall. Siehe
      [Montage](/guides/antenna/#mounting).
- [ ] Jeder Steckverbinder im Freien ist abgedichtet, und das Kabel hat eine Tropfschlaufe.
- [ ] Das Gehäuse ist geschlossen und hat eine Belüftungs- oder Ablauföffnung. Siehe
      [Hardware](/repeater-guide/#hardware).
- [ ] Ein Aufkleber auf dem Gehäuse sagt, wie man dich erreicht, und nennt den Link
      `meshcore-info.eu/found`. Er erklärt einem Finder,
      [was es mit dem Gehäuse auf sich hat](/found-a-repeater/).

## Bevor du gehst {#leave}

- [ ] Aus der Entfernung erreicht dein Companion den Repeater in der App.
- [ ] Du hast `advert` gesendet, damit Knoten im ganzen Mesh den Repeater kennen.
- [ ] Deine [lokale Gruppe](/community/) weiß, dass er läuft.
