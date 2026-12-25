---
title: Ce este MeshCore?
lead: MeshCore trimite mesaje text prin radio, de la nod la nod. Funcționează fără internet și fără abonament.
description: MeshCore trimite mesaje text prin radio LoRa, de la nod la nod, fără internet sau abonament. Tipuri de noduri, rutare, criptare și banda de 868 MHz.
eyebrow: MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '12801d33'
  seeded: '2026-12-25'
  fields: {title: '06eda66b', lead: 'c0174569', description: '545865a8', eyebrow: '559ddc16'}
  sections: ['665d8e7c', '9e1e2d85', '0a55792c', '8bcb0f35', 'efbcc998', 'ed7ee065', '99466d49', '179c1163', 'e6b1bf13']
  blocks: ['b44e13e7', '55e4248c', 'c0324d05', 'b20e61c3', 'b7b981e6', '68ed3005', 'cabeb32d', 'b2ca68ba', '29800589', '62e5cecb', '0d0e2a8b', '0596f602', 'eec63bed', '183a79e4', '47910535', '1decc88c', '4c1e2720', 'da56063f', 'fad1588e', '52e0859f', '446e9527', 'aabff6fd', '10998bc8', 'ba7c6c43', 'a51c9c99', '431021a0', '83c03732', 'e908ca85', '8f79fbf9', 'd4b49252', '3323d83e', '857c37dc', '10d44ee6', 'bd238f09', '794792be', 'd0a691ed', '1a490368', '8bfa5fee', '053d85bc']
---

MeshCore este software gratuit pentru radiouri LoRa mici. LoRa este o tehnică radio
care trimite cantități mici de date la distanțe mari, cu foarte puțină energie. Un radio cu MeshCore se
numește *nod*. Asociat cu aplicația de pe telefonul sau laptopul tău, ori cu ecranul
și tastatura proprii, trimite text către oameni aflați la kilometri distanță. Între tine și ei nu stă niciun turn, router sau furnizor.

Software-ul este open source și este dezvoltat la
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore), sub licența
MIT.

## Ce nu este MeshCore {#not}

Ești nou în lumea radio? Acestea sunt lucrurile pe care oamenii le așteaptă cel mai des de la MeshCore,
dar pe care MeshCore nu le face.

- **Nu este internetul și nici un telefon.** MeshCore trimite mesaje text scurte,
  cam cât un SMS de pe telefon. Fără voce, poze, video
  sau site-uri web, și nu poți suna sau scrie la un număr de telefon obișnuit.
- **Nu este un serviciu de urgență.** Niciun serviciu de urgență nu promite că
  urmărește mesh-ul. Știm că mesh-ul poate funcționa. Dacă merge și într-o
  urgență, nu știe nimeni.
- **Nu este instantaneu și nu este peste tot.** Un mesaj sare din radio în
  radio și poate dura câteva secunde sau poate să nu ajungă deloc. Dacă ajunge sau nu
  depinde de repetoarele din jurul tău, de înălțime, de clădiri și de antena
  ta. Un radio mic ținut în casă de multe ori nu ajunge la nimeni. Un repetor pe un acoperiș
  ajunge la kilometri distanță.
- **Nu este un serviciu pe care cineva îl administrează pentru tine.** Nu există furnizor,
  nici asistență și nicio promisiune de acoperire. Mesh-ul există acolo unde oamenii
  din comunitate au montat repetoare.
