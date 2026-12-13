---
title: Comenzi CLI
layout: cli
lead: Toate comenzile pentru repetorul, room server-ul, senzorul sau companion-ul tău, grupate după ce vrei să faci. Citește ce face fiecare și valoarea cu care pornește, completează valoarea ta și copiaz-o.
description: 'Fiecare comandă din firmware-ul MeshCore 1.19.0 pentru repetoare, room servere, senzori și companioni, grupată după sarcină: ce face, valoarea cu care pornește firmware-ul și ce noduri o au.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b746e6d8'
  seeded: '2026-12-13'
  fields: {title: 'a13cc6cb', lead: 'ee254060', description: '5a6ce316'}
  sections: ['b746e6d8']
  blocks: ['0107ac0c', '66c83d82', '25f92f81', 'f28cf8b4']
---

Aceste comenzi corespund firmware-ului MeshCore 1.19.0 și sunt preluate din codul sursă al firmware-ului. Dacă o comandă a apărut într-o versiune recentă, la ea scrie de ce versiune are nevoie. Un repetor transmite mesajele mai departe, un room server păstrează postările unui grup, un senzor raportează valori măsurate. Room serverele, senzorii și companionii au multe comenzi comune. La fiecare comandă scrie ce noduri o au. „Ce nod?” îți arată doar comenzile nodului tău.

Pe un repetor, room server sau senzor, tastezi comenzile prin USB de pe computer, de exemplu în [consola serială](/firmware/console/) de pe acest site. Aplicația MeshCore le trimite prin mesh. În [ghidul pentru repetoare](/repeater-guide/#config) găsești ambele variante.

Începând cu versiunea 1.18, și un companion (nodul de pe care trimiți mesaje, asociat cu telefonul sau laptopul tău, sau cu propriul ecran) are o linie de comandă. Deschide Command Line în setările aplicației MeshCore, versiunea 1.50 sau mai nouă. Un contact cu permisiunea Remote CLI poate trimite companionului tău aceleași comenzi prin mesh. Printre ele sunt și comenzile pentru Wi-Fi și PIN.

Valoarea de pornire a unei comenzi este cea a repetorului. Un room server, un senzor sau un companion poate porni de la altă valoare. O comandă pe care o are doar companionul își arată propria valoare.
