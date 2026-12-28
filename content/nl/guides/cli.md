---
title: CLI-commando's
layout: cli
lead: Alle commando's voor je repeater, room server, sensor of companion, gegroepeerd op wat je wilt doen. Lees wat elk commando doet en met welke waarde het begint, vul je eigen waarde in en kopieer het.
description: 'Alle commando''s van MeshCore firmware 1.19.0 voor repeaters, room servers, sensoren en companions, gegroepeerd per taak: wat ze doen, met welke waarde de firmware start en welke nodes ze hebben.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '2f18380e'
  seeded: '2026-12-28'
  fields: {title: 'a13cc6cb', lead: 'ee254060', description: '5a6ce316'}
  sections: ['2f18380e']
  blocks: ['0107ac0c', '66c83d82', '25f92f81', '943afbc7', 'f28cf8b4']
---

Deze commando's gelden voor MeshCore firmware 1.19.0 en komen uit de broncode van de firmware.
Bij een commando dat in een recente versie is toegevoegd, staat welke versie ervoor nodig is.
Een repeater geeft berichten door, een room server bewaart berichten voor een groep,
een sensor geeft metingen door. Room servers, sensoren en companions hebben veel commando's gemeen.
Bij elk commando staat op welke nodes het werkt. "Welke node?" toont alleen de commando's
voor jouw node.

Op een repeater, room server of sensor typ je de commando's via USB vanaf je
computer, bijvoorbeeld in de [seriële console](/firmware/console/) op deze site. Via de MeshCore-app verstuur je ze over de mesh. In de
[repeatergids](/repeater-guide/#config) zie je beide manieren.

Sinds 1.18 heeft ook een companion (de node waarmee je berichten stuurt, gekoppeld aan je telefoon of laptop, of
met een eigen scherm) een opdrachtregel. Open Command Line in de instellingen van de MeshCore-app, versie 1.50 of
nieuwer. Een contact met het recht Remote CLI kan dezelfde commando's via de mesh naar
je companion sturen. Dat geldt ook voor de commando's voor wifi en de pincode.

Een companion met een wifi-build krijgt zijn netwerk via commando's: `set wifi.ssid <name>`, `set wifi.pwd <password>` en daarna `reboot`. Met `get wifi.status` zie je of hij verbonden is, en welk adres hij in je netwerk heeft. De app verbindt met dat adres op poort 5000.

De beginwaarde van een commando is die van de repeater. Een room server, sensor
of companion kan met een andere waarde beginnen. Bij een commando dat alleen een
companion heeft, staat zijn eigen beginwaarde.
