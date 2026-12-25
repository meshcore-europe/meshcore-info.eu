---
title: Confidențialitate
lead: Site-ul nu folosește analize sau trackere și nu are conturi. Setează un singur cookie, doar când alegi o temă.
description: Ce păstrează meshcore-info.eu despre tine, ce cere de la alte servere și ce vede gazda noastră când intri pe site.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'e9508233'
  seeded: '2026-12-25'
  fields: {title: '54a57c31', lead: '167044e4', description: '43c66faf'}
  sections: ['e3b0c442', '84b04987', 'bbeb0ecd', '56802ec6', '98256f33', 'be4643ed', 'fce0b0e5', 'ccb2e4b3']
  blocks: ['e3b0c442', '91a1b25a', '59663c2c', '7bc756ee', '06869261', '0f2a12b5', '02547ce1', 'cc58079c', '118f5506', '363d1082', 'fd1a0c4d', '9ec51846', '6a41f393', 'aee4e1b7', 'a8f45d40', '02f1fe2f', '875afc9c', '61e3b1e8', '4641422b', 'a2ffe488', '6f70988f']
---

## Ce nu face acest site {#not}

- Nu rulează scripturi de analiză, statistici sau urmărire, nici ale noastre, nici ale altcuiva.
- Își încarcă fonturile, stilurile și scripturile doar de pe acest site. Nu există
  videoclipuri încorporate de pe alte site-uri, nici butoane de rețele sociale, nici reclame.
- Nu are conturi sau comentarii. Generatorul de chei, consola serială și
  căutarea după cod poștal din Grupuri locale rulează în browserul tău: ce scrii
  acolo rămâne pe dispozitivul tău.
- Formularul din Întâlniri nu ne trimite nimic. Deschide un issue pe GitHub cu
  răspunsurile tale deja completate, iar GitHub le primește doar când trimiți acel issue.

## Ce rămâne în browserul tău {#browser}

Când alegi „urmează sistemul”, întunecat sau luminos în meniul de temă, browserul
tău păstrează alegerea într-un cookie numit `dmc-mode` timp de 1 an. Cookie-ul
este setat pe meshcore-info.eu și pe subdomeniile lui. Astfel, fiecare pagină se
deschide cum ai ales. Cookie-ul conține doar acel cuvânt. Dacă nu alegi nimic,
site-ul nu setează niciun cookie. Șterge datele site-ului din browser ca să-l elimini.

Pagina principală mai reține, doar pentru acest tab, că ai văzut filmul de deschidere.
Așa că la a doua vizită în același tab ajungi direct la conținut. Nota aceasta dispare când
închizi tabul.

Pe o pagină cu o listă de verificare, cum este
[lista de verificare pentru repetor](/guides/repeater-checklist/), browserul tău ține minte
ce elemente ai bifat, așa că le găsești tot bifate când revii. Ele rămân pe
dispozitivul tău până când le debifezi.

Prima pagină citește limbile preferate ale browserului tău și deschide versiunea
site-ului în limba potrivită. Această verificare rulează în browserul tău și nu
trimite nimic. După ce a ales o limbă, sau după ce alegi tu una în meniul de
limbă, browserul tău păstrează limba pe dispozitivul tău. Data viitoare, prima
pagină se deschide în acea limbă, fără nota despre limbă. Șterge datele
site-ului din browser ca să o elimini.

## Ce cere site-ul altor servere {#requests}

Pagina principală și pagina Rețeaua arată cifre în timp real de la [meshcore-analyzer.eu](https://meshcore-analyzer.eu), administrat de același grup de voluntari. Câteva alte pagini, precum Primii pași, arată sub titlu un rând cu aceste cifre. Pagina Găsește canale cere acelui server canalele țării pe care o alegi. Fiecare cerere poartă adresa ta IP, numele și versiunea browserului tău (user agent) și, pe Găsește canale, țara aleasă. O pagină fără aceste cifre nu contactează niciun alt server.

## Ce vede firma care ne găzduiește {#host}

Cloudflare, o firmă de găzduire, îți trimite fiecare pagină. Ca să-ți trimită o
pagină, serverele Cloudflare îți procesează cererea. Cererea conține adresa ta
IP, adresa paginii și user agent-ul browserului tău, ca la orice server web.
[Politica de confidențialitate](https://www.cloudflare.com/privacypolicy/) a
Cloudflare descrie cum tratează aceste date. Cloudflare îi cere și browserului
tău să-i raporteze o conexiune eșuată, ca să poată vedea întreruperile.

Unele pagini există și într-o limbă regională. Pe aceste pagini, site-ul
întreabă firma care ne găzduiește din ce țară și regiune vine cererea ta. Așa
îți poate oferi acea limbă. Firma de găzduire stabilește asta după adresa ta IP.
Nimic nu este stocat sau înregistrat. După ce ai ales o limbă, site-ul nu mai
întreabă.

Programul de flash preia fișierul de firmware pentru placa ta prin acest site, din
versiunile MeshCore publicate pe GitHub. GitHub vede serverul care ne găzduiește, nu pe tine.

Voluntarii care administrează acest site nu activează analiza web Cloudflare și
nu au acces la jurnalele vizitatorilor individuali.

## De unde vin datele {#data}

Căutarea de pe pagina [grupurilor locale](/community/) caută locuri într-o copie a listelor libere de locuri și coduri poștale de la [GeoNames](https://www.geonames.org/), sub licența [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Copia se află pe acest site. Căutarea ta nu părăsește niciodată dispozitivul tău și nicio cerere nu merge la GeoNames.

## Linkuri către alte site-uri {#links}

Linkurile de pe acest site duc la grupuri locale, hărți, proiecte, producători
și GitHub. Când deschizi unul, se aplică politica de confidențialitate a acelui
site. Linkurile „Editează această pagină pe GitHub” te duc pe GitHub.

## Întrebări {#questions}

Deschide un issue pe [GitHub](https://github.com/meshcore-europe/meshcore-info.eu/issues)
dacă ceva de pe această pagină nu este clar sau nu mai este adevărat.
