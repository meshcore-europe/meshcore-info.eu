---
title: Primii pași
lead: De la un radio nou la primul tău mesaj pe mesh. Ai nevoie de un mic radio LoRa, de un computer ca să instalezi MeshCore pe el și de un telefon sau laptop pentru aplicație.
description: Instalează MeshCore pe radioul tău din browser, asociază aplicația, setează presetarea radio și regiunea folosite în zona ta și trimite primul tău mesaj.
eyebrow: 6 pași · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Acești pași urmează firmware-ul MeshCore 1.19.0. Numele meniurilor din aplicație pot diferi puțin între versiuni.

Aceste cuvinte revin la fiecare pas:

- O **placă** este micul radio LoRa pe care îl cumperi. LoRa duce mesaje scurte la distanță mare cu puțină energie.
- **Firmware-ul** este software-ul de pe placă. A **flasha** înseamnă a-l instala acolo.
- Un **nod** este o placă pe care rulează MeshCore. Al tău devine un **companion**: nodul de pe care scrii mesaje.
- Un **repetor** este un nod care transmite mai departe mesajele altora.

## 1. Alege o placă {#device}

Alege de pe [pagina de dispozitive](/devices/) o placă la care scrie companion. O asociezi cu telefonul sau laptopul prin Bluetooth sau USB. Unele plăci au ecran și tastatură proprii și funcționează fără telefon.

Ia versiunea de 868 MHz. Antena din cutie este bună.

Placa ta rulează acum Meshtastic? MeshCore îl înlocuiește, iar cele 2 nu pot vorbi între ele.

{{< callout type="warning" >}}
Montează antena înainte să pornești radioul. Un radio LoRa care
emite fără antenă își poate distruge propriul cip.
{{< /callout >}}

## 2. Instalează MeshCore pe ea {#flash}

1. Conectează placa la computer cu un cablu USB de date. Unele cabluri doar încarcă, iar atunci computerul nu vede placa.
2. Deschide [flasherul](/firmware/flasher/) în Chrome, Edge sau Opera.
3. Alege placa ta și **Companion, Bluetooth** ca rol. Alege **Companion, USB** dacă o folosești doar cu cablu.
4. Alege **Instalare nouă** pentru o placă nouă și apasă **Conectează și scrie**. La unele plăci copiezi în schimb un fișier pe placă; flasherul arată cum.

Alege **Actualizare** când instalezi mai târziu o versiune mai nouă. Păstrează contactele și cheia ta, după care ceilalți îți recunosc nodul. O instalare nouă le șterge pe amândouă.

Se oprește la jumătate? Vezi [flasherul web nu funcționează](/support/flasher/).

## 3. Instalează aplicația {#app}

Aplicația oficială MeshCore rulează pe Android, iOS, Windows, macOS și Linux. [Aplicații MeshCore](/apps/) are linkuri către fiecare versiune și spune cât costă. Pe un computer poți folosi și [app.meshcore.nz](https://app.meshcore.nz) în Chrome sau Edge, cu un cablu USB.

Ne place și [KiekR](https://kiekr.app/), o aplicație de mesaje pentru telefon care cartografiază și acoperirea. Este în beta. Pașii următori urmează aplicația oficială.

## 4. Asociază nodul {#pair}

Pornește nodul, deschide aplicația și conectează-te la nod prin Bluetooth. Când
ți se cere un PIN:

- un nod **cu** ecran afișează un PIN; tastează-l pe acela;
- un nod **fără** ecran folosește `123456`.

Apoi dă-i nodului tău un nume. Toată lumea de pe mesh îl poate vedea, așa că lasă deoparte numele complet și adresa, dacă nu vrei să le împărtășești.

## 5. Setează presetarea și regiunea zonei tale {#preset}

**Presetarea este obligatorie.** Ea setează frecvența și alte 3 valori radio. Cu valori diferite de ale nodurilor din jurul tău, nu auzi nimic. În setările radio ale aplicației, alege presetarea folosită în zona ta:

{{< presets >}}

Țara ta nu este în listă? Atunci folosește **EU/UK (Narrow)**. Presetarea ta nu este în aplicație? Tastează-i valorile de mână.

**Setează regiunea dacă zona ta folosește una.** O regiune este un cod scurt pentru zona căreia îi este destinat un mesaj, cum ar fi `nl` pentru Țările de Jos. Un companion nou nu are niciuna, iar în unele zone repetoarele aruncă un mesaj fără regiune. Atunci îi citești pe ceilalți, dar mesajele tale nu trec.

1. Caută-ți zona în [setările recomandate](/guides/settings/) sau întreabă [grupul tău local](/community/) ce cod să folosești.
2. Introdu-l ca regiune implicită, în setările experimentale ale aplicației.

Zona ta nu folosește regiuni? Lasă câmpul gol.

## 6. Salută {#hello}

1. **Anunță-te.** Apasă butonul de anunț din aplicație și alege *flood*. Un *anunț* (advert) este un mesaj scurt cu numele nodului tău. Repetoarele transmit mai departe un anunț flood, ca oamenii aflați mai departe să te poată adăuga.
2. **Scrie pe Public.** Acest canal este deja în aplicație și nu ai nevoie de contacte ca să-l folosești. Oricine primește mesajul tău îl poate citi.
3. **Lasă timp listei tale de contacte.** Cineva apare acolo când anunțul său ajunge la tine. Implicit, repetoarele trimit un anunț flood la fiecare 47 de ore, așa că o listă goală în prima zi este normală.
4. **Adaugă pe cineva de mână.** Nu trebuie să aștepți un anunț: scanează cu aplicația codul QR al nodului său. [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) arată unul pe pagina fiecărui nod pe care l-a auzit.
5. **Trimite un mesaj privat.** Deschide un contact și scrie. Și cealaltă persoană trebuie să te aibă în contacte.
6. **Adaugă un canal.** Atinge cele 3 puncte din dreapta sus în aplicație, alege *Add Channel* și apoi *Join a Hashtag Channel* și tastează numele. Folosește `#test` pentru încercări. [Grupul tău local](/community/) știe ce canale sunt active în zona ta, cum ar fi `#nl`.

Vrei să-i cunoști pe ceilalți față în față? Vezi [întâlnirile](/meetings/) din apropierea ta.

## Când ceva nu merge {#troubleshooting}

- **Aplicația nu îți găsește nodul sau asocierea eșuează.** Placa poate avea versiunea USB. Vezi [Bluetooth și asociere](/support/bluetooth/).
- **Lista ta de contacte rămâne goală după 2 zile.** Vezi [niciun nod sau contact](/support/no-nodes/).
- **Îi citești pe ceilalți și nimeni nu răspunde.** Regiunea ta este primul lucru de verificat. Vezi [mesajele nu ajung](/support/messages/#reach).
- **Altceva.** [Ajutor](/support/) are câte o pagină pentru fiecare problemă, iar [grupul tău local](/community/) cunoaște mesh-ul din jurul tău.
