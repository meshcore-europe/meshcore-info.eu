---
title: Mesaje în grup fără repetor
lead: Pe un traseu montan, pe o barcă sau pe un câmp de festival, s-ar putea să nu ajungă la tine niciun repetor. Nodurile se aud totuși între ele în raza directă, iar un repetor adus de tine te duce mai departe.
description: 'Folosește MeshCore în grup acolo unde nu ajunge niciun repetor: trimite mesaje în raza directă, adu-ți propriul repetor sau folosește Repeat Mode pe 869.495 MHz. Verificat cu firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-13'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Pagina aceasta se bazează pe firmware-ul MeshCore 1.19.0.

## În raza directă {#direct}

Companionii, adică nodurile de pe care trimiți mesaje, se aud între ei fără repetor
atunci când sunt în raza directă. Nu ai nevoie de nimic în plus.

- Pune-i pe toți pe aceeași presetare.
- Pentru mesaje directe, trebuie să-l ai pe celălalt ca contact, și el pe
  tine. Trimite un anunț. În rază, ajunge un anunț cu zero salturi.
- Pentru tot grupul, folosește un canal privat cu o cheie comună sau un canal
  hashtag.

Pereții, dealurile și corpurile oamenilor reduc raza.

## Adu un repetor {#repeater}

Un repetor este un nod care transmite mesajele mai departe. Cel mai bine ajungi
mai departe cu un repetor adus de tine. Instalează firmware-ul de repetor pe o
placă în [flasher](/firmware/flasher/), apoi dă-i presetarea ta, un nume și o
parolă nouă de administrator. Pașii îi găsești în [ghidul pentru repetoare](/repeater-guide/#config).

Pune-l cât mai sus: pe un stâlp de cort, pe un catarg sau pe un deal. Îl poți
alimenta de la o baterie externă sau de la un acumulator.

Nodurile tale își păstrează setările obișnuite. Revii în mesh imediat ce unul
dintre repetoarele lui e în apropiere.

- **Regiune.** Un repetor nou transmite mesajele fără regiune. Aplicația
  cuiva trimite cu o regiune, ca regiune implicită sau pe canal? Adaugă
  regiunea aceea pe repetor sau șterge-o din aplicație.
- **Timp de emisie.** Tastează `set dutycycle 10`. Un repetor pornește cu 50%,
  iar limita din Europa în această bandă este 10%.

Un repetor care se mută strică rutele învățate de nodurile tale. Resetează în
aplicație ruta către un contact sau folosește un canal.

Un [room server](/guides/room-server/) păstrează ultimele 32 de postări pentru
cei care au fost în afara razei. Implicit, nu retransmite.

## Repeat Mode {#repeat-mode}

Când pornești Repeat Mode, și un companion transmite mesajele mai departe.
Funcția există din firmware-ul 1.13 și funcționează doar pe 3 frecvențe: 433.000,
869.495 și 918.000 MHz. În Europa se potrivește doar 869.495 MHz. 433.000 se
află puțin sub banda fără licență, iar 918 are o limită foarte strictă în mare
parte din Europa.

Folosește-l doar ca ultimă soluție, din cauza limitelor sale:

- **Ieși din mesh.** Nicio presetare europeană nu folosește 869.495 MHz. Toți
  cei din grup trec la aceleași 4 valori radio, apoi revin la cele vechi.
- **Folosește o lățime de bandă de 62.5 sau 125 kHz.** Cu 250 kHz depășești
  marginea benzii, care merge de la 869.4 la 869.65 MHz.
- **Cel puțin un nod are Repeat Mode pornit.**
- **Ține grupul mic.** Firmware-ul nu limitează cât de departe e
  transmis un mesaj.
- **Trimite puțin.** Limita legală este 10% din timp, iar companionul nu te
  oprește înainte de 50%.

## Testează acasă {#test}

Configurează totul înainte să pleci. Îndepărtează-te de ceilalți și vezi unde
nu mai ajung mesajele. Încarcă fiecare nod și ia cu tine o baterie de rezervă.

## Urgențe {#emergencies}

Nu te baza pe MeshCore ca să chemi ajutor: s-ar putea să nu fie nimeni în rază,
și nimeni nu e obligat să asculte. La munte, ia cu tine o baliză personală
de localizare (PLB). Pe mare, ia cu tine un PLB și o stație radio VHF.
