---
title: Kmandi tas-CLI
layout: cli
lead: Kull kmand għar-repeater, ir-room server, is-sensor jew il-companion tiegħek, miġbur skont x'trid tagħmel. Aqra x'jagħmel u l-valur li jibda bih, imla l-valur tiegħek u kkopjah.
description: 'Kull kmand tal-firmware MeshCore 1.19.0 għal repeaters, room servers, sensuri u companions, miġbur skont il-kompitu: x''jagħmel, il-valur li bih jibda l-firmware, u liema nodes għandhom.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b746e6d8'
  seeded: '2026-12-13'
  fields: {title: 'a13cc6cb', lead: 'ee254060', description: '5a6ce316'}
  sections: ['b746e6d8']
  blocks: ['0107ac0c', '66c83d82', '25f92f81', 'f28cf8b4']
---

Dawn il-kmandi jsegwu l-firmware ta' MeshCore 1.19.0, kif jidhru fil-kodiċi sors tal-firmware. Kmand li ġie miżjud f'verżjoni riċenti jgħid liema verżjoni jeħtieġ. Repeater jgħaddi l-messaġġi lil hinn, room server iżomm il-posts ta' grupp, sensor jibgħat il-qisien tiegħu. Ir-room servers, is-sensors u l-companions għandhom ħafna kmandi komuni. Kull kmand jgħid f'liema nodes jinsab. "Liema node?" juri biss il-kmandi tan-node tiegħek.

Fuq repeater, room server jew sensor, tittajpjahom mill-kompjuter tiegħek bl-USB,
pereżempju fil-[console serjali](/firmware/console/) ta' dan is-sit. L-app MeshCore tibgħathom minn fuq il-mesh. Il-[gwida
tar-repeater](/repeater-guide/#config) turi ż-żewġ modi.

Mill-verżjoni 1.18, il-companion (in-node li minnu tibgħat il-messaġġi, imqabbad mat-telefon jew mal-laptop tiegħek, jew
b'skrin tiegħu stess) għandu wkoll
command line. Iftaħ Command Line fis-settings tal-app MeshCore, verżjoni 1.50 jew
aktar riċenti. Kuntatt bil-permess Remote CLI jista' jibgħat l-istess kmandi
lill-companion tiegħek minn fuq il-mesh. Dan jinkludi l-kmandi tal-Wi-Fi u tal-PIN.

Il-valur li bih jibda kmand huwa dak tar-repeater. Room server, sensor jew
companion jista' jibda b'valur ieħor. Kmand li jeżisti biss fuq companion juri l-valur tiegħu stess.
