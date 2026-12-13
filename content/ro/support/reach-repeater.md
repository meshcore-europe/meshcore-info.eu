---
title: Conectează-te la un repetor
lead: 'Ajungi la un repetor prin mesh, de pe companionul tău: te autentifici cu parola lui și îi citești starea. Prin Bluetooth nu te poți conecta la un repetor.'
description: 'Conectează-te la un repetor MeshCore: te autentifici prin mesh din aplicație ca invitat sau admin, verifici că răspunde și urmărești ruta până la el. Verificat cu firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '58a1365d'
  seeded: '2026-12-13'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '37a97b1a', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', '9e32cba7', '0dfff463', '4d146221']
---

Această pagină descrie firmware-ul MeshCore 1.19.0. Numele meniurilor pot
diferi puțin de la o versiune a aplicației la alta.

Un repetor nu are Bluetooth. Ajungi la el prin mesh sau prin cablu:

- **Prin mesh**, din aplicația de pe companionul tău. Merge de oriunde
  ajunge mesh-ul.
- **Prin USB**, cu un cablu, în [consola serială](/firmware/console/).

## Autentifică-te prin mesh {#login}

1. Caută repetorul în contactele tale. Apare după ce anunțul lui a ajuns
   la tine. Repetoarele trimit câte unul la fiecare 47 de ore.
2. Deschide-l și autentifică-te.
   - Ca **invitat**, cu parola de invitat, sau fără parolă dacă nu are.
     Îi vezi starea și vecinii.
   - Cu **parola doar pentru citire**, dacă proprietarul a setat una. Îi vezi
     și senzorii. Repetoarele au această parolă începând cu 1.19.
   - Ca **admin**, cu parola de admin. Îi poți schimba și setările.
     Vezi [administrarea unui repetor](/support/manage-repeater/).
3. După ce ai intrat, cere-i starea: bateria, de cât timp funcționează
   și câte pachete a trimis și a auzit.

Fiecare cerere înseamnă trafic în mesh. Autentifică-te când ai nevoie, nu la intervale fixe.

## Verifică dacă răspunde {#ping}

Răspunsul la autentificare este verificarea: repetorul te-a auzit, iar tu l-ai
auzit pe el. Dacă nu primești răspuns, unul dintre cele două sensuri nu a mers.
Încearcă din nou dintr-un loc mai înalt sau verifică ruta, cum scrie mai jos.

**Urmărește ruta.** Din aplicație poți trimite un trace pe ruta către un contact.
Fiecare repetor de pe drum adaugă cât de bine l-a auzit pe cel dinainte. Așa
vezi care salt e slab.

## Nu răspunde {#fails}

- **Parola e greșită.** Un repetor nu răspunde deloc la o parolă greșită,
  așa că pare să fie în afara razei.
- **E în afara razei.** Vezi
  [niciun nod sau contact](/support/no-nodes/#reach) ca să afli cum găsești
  un repetor în rază.
- **Ruta către el s-a întrerupt.** Resetează ruta către repetor în aplicație,
  ca următoarea autentificare să se facă prin flood.

Mai departe: [administrarea unui repetor](/support/manage-repeater/).
