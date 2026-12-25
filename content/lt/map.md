---
title: Aprėpties žemėlapiai
layout: map
lead: Pažiūrėk, kur siekia tinklas, kur yra mazgai ir kaip keliauja žinutės. Šiuos žemėlapius prižiūri bendruomenės visoje Europoje.
description: 'Tiesioginiai MeshCore žemėlapiai, aprėpties žemėlapiai ir paketų analizatoriai Europai ir kiekvienai šaliai: matyk mazgus šalia tavęs ir kur siekia mesh tinklas.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'e0c67ce5'
  seeded: '2026-12-25'
  fields: {title: '4b9f20a0', lead: 'fedb89bb', description: '1221974d'}
  sections: ['e0c67ce5']
  blocks: ['e867bc5e', '9d4a2ad8', '763fc710', '290333c4', '9fef7e16']
---

Mazgas atsiranda šiuose žemėlapiuose, kai savininkas jį paskelbia arba kai jį išgirsta *stebėtojas*: mazgas, kuris internetu praneša, ką girdi. Todėl nė vienas žemėlapis nėra pilnas. Analizatoriai rodo srautą, kurį gauna jų stebėtojai: paketus, maršrutus ir kanalų aktyvumą. Tiesioginės žinutės lieka užšifruotos, todėl joks analizatorius nerodo, kas jose parašyta.

Mazgas žemėlapyje yra toje vietoje, kurią nurodė jo savininkas, o ši gali būti klaidinga arba
pasenusi. Flood žinutė vienu metu keliauja keliais maršrutais. Žemėlapyje matomas maršrutas yra
tos kopijos, kuri atkeliavo pirmoji, kelias. Kitų kopijų keliai neįrašomi.

Ar maršrutas žemėlapyje atrodo mažai tikėtinas? Patikrink 2 jo mazgus MeshCore programėlės
funkcija Line of Sight. [Retransliatoriaus vadovas](/repeater-guide/#check-site) parodo, kaip tai padaryti.

Šiems žemėlapiams reikia interneto, o mesh tinklui jo nereikia. Puslapis [Tinklas](/network/) paaiškina, kodėl taip yra.

Turi repeater, mazgą, kuris perduoda žinutes toliau? Nustatyk jo padėtį komandomis `set lat` ir `set lon`, tada žemėlapiai
galės jį parodyti. Kaip tai padaryti, rasi [repeater vadove](/repeater-guide/#config).
