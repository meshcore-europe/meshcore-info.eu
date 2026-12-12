---
title: Příkazy CLI
layout: cli
lead: Všechny příkazy pro tvůj repeater, room server, senzor nebo companion, seřazené podle toho, co chceš udělat. Přečti si, co příkaz dělá a s jakou hodnotou začíná, doplň vlastní a zkopíruj ho.
description: 'Všechny příkazy firmwaru MeshCore 1.19.0 pro repeatery, room servery, senzory a companiony, seřazené podle úkolu: co dělají, s jakou hodnotou firmware začíná a které uzly je mají.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b746e6d8'
  seeded: '2026-12-12'
  fields: {title: 'a13cc6cb', lead: 'ee254060', description: '5a6ce316'}
  sections: ['b746e6d8']
  blocks: ['0107ac0c', '66c83d82', '25f92f81', 'f28cf8b4']
---

Tyto příkazy odpovídají firmwaru MeshCore 1.19.0 a vycházejí ze zdrojového kódu
firmwaru. U příkazu přidaného v nedávné verzi je uvedeno, jakou verzi potřebuje.
Repeater předává zprávy dál, room server ukládá příspěvky pro skupinu, senzor
hlásí naměřené hodnoty. Room servery, senzory a companiony mají mnoho příkazů
společných. U každého příkazu je uvedeno, které uzly ho mají. „Který uzel?“ ti
ukáže jen příkazy pro tvůj uzel.

Na repeateru, room serveru nebo senzoru je zadáváš přes USB ze svého
počítače, třeba v [sériové konzoli](/firmware/console/) na tomto webu. Aplikace MeshCore je posílá přes mesh. V
[návodu k repeateru](/repeater-guide/#config) najdeš obojí.

Od verze 1.18 má příkazový řádek i companion (uzel, ze kterého píšeš zprávy, spárovaný s telefonem nebo notebookem, nebo s vlastním displejem). Otevři Command Line v nastavení aplikace MeshCore ve verzi 1.50 nebo novější. Kontakt s oprávněním Remote CLI může tvému companionu posílat stejné příkazy přes mesh. Patří k nim i příkazy pro Wi-Fi a PIN.

Výchozí hodnota příkazu je hodnota repeateru. Room server, senzor nebo
companion může začínat s jinou hodnotou. U příkazu, který má jen companion, najdeš jeho vlastní hodnotu.
