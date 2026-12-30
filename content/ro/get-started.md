---
title: Primii pași
lead: De la un radio nou la primul tău mesaj pe mesh. Ai nevoie de un mic radio LoRa, de un computer ca să instalezi MeshCore pe el și de un telefon sau laptop pentru aplicație.
description: Instalează MeshCore pe radioul tău din browser, asociază aplicația, setează presetarea radio și regiunea folosite în zona ta și trimite primul tău mesaj.
eyebrow: 6 pași · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Pașii aceștia sunt scriși pentru firmware-ul MeshCore 1.19.0. În versiunea ta de aplicație, meniurile se pot numi puțin altfel.

Aceste cuvinte revin la fiecare pas:

- O **placă** este micul dispozitiv LoRa pe care îl cumperi. LoRa este o tehnică radio care trimite mesaje scurte la distanță mare și consumă puțină energie.
- **Firmware-ul** este software-ul care rulează pe placă. Când îl pui acolo, asta se numește **a flasha**.
- Un **nod** este o placă cu MeshCore. Nodul de pe care îți trimiți propriile mesaje se numește **companion**.
- Un **repetor** este un nod care transmite mai departe mesajele altora.

## 1. Alege o placă {#device}

Pe [pagina de dispozitive](/devices/) scrie la fiecare placă la ce este bună. Alege una la care scrie companion. O asociezi cu telefonul sau laptopul prin Bluetooth sau USB. Există și plăci cu ecran și tastatură proprii, iar pentru ele nu ai nevoie de telefon.

Ia versiunea pentru 868 MHz. Cu antena din cutie poți începe liniștit.

Ai acum Meshtastic pe placă? Atunci îl înlocuiești cu MeshCore. După aceea nu mai poți vorbi cu noduri Meshtastic.

{{< callout type="warning" >}}
Montează întotdeauna mai întâi antena și abia apoi pornește placa. Când un radio LoRa emite fără antenă, cipul se poate strica.
{{< /callout >}}

## 2. Instalează MeshCore pe ea {#flash}

1. Conectează placa la computer cu un cablu USB. Dacă computerul nu vede placa, încearcă alt cablu. Unele cabluri pot doar să încarce.
2. Deschide [flasherul](/firmware/flasher/) în Chrome, Edge sau Opera.
3. Alege placa ta și apoi rolul **Companion, Bluetooth**. Dacă o vei folosi doar cu cablu, alege **Companion, USB**.
4. La o placă nouă, alege **Instalare nouă** și apasă **Conectează și scrie**. La unele plăci copiezi chiar tu un fișier pe placă. Flasherul îți arată atunci cum se face.

Dacă vrei mai târziu o versiune mai nouă, alege **Actualizare**. Așa îți păstrezi contactele și cheia după care ceilalți îți recunosc nodul. Cu o instalare nouă le pierzi pe amândouă.

Dacă nu merge, vezi [flasherul web nu funcționează](/support/flasher/).

## 3. Instalează aplicația {#app}

Aplicația oficială MeshCore există pentru Android, iOS, Windows, macOS și Linux. La [Aplicații MeshCore](/apps/) găsești toate versiunile și cât costă. Pe un computer nu trebuie să instalezi nimic: deschide [app.meshcore.nz](https://app.meshcore.nz) în Chrome sau Edge și conectează nodul cu un cablu USB.

Ne place și [KiekR](https://kiekr.app/). Cu această aplicație trimiți mesaje și vezi pe o hartă unde ai acoperire. KiekR este încă în beta și doar pentru telefon. Pașii următori sunt despre aplicația oficială.

## 4. Asociază nodul {#pair}

Pornește nodul, deschide aplicația și conectează-te prin Bluetooth. Dacă aplicația cere un PIN, îl găsești pe ecranul nodului. Dacă nodul nu are ecran, PIN-ul este `123456`.

Apoi dă-i nodului un nume. Toată lumea din mesh vede numele, așa că mai bine nu folosi numele tău complet sau adresa.

## 5. Setează-ți presetarea și regiunea {#preset}

Radioul tău trebuie să aibă aceleași valori ca nodurile din jurul tău, altfel nu auzi nimic. Pentru asta există **presetările**: 1 alegere pune corect toate valorile. În setările radio ale aplicației, alege presetarea folosită în apropierea ta.

{{< presets >}}

Dacă țara ta nu este în listă, alege **EU/UK (Narrow)**. Dacă presetarea ta lipsește din aplicație, poți introduce valorile și de mână.

În unele zone ai nevoie și de o **regiune**. Este un cod scurt pentru zona în care trebuie să ajungă mesajul tău, cum ar fi `nl` pentru Țările de Jos. Un companion nou nu are încă niciuna. Atunci poți citi ce scriu ceilalți, dar repetoarele care se uită la regiune nu îți transmit mai departe mesajele.

1. Caută-ți zona în [setările recomandate](/guides/settings/) sau întreabă [grupul tău local](/community/) de ce cod ai nevoie.
2. Introdu codul în aplicație ca regiune implicită. Câmpul se află în setările experimentale.

Dacă în apropierea ta nu se folosesc regiuni, lasă câmpul gol.

## 6. Salută {#hello}

1. **Arată că ești aici.** Apasă butonul de anunț din aplicație și alege *flood*. Un *anunț* (advert) este un mesaj scurt cu numele nodului tău. Repetoarele îl transmit mai departe, ca să te poată adăuga și oamenii aflați mai departe.
2. **Scrie ceva pe Public.** Acest canal este deja în aplicația ta. Nu ai nevoie de contacte pentru el, iar oricine primește mesajul tău îl poate citi.
3. **Lasă puțin timp listei de contacte.** Vezi pe cineva abia după ce ai primit un anunț de la nodul său. Implicit, repetoarele trimit unul la fiecare 47 de ore, așa că în prima zi lista poate fi încă goală.
4. **Adaugă chiar tu pe cineva.** Se poate și fără anunț: scanează cu aplicația codul QR al nodului. Pe [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) îl găsești pe pagina fiecărui nod auzit acolo.
5. **Trimite un mesaj privat.** Deschide un contact și tastează mesajul. Și cealaltă persoană trebuie să te aibă în contacte.
6. **Adaugă un canal.** Atinge cele 3 puncte din dreapta sus, alege *Adaugă canal* și apoi *Alătura-te unui canal hashtag* și tastează numele. Pentru un test folosește `#test`. [Grupul tău local](/community/) știe ce canale există în zona ta, cum ar fi `#nl`.

Vrei să-i cunoști pe ceilalți și față în față? Vezi dacă este o [întâlnire](/meetings/) în apropierea ta.

## Când ceva nu merge {#troubleshooting}

- **Aplicația nu îți găsește nodul sau asocierea eșuează.** Poate ai pus pe placă versiunea USB. Citește mai departe la [Bluetooth și asociere](/support/bluetooth/).
- **Lista ta de contacte este goală și după 2 zile.** Citește mai departe la [niciun nod sau contact](/support/no-nodes/).
- **Îi citești pe ceilalți, dar nimeni nu răspunde.** Verifică mai întâi dacă regiunea ta este corectă. Citește mai departe la [mesajele nu ajung](/support/messages/#reach).
- **Altceva.** La [Ajutor](/support/) este câte o pagină pentru fiecare problemă, iar [grupul tău local](/community/) cunoaște mesh-ul din jurul tău.
