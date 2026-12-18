---
title: Einen privaten Kanal anlegen
lead: Ein privater Kanal ist ein Gruppenchat für die Menschen, die du auswählst. Leg ihn in der App an, teil seinen Schlüssel mit ihnen, und nur sie können ihn lesen.
description: 'Einen privaten MeshCore-Kanal anlegen: in der App erstellen, den Schlüssel als QR-Code teilen, einen geteilten Kanal hinzufügen, und was andere noch davon sehen. Geprüft mit Firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '80089642'
  seeded: '2026-12-18'
  fields: {title: '27d3172f', lead: '593be167', description: '7ef445ed'}
  sections: ['f9c5a859', 'a9ae9c5d', '193dbeb7', '9216f733', 'd3100a03']
  blocks: ['587fe5be', '7ddf7c87', 'ccc2006b', '9f0f565b', '03a12842', 'abb2ee55', '1ee8d724', '828ca75b', '531d0f68', '0c0e598e', '092d9e7e', 'cc9a15dc', '1b5d9d77', 'ba483815', '4620754d', 'e1173402', '00e62ccd', '3a8ed65e', '608facbe', '0dcfcae6']
---

Diese Seite bezieht sich auf die MeshCore-Firmware 1.19.0. Menünamen können sich
je nach App-Version etwas unterscheiden.

Ein Kanal ist ein Name und ein Schlüssel. Public und die Hashtag-Kanäle, etwa
`#utrecht`, haben einen Schlüssel, den jeder kennen darf. Ein privater Kanal
bekommt einen zufälligen Schlüssel, und nur die Menschen, denen du ihn gibst,
können mitlesen.

## Den Kanal anlegen {#make}

1. Öffne die Kanäle in der App und tippe auf die Schaltfläche zum Hinzufügen.
2. Wähle, einen privaten Kanal zu erstellen, und gib ihm einen Namen.
3. Die App erzeugt einen zufälligen Schlüssel dafür. Du kannst sofort darin senden.

Der Name ist nur eine Bezeichnung auf deinem eigenen Knoten. Der Schlüssel
entscheidet, wer den Kanal liest, also sind zwei private Kanäle mit demselben
Namen trotzdem zwei Kanäle.

## Den Schlüssel teilen {#share}

Öffne den Kanal und teile ihn. Die App zeigt einen QR-Code mit dem Namen und dem
Schlüssel.

- **Zeig den QR-Code** den Menschen, die du dabeihaben willst, zum Beispiel bei
  einem [Treffen](/meetings/).
- **Schick den Schlüssel** nur über einen Chat, dem du vertraust, oder als private
  Nachricht über das Mesh. Poste ihn nie in einem Kanal, einem Gruppenchat oder
  einem Forum.

Alle, die den Schlüssel haben, können den Kanal lesen und darin schreiben, und
können den Schlüssel weitergeben. Du kannst ihn nicht zurücknehmen. Um jemanden
auszuschließen, leg einen neuen Kanal an und teile seinen Schlüssel nur mit den
anderen.

## Einen geteilten Kanal hinzufügen {#add}

1. Öffne die Kanäle in der App und tippe auf die Schaltfläche zum Hinzufügen.
2. Scanne den QR-Code, oder wähle, einem privaten Kanal beizutreten, und tippe
   Namen und Schlüssel ein.
3. Nachrichten im Kanal erscheinen ab jetzt. Die vorher gesendeten bekommst du
   nicht.

Ein Knoten hat eine feste Zahl an Kanalplätzen, von 8 bis 40 auf den meisten Boards. Sind
sie voll, entferne einen Kanal, den du nicht mehr nutzt.

## Wer ihn lesen kann {#who}

Nur Knoten mit dem Schlüssel können eine Nachricht lesen. Die Repeater leiten sie
weiter, ohne sie zu lesen, wie eine [private Nachricht](/support/private-message/).

Was andere trotzdem sehen und was [Observer](/network/) an die Karten melden:

- dass eine Kanalnachricht rausging, wann und über welche Repeater;
- einen Hinweis von 1 Byte auf den Schlüssel, viel zu kurz, um den Schlüssel herauszufinden.

Den Namen des Kanals, den Text und wer ihn schrieb, sehen sie nicht.

Im Kanal ist ein Name kein Beweis. Jeder mit dem Schlüssel kann unter jedem
Namen schreiben, also nimm für etwas, das nur eine Person sagen darf, eine
[private Nachricht](/support/private-message/).

Eine Kanalnachricht geht immer als Flood raus, sie belegt also Sendezeit im ganzen
Gebiet. Halte Nachrichten kurz.

Weiter: [einen Repeater erreichen](/support/reach-repeater/).
