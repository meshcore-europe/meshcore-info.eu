---
title: Príkazy CLI
layout: cli
lead: Všetky príkazy pre tvoj repeater, room server, senzor alebo companion, zoradené podľa toho, čo chceš urobiť. Prečítaj si, čo príkaz robí a s akou hodnotou začína, doplň vlastnú a skopíruj ho.
description: 'Všetky príkazy firmvéru MeshCore 1.19.0 pre repeatery, room servery, senzory a companiony, zoradené podľa úlohy: čo robia, akou hodnotou firmvér začína a ktoré uzly ich majú.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b746e6d8'
  seeded: '2026-12-12'
  fields: {title: 'a13cc6cb', lead: 'ee254060', description: '5a6ce316'}
  sections: ['b746e6d8']
  blocks: ['0107ac0c', '66c83d82', '25f92f81', 'f28cf8b4']
---

Tieto príkazy zodpovedajú firmvéru MeshCore 1.19.0 a vychádzajú zo zdrojového kódu firmvéru. Pri príkaze pridanom v novšej verzii nájdeš, ktorú verziu potrebuje. Repeater posiela správy ďalej, room server ukladá príspevky pre skupinu, senzor hlási namerané hodnoty. Room servery, senzory a companiony majú veľa spoločných príkazov. Pri každom príkaze nájdeš, ktoré uzly ho majú. „Ktorý uzol?“ ti ukáže iba príkazy pre tvoj uzol.

Na repeateri, room serveri alebo senzore ich zadávaš z počítača cez USB, napríklad v [sériovej konzole](/firmware/console/) na tomto webe. Aplikácia MeshCore ich posiela cez sieť mesh. V [príručke k repeateru](/repeater-guide/#config) nájdeš oba spôsoby.

Od verzie 1.18 má príkazový riadok aj companion (uzol, z ktorého posielaš správy, spárovaný s tvojím telefónom alebo laptopom, prípadne s vlastnou obrazovkou). Command Line otvoríš v nastaveniach aplikácie MeshCore, vo verzii 1.50 alebo novšej. Kontakt s oprávnením Remote CLI môže tvojmu companionu posielať tie isté príkazy cez sieť mesh. Patria k nim aj príkazy pre Wi-Fi a PIN.

Uvedená počiatočná hodnota príkazu platí pre repeater. Room server, senzor alebo companion môže začínať s inou hodnotou. Pri príkaze, ktorý má iba companion, je uvedená jeho vlastná hodnota.