- **Nu tot ce circulă pe el este privat.** Mesajele directe sunt criptate. Însă
  Public și canalele cu hashtag le poate citi oricine, iar numele nodului tău
  și poziția partajată le vede oricine se află în raza de acoperire.
  [Observatorii](/network/) raportează pe hărți publice ce aud.
  [Secțiunea despre criptare](#encryption) explică ce rămâne privat.
- **Nu este nelimitat.** Toți cei dintr-o zonă împart un singur canal radio, iar
  regulile pentru [banda de 868 MHz](#band) limitează cât timp are voie să emită fiecare radio.
  Fiecare mesaj ia timp de emisie de la toți ceilalți. De aceea boții, anunțurile dese
  și mesajele de test încetinesc mesh-ul pentru toți.
- **Nu este Meshtastic.** Meshtastic este un alt sistem care rulează pe
  aproape aceleași plăci. Cele două nu pot comunica între ele.

## Mesh-ul într-un minut {#mesh}

Un radio LoRa ajunge la câțiva kilometri într-un oraș și mult mai departe de
pe un deal sau un acoperiș. Ca să ajungă mai departe, radiourile își transmit
mesajele unele altora: asta este un *mesh*. În MeshCore, radiourile numite
*repetoare* se ocupă de retransmitere. Un repetor care aude un mesaj îl
trimite din nou, așa că mesajul poate traversa o regiune întreagă.

Mesh-ul nu aparține nimănui. Fiecare nod și fiecare repetor aparține cuiva din
comunitate. Mesh-ul ajunge până unde ajung repetoarele lor.

## Tipurile de noduri {#roles}

Alegi ce tip de nod este atunci când instalezi MeshCore pe el. Primul tău nod este un companion. Pe lângă cele 3 de mai jos există nodul senzor, care măsoară lucruri: vezi [la ce îl folosesc oamenii](#uses).

**Companion.** Radioul tău personal. Îl asociezi cu aplicația MeshCore de pe
telefon sau laptop prin Bluetooth sau USB. Unele au propriul ecran și propria
tastatură. În aplicație citești și scrii. Companionul îți păstrează contactele
și canalele, plus mesajele sosite cât timp aplicația nu era conectată. Un companion nu retransmite mesajele altora.

**Repetor.** Un radio montat la înălțime, care retransmite mesajele tuturor.
Majoritatea funcționează cu energie solară. Ai nevoie de unul propriu doar
acolo unde mesh-ul încă nu ajunge. Nu are aplicație proprie. Îl configurezi
prin USB sau te autentifici cu o parolă și îl administrezi prin radio.
[Ghidul pentru repetoare](/repeater-guide/) îți arată cum.

**Server de cameră.** Un mic avizier în mesh. Când te autentifici, primești
postările pierdute cât ai fost în afara razei, până la ultimele 32. Serverul
le ține doar în memorie, așa că o repornire sau o pană de curent le șterge.
Un grup local folosește un astfel de server pentru anunțuri.

## Cum își găsește un mesaj drumul {#routing}

Fiecare nod are o cheie secretă și o cheie publică. Cheia publică este identitatea lui. Un nod
se face cunoscut printr-un *anunț*: un pachet semnat, cu numele lui și, dacă
vrei, poziția. Cineva apare în contactele tale după ce unul dintre anunțurile
lui a ajuns la tine sau după ce îi scanezi codul QR. Aplicația are un buton pentru a-l trimite pe al tău.

Primul tău mesaj către un contact pleacă sub formă de *flood*. Fiecare repetor care
îl aude îl retransmite o singură dată și adaugă pe drum propriul ID scurt. Răspunsul
aduce înapoi această listă de ID-uri. De acum înainte, mesajele tale către acel contact
urmează ruta înregistrată și transmit doar repetoarele de pe ea. Când ruta
se întrerupe, aplicația trimite din nou prin flood. Fiecare sens are propria rută, așa că
mesajele tale și răspunsurile pot trece prin repetoare diferite.

Destinatarul confirmă fiecare mesaj direct, iar aplicația ta îl marchează atunci ca livrat. Uneori doar confirmarea se pierde pe drumul de întoarcere. Cealaltă persoană ți-a citit deja mesajul, în timp ce aplicația ta încă așteaptă.

Mesajele către un canal nu au o singură adresă, așa că se transmit mereu prin flood. Nimeni nu le confirmă: nu vezi cine a primit un mesaj, iar un nod aflat în afara razei îl pierde definitiv. Doar un [room server](#roles) păstrează postările pentru mai târziu.

Repetoarele țin minte ce au retransmis recent și elimină copiile care sosesc
din nou pe altă rută. Un mesaj poate trece prin cel mult 64 de repetoare, sau prin 32 acolo unde presetarea folosește ID-uri
de 2 octeți.

## Cât de departe ajunge un mesaj {#reach}

Observatorii sunt noduri care raportează ce aud către [meshcore-analyzer.eu](https://meshcore-analyzer.eu/). Rapoartele lor arată cât de departe ajung mesajele în practică. Aceste cifre sunt din 25 decembrie 2026.

Observatorii au auzit aproximativ 590 000 de pachete diferite în 24 de ore, din 38 de țări. Doar pe canalul Public, oamenii au scris între 7 500 și 9 500 de mesaje pe zi în săptămâna dinainte.

Majoritatea legăturilor sunt scurte. Mai mult de jumătate dintre legăturile dintre 2 noduri sunt mai scurte de 20 km, iar 9 din 10 sunt mai scurte de 100 km. Cea mai lungă legătură din Țările de Jos care funcționează în ambele sensuri ajunge la 149 km, până în Germania.

Majoritatea pachetelor ajung după câteva salturi. Un salt este un pas de la un repetor la următorul. Jumătate din toate anunțurile sunt auzite în cel mult 4 salturi, iar 9 din 10 în cel mult 8.

Așadar ajungi în orașul tău și în regiunea ta, uneori și în țara vecină. Nu vorbești cu celălalt capăt al Europei, iar asta e intenționat: [regiunile](/guides/settings/) țin mesajele locale, ceea ce lasă timp de emisie pentru oamenii din apropiere.

## Criptare și confidențialitate {#encryption}

Mesajele tale directe sunt criptate cap la cap: doar tu și cealaltă persoană
le puteți citi. Un repetor vede destinatarul unui pachet doar sub forma unui indiciu de 1 octet.

Canalele sunt criptate cu o cheie comună. Cine le poate citi depinde deci de
cine are acea cheie:

- **Public** este configurat pe fiecare companion. Cheia lui este publicată,
  așa că oricine îl poate citi.
- **Canalele cu hashtag**, cum ar fi `#utrecht`, își obțin cheia din nume.
  Oricine știe numele poate intra, așa că tratează-le tot ca publice.
- **Canalele private** folosesc o cheie aleatorie pe care o partajezi tu,
  de exemplu printr-un cod QR.

Numele expeditorului dintr-un mesaj pe canal este text simplu. Nu îl verifică nimic, așa că
oricine are cheia poate scrie sub orice nume. Un mesaj direct este semnat cu
cheia expeditorului, așa că acolo știi cine l-a scris.

Anunțurile sunt semnate, dar nu criptate. Numele nodului tău și poziția, dacă
o partajezi, le vede oricine se află în raza de acoperire. Alege un nume care
nu spune mai mult decât vrei.

## Banda de 868 MHz în Europa {#band}

În Europa, MeshCore folosește o mică parte din banda de 868 MHz pe care oricine o poate folosi fără licență. O *presetare* este un set gata făcut de valori radio. Cea europeană, EU/UK (Narrow), folosește 869.618 MHz cu un canal de 62.5 kHz. Se află în subbanda 869.40-869.65 MHz, care permite până la 500 mW e.r.p. Un dispozitiv poate emite acolo cel mult 10% din timp. [Secțiunea legală a ghidului pentru repetoare](/repeater-guide/#legal) are detaliile și limitele pe țări.

Toți cei dintr-o zonă folosesc aceeași presetare, altfel radiourile lor nu se
aud între ele. Unele țări și regiuni folosesc o variantă: [grupul tău
local](/community/) știe care.

## La ce îl folosesc oamenii {#uses}

- Să ții legătura în drumeții, pe mare și la festivaluri unde rețeaua mobilă
  este supraîncărcată sau lipsește. Asta merge și
  [fără repetor](/guides/without-a-repeater/).
- Un canal de rezervă pentru familie sau vecini când cade curentul sau rețeaua
  mobilă. Pe 28 aprilie 2025, Spania și Portugalia au rămas fără curent, în unele
  locuri până la 20 de ore. [Când nu ai curent zile întregi](/guides/power-cut/)
  îți arată ce să pregătești înainte să se întâmple asta.
- O rezervă pentru autoritățile locale când rețelele lor obișnuite cad. În
  Amsterdam, [Waag și primăria](https://waag.org/en/project/nodenet/)
  au testat asta din decembrie 2025 până în mai 2026, cu 30 de noduri MeshCore
  pe care locuitorii le-au ținut acasă.
  În Drenthe, [regiunea de siguranță și 2 firme](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/) au montat un
  repetor pe turnul TV de la Hoogersmilde ca să testeze asta.
- Chat local pe radiouri care le aparțin oamenilor.
- Să ții în legătură o echipă de căutare și salvare acolo unde nu există rețea
  mobilă. MeshCore SAR, o aplicație a comunității de pe pagina [Proiecte](/projects/),
  adaugă hărți și poziții partajate.
- Să verifici de acasă un loc îndepărtat. Repetoarele și nodurile cu senzori
  îți raportează tensiunea bateriei și alte valori când le ceri.
- Să urmărești un senzor. Un nod cu senzor rulează firmware-ul MeshCore pentru
  măsurători. Păstrează un istoric al tensiunii bateriei. Dacă te autentifici
  ca admin, te avertizează când bateria se descarcă. Alertele pentru alte valori le
  adaugi tu, cu propriul cod.
- Să pornești sau să oprești ceva aflat departe, de exemplu o pompă. Adaugi asta
  în firmware-ul pentru senzori cu propriul cod.
- Să experimentezi cu radio, antene, energie solară și software open source.

Unele autorități construiesc sau testează un sistem de rezervă bazat pe MeshCore. Am verificat
aceste exemple în noiembrie 2026.

- Ciclonul Gabrielle a întrerupt toate comunicațiile în Tairāwhiti, Noua Zeelandă. În
  septembrie 2025, serviciul pentru situații de urgență din regiune a inclus MeshCore printre
  [cel puțin 6 mijloace de comunicare de rezervă](https://www.scoop.co.nz/stories/AK2509/S00669.htm).
  Serviciul construia și repetoare solare, ca infrastructură de bază a rețelei.
- Districtul german Bad Kissingen
  [construiește o rețea de mesaje text pe MeshCore](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html)
  pentru autorități, serviciile de urgență și obiectivele critice. Primele care se conectează
  sunt stațiile de pompieri.
- Consiliul local din Hilversum, în Țările de Jos,
  [a votat cu 34 la 1 pentru o perioadă de probă](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien)
  cu un repetor pe turnul primăriei. Primăria
  [va evalua proba în toamna lui 2027](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/).
- 2 regiuni olandeze de siguranță, care organizează răspunsul la crize,
  testează MeshCore:
  [Limburgul de Sud](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  și [Drenthe](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Drenthe spune că e prea devreme să spună cum sau când l-ar putea folosi.
- În Dalfsen, tot în Țările de Jos, voluntarii
  [derulează un proiect pilot împreună cu primăriile](https://noodnetoverijssel.nl/).
  Folosesc în primul rând radioul de voce, iar MeshCore e un al doilea nivel, pentru text.

Dacă mesh-ul din jurul tău funcționează în caz de urgență, nu știe nimeni.
