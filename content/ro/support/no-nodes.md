---
title: Nu apare niciun nod sau contact
lead: Companionul tău e pornit, aplicația e conectată, dar lista de contacte rămâne goală. Verifică aceste 4 lucruri, începând cu cel mai probabil.
description: MeshCore nu arată niciun nod sau contact? Verifică presetarea radio, trimite un anunț flood, caută un repetor în rază și verifică ceasul. Verificat cu firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '269e2e62'
  seeded: '2026-12-25'
  fields: {title: 'f2065b3e', lead: 'c6cf143e', description: '9a6d88cf'}
  sections: ['83a99ea7', 'c9471222', '2697fe93', 'e7d1fd3c', '0e4e6163', 'eb515a45']
  blocks: ['83a99ea7', '55d07a06', '581cdc25', 'b48d4393', '7b901d1b', '2b8e3c89', '7b43ed6d', 'cdf7970e', '51486804', 'c545c4d1', 'd8fb9e38', 'ec98b4ee', '7a403f9b', '198356de', 'ed578a03']
---

Pagina aceasta urmează firmware-ul MeshCore 1.19.0.

## 1. Verifică-ți presetarea {#preset}

Două noduri se aud între ele doar dacă folosesc aceeași frecvență, lățime de bandă,
factor de împrăștiere și rată de codare. Împreună, acestea formează presetarea radio.
Dacă una dintre ele diferă, nodul tău nu aude absolut nimic, oricât de aproape ar fi celelalte.

Caută în [setările pentru zona ta](/guides/settings/) presetarea folosită acolo
și setează aceleași valori în aplicație. Numele presetării nu e suficient: verifică
cele 4 valori.

## 2. Trimite un anunț {#advert}

Prin anunț, un nod își face cunoscute numele și cheia în mesh. Un companion
(nodul de pe care trimiți mesaje) trimite un anunț doar când apeși butonul de anunț
din aplicație. Alege anunțul flood: repetoarele îl transmit mai departe. Astfel,
nodurile mai îndepărtate află de tine, iar răspunsurile lor ajung înapoi la tine.

Repetoarele trimit singure un anunț flood, dar implicit doar la fiecare 47 de ore, iar unii proprietari opresc asta. Lista ta poate rămâne goală 2 zile după ce te-ai alăturat. Ca să vezi un repetor mai devreme, roagă proprietarul sau [grupul tău local](/community/) să trimită un anunț.

## 3. Găsește un repetor în raza ta {#reach}

Companionul tău nu transmite mesajele mai departe. Fără un repetor în rază, auzi
doar stațiile radio din apropiere. În interior, pereții reduc raza de acoperire.

- Du nodul afară sau la o fereastră situată la înălțime și trimite din nou un anunț flood.
- Caută pe [hărți](/map/) repetoare din apropierea ta sau întreabă
  [grupul local](/community/) unde e cel mai apropiat repetor.
- Verifică dacă antena e înșurubată. O stație radio care transmite fără antenă
  se poate defecta.

## 4. Lasă aplicația să adauge contacte noi {#auto-add}

Aplicația are o setare care adaugă automat contactele noi. Dacă e dezactivată,
nodurile pe care le auzi nu ajung în lista ta. În plus, aplicația adaugă doar
nodurile aflate în limita ei de salturi. Verifică ambele setări în aplicație.

## Mai verifică {#also}

**Un contact apare „văzut ultima dată” acum câteva zile, deși e activ.** Unul dintre
cele 2 noduri are ora greșită. Un companion preia ora de pe telefonul tău. Un
repetor sau un room server primește ora de la proprietarul lui: cu `clock sync`
printr-o autentificare la distanță sau cu `time` prin USB.

**Tot nimic?** Întreabă [grupul local](/community/) sau vezi celelalte
[probleme](/support/).
