---
title: CLI komandas
layout: cli
lead: Visas komandas tavam retranslatoram, room server, sensoram vai companion, sagrupētas pēc tā, ko vēlies darīt. Izlasi, ko komanda dara un ar kādu vērtību tā sāk, ievadi savu vērtību un nokopē to.
description: 'Katra MeshCore programmaparatūras 1.19.0 komanda retranslatoriem, room server, sensoriem un companion, sagrupēta pēc uzdevuma: ko tā dara, ar kādu vērtību programmaparatūra sāk un kuriem mezgliem tā ir.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b746e6d8'
  seeded: '2026-12-13'
  fields: {title: 'a13cc6cb', lead: 'ee254060', description: '5a6ce316'}
  sections: ['b746e6d8']
  blocks: ['0107ac0c', '66c83d82', '25f92f81', 'f28cf8b4']
---

Šīs komandas atbilst MeshCore programmaparatūras versijai 1.19.0, un tās ņemtas no programmaparatūras pirmkoda. Ja komanda pievienota nesenā versijā, pie tās norādīts, kura versija tai vajadzīga. Retranslators pārsūta ziņas tālāk, room server glabā grupas ierakstus, sensors sūta mērījumus. Room server mezgliem, sensoriem un companion ierīcēm ir daudz kopīgu komandu. Pie katras komandas norādīts, kuros mezglos tā ir pieejama. "Kurš mezgls?" rāda tikai tavam mezglam pieejamās komandas.

Retranslatorā, istabas serverī vai sensorā tu komandas ievadi no datora pa USB, piemēram, šīs vietnes [seriālajā konsolē](/firmware/console/). MeshCore lietotne tās nosūta pa mesh tīklu.
[Retranslatora ceļvedī](/repeater-guide/#config) parādīti abi veidi.

Kopš versijas 1.18 komandrinda ir arī companion. Companion ir mezgls, no kura tu sūti ziņas. Tas ir savienots pārī ar tavu tālruni vai klēpjdatoru, vai tam ir savs ekrāns. Atver Command Line MeshCore lietotnes iestatījumos (lietotnes versija 1.50 vai jaunāka). Kontakts ar Remote CLI atļauju var sūtīt tavam companion tās pašas komandas pa mesh tīklu. Tas attiecas arī uz Wi-Fi un PIN komandām.

Komandas sākotnējā vērtība ir retranslatora vērtība. Istabas serverim, sensoram vai
kompanjonam tā var būt cita. Komanda, kas ir tikai kompanjonam, rāda savu vērtību.
