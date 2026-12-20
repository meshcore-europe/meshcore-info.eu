---
title: Filtru de pachete
lead: 'Nu lăsa repetorul tău să transmită mai departe gunoiul: flood-uri de departe, un bot care nu se oprește, un canal zgomotos. Încearcă întâi o setare, apoi activeaz-o.'
description: 'Filtrul de pachete din firmware-ul de repetor DMC: ce aruncă, setări gata făcute pentru un repetor obișnuit și unul aglomerat, fiecare comandă de filtru cu valoarea ei implicită și cum vezi ce a aruncat.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-19'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', 'ea1c2257', '5c3bb152', '', '9662f282', '', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

Un repetor (un nod care transmite mai departe mesajele) repetă tot ce aude.
Într-un mesh aglomerat, printre ele sunt și mesaje inutile. Un bot postează în fiecare minut. Un nod își retrimite
anunțul (salutul prin care ceilalți îl găsesc) la câteva minute o dată.
Sosesc mesaje care au străbătut jumătate de țară. Fiecare repetare consumă
din timpul de emisie al tuturor celor din jurul tău. Cu filtrul de pachete, repetorul tău aruncă
acest trafic în loc să-l transmită mai departe. Ca să afli întâi ce îți inundă mesh-ul
și ce mai ajută în afară de filtru, citește
[Fă mesh-ul rezistent](/guides/resilient/).

{{< callout type="warning" >}}
Filtrul de pachete face parte din **firmware-ul de repetor DMC**, versiunea pentru repetoare
a [Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore). MeshCore-ul
standard nu are filtru de pachete. Are în schimb `region denyf *` și
`set flood.max.unscoped`, pe pagina [Comenzi CLI](/guides/cli/). Ghidul
acesta descrie versiunea dev 1.19.0.1 din 5 decembrie 2026 (`99e4f96`). Versiunea
stabilă 1.19.0 nu are `filter snr`, nici `filter allow` și nici canale private
pe lista de urmărire.
{{< /callout >}}

## Ce face filtrul {#what}

Filtrul se uită doar la pachetele pe care repetorul tău le transmite prin flood
(adică le trimite tuturor nodurilor din rază). Nu atinge niciodată ce trimite
repetorul tău însuși și nici pachetele care urmează o rută cunoscută spre un
singur nod. Trec și mesajele directe și cererile de la și spre contactele tale.
Filtrul poate arunca:

- pachete care au trecut deja prin atâtea repetoare (salturi) câte permiți tu,
  pentru fiecare tip de pachet;
- mai multe pachete de același tip pe minut decât permiți tu;
- un anunț de la un nod care a trimis deja unul în ultimele ore;
- flood-uri pe care le-a auzit prea slab ca să conteze;
- mesaje de pe un canal pe care îl blochezi;
- tot ce a venit printr-un repetor pe care îl blochezi;
- mesaje de grup de la un anumit expeditor sau cu un anumit cuvânt sau
  tipar, sau doar o parte din ele;
- mesaje de grup corupte sau cu o dată mai în urmă sau mai în viitor decât
  permiți tu.

Filtrul este **oprit** până îl pornești tu. Îl configurezi cu comenzi. Le
tastezi prin USB în [consola serială](/firmware/console/) de pe acest site.
Sau le trimiți din aplicația MeshCore, ca în
[ghidul pentru repetor](/repeater-guide/#config).

## Obține firmware-ul {#firmware}

Instalează **DutchMeshCore Repeater** cu flasher-ul din
[DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/). Firmware-ul de
observator din [MQTT pe observatorul tău](/guides/mqtt/) are același filtru.

## Încearcă-l întâi {#dryrun}

În modul dry-run, filtrul numără fiecare pachet pe care l-ar arunca, dar tot îl
transmite mai departe. Testează așa o setare înainte să arunce ceva:

```text
filter on
filter dryrun on
```

Cât timp dry-run e pornit, linia de stare a comenzii `filter` se termină cu
`(dry-run)`. Numerele arată ce ar fi aruncat filtrul. Lasă-l să ruleze o zi,
apoi uită-te la ele (vezi [Ce a aruncat](#stats)). Când numerele par corecte,
activează-l de-a binelea:

```text
filter dryrun off
```

## Configurații recomandate {#configs}

### Un repetor obișnuit {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Trec până la 20 de mesaje de grup pe minut și până la 5 mesaje directe pe
minut. Mesajele de grup defecte sunt aruncate. Configurația obișnuită a
firmware-ului permite 20 de mesaje directe pe minut. Pagina aceasta folosește
valoarea 5 recomandată de firmware de la un flood de mesaje directe din iulie
2026 încoace.

### Un repetor aglomerat {#busy}

Pentru un repetor amplasat sus, care aude o regiune întreagă, sau pentru unul
inundat:

```text
filter on
filter malformed on
filter rate 05 10 60
filter rate 02 5 60
filter rate 04 5 60
filter advert 24
filter hops 05 16
filter hops 02 16
filter hops 04 8
```

Așa reduci la jumătate mesajele de grup și anunțurile. Anunțul fiecărui nod
trece o dată pe zi. Mesajele care au trecut deja prin 16 repetoare sunt
aruncate. După o repornire, fiecare nod trece cu un anunț. Documentația
firmware-ului setează aici și `filter hash 2`. Pagina aceasta o omite (motivul
e în [Toate setările](#settings)).

### Blochează un canal zgomotos {#channel}

```text
filter channel add #bot
```

Repetorul tău aude în continuare canalul. Nu îl mai transmite mai departe altor repetoare și companioni (nodurile de pe care oamenii trimit mesaje). Până la 16 canale. Numele unui canal începe cu `#` sau este `Public`.

Canalele folosesc un hash de 1 octet, deci aproximativ 1 canal din 256 are același hash ca
`#bot`. Filtrul verifică și cheia canalului, așa că acele alte canale
trec mai departe. `filter channel add hash #bot` blochează doar după hash, deci
le oprește și pe celelalte canale.

### Încetinește un expeditor {#sender}

Un bot care postează prea des pe un canal pe care vrei să-l păstrezi:

```text
filter watch add #test
filter sender add Bob 60
```

Mesajele lui Bob de pe canalul Public și de pe `#test` trec acum o dată pe minut. Restul sunt eliminate. Filtrul verifică numele din mesaj, așa că un expeditor care își schimbă numele trece de el.

O regulă care prinde prea mult, de exemplu `filter sender add *` pentru toată lumea,
poate face o excepție pentru un singur expeditor:

```text
filter allow add PA1XYZ Public
```

PA1XYZ trece acum de toate regulile de expeditor și de text de pe Public. Până la 8 excepții.
Lasă canalul necompletat ca să acoperi toate canalele pe care le citesc regulile.

### Un expeditor care își schimbă numele {#changing-name}

Unele spamuri apar sub alt nume la fiecare mesaj. Uită-te la ce rămâne
la fel și scrie regula pe baza acelui lucru.

Numele își păstrează începutul și se schimbă doar numărul, de exemplu `Spammer278`
și apoi `Spammer540`. Potrivește după început:

```text
filter sender add Spammer*
```

Numele arată la fel de fiecare dată, dar e scris cu litere asemănătoare
din alte alfabete. Aplicația ta arată un singur nume. Filtrul vede zeci. Când
textul rămâne același, potrivește după un cuvânt din text:

```text
filter text add #SpamSlogan
```

Alege un cuvânt pe care mesajele obișnuite nu îl folosesc și testează regula
mai întâi cu `filter dryrun on`. O regulă pentru un cuvânt uzual elimină și mesaje reale.

### Blochează un repetor din amonte {#path}

Când mesajele nedorite vin printr-un singur repetor, blochează-i prefixul: prima
parte din ID-ul lui, în hexazecimal (hex).

```text
filter path add a1b2
filter path list
filter stats path
```

`filter path list` arată prefixele pe care le blochezi, iar `filter stats path`
cât a aruncat fiecare. Cu `filter path remove a1b2` îl lași din nou să treacă.
Un prefix scurt ca `a1` blochează și orice alt repetor al cărui ID începe cu
`a1`. Folosește cel mai lung prefix posibil. Poți bloca până la 8 prefixe.

## Toate setările {#settings}

Tipurile de pachete au numere. Pe repetor, `filter types` arată aceleași
numere cu denumirile din firmware, cum ar fi `TXT_MSG` și `GRP_TXT`:

| Număr | Tip | Număr | Tip |
| --- | --- | --- | --- |
| `00` | cerere | `06` | date de grup |
| `01` | răspuns | `07` | cerere anonimă |
| `02` | mesaj direct | `08` | rută |
| `03` | confirmare | `09` | trace |
| `04` | anunț | `10` | multipart |
| `05` | mesaj de grup | `11` | control |

| Comandă | Ce face | Valoare inițială |
| --- | --- | --- |
| `filter on` / `filter off` | Pornește sau oprește filtrul. | oprit |
| `filter dryrun on` / `off` | Numără pachetele aruncate, dar le transmite pe toate mai departe. | oprit |
| `filter hops <type> <max>` | Aruncă un tip de pachet care a trecut deja prin atâtea repetoare, de la 0 la 64. | 32 pentru mesajele de grup, 8 pentru restul |
| `filter rate <type> <limit> <secs> [soft]` | Transmite cel mult `limit` pachete de un tip la fiecare `secs` secunde. Cu `soft`, transmiterea scade treptat de la `soft` la `limit`. `0` dezactivează limita. | 20 la fiecare 60 s pentru mesajele directe și de grup, 10 pentru anunțuri, 5 pentru restul |
| `filter advert <hours>` | Transmite anunțul fiecărui nod o dată la atâtea ore, până la 720. `filter advert clear` uită ce noduri au trecut deja. | 0 (oprit) |
| `filter snr <dB>` / `off` | Nu transmite mai departe un flood auzit sub acest raport semnal-zgomot, de la -30 la 20. | oprit |
| `filter channel add <#name>` | Oprește transmiterea unui canal. `filter channel add hash <#name>` blochează toate canalele cu același hash. | niciunul |
| `filter path add <hex>` | Aruncă tot ce a venit printr-un repetor cu acest prefix, de la 2 la 8 cifre hex. | niciunul |
| `filter sender add <name> [secs] [prob]` | Aruncă mesajele de grup de la un expeditor, pe Public și pe canalele urmărite. `Bot*` prinde orice nume care începe cu Bot. | niciunul |
| `filter text add <word> [secs] [prob]` | Aruncă mesajele de grup care conțin un cuvânt, pe Public și pe canalele urmărite. `^word` prinde doar la început, `word$` doar la sfârșit. | niciunul |
| `filter allow add <sender> [channel]` | Lasă un expeditor să treacă de toate regulile de expeditor și de text, până la 8. | niciunul |
| `filter watch add <#name>` | Lasă regulile de expeditor și de text să citească și acest canal, până la 4. Public e citit mereu. `filter watch add <name> <key>` adaugă un canal privat după cheia lui, în hex. | Public |
| `filter malformed on` / `off` | Aruncă mesajele de pe Public goale, defecte sau cu o dată decalată cu peste o săptămână (verificarea datei așteaptă până când ceasul e setat). | oprit |
| `filter age <minutes>` / `off` | Aruncă mesajele de grup datate mai departe în trecut sau în viitor decât atât, pe Public și pe canalele urmărite, de la 1 la 10080. | oprit |
| `filter hash <bytes>` | Aruncă pachetele cu un ID de rută mai scurt decât atât, de la 1 la 3. | 1 |
| `filter reset` | Readuce toate setările la valorile implicite. | |

Fiecare `add` are un `remove` și un `list`, de exemplu `filter channel remove #bot`.
În regulile de expeditor și de text, `secs` lasă să treacă un mesaj la atâtea
secunde. `prob` aplică regula doar acelui procent din potriviri, între 1 și
100. Poți avea până la 8 reguli de expeditor și 8 reguli de text. La nume și
cuvinte contează majusculele. Un nume are cel mult 15 caractere, un cuvânt
cel mult 23.

Un nume sau un cuvânt poate fi un tipar. `[0-9]` prinde o cifră, iar `{2,4}` repetă
ce se află înaintea lui de 2 până la 4 ori. `a|b` prinde fie una, fie cealaltă. `.{0,6}` prinde
până la 6 caractere oarecare. Astfel, `Bot[0-9]{2,4}` prinde Bot12, Bot123 și Bot1234.
Un tipar nu poate conține un spațiu: repetorul împarte comanda la fiecare spațiu.
Folosește `.{1}` în locul unui spațiu, ca în `buy.{1}now`.

Aceste setări elimină mai mult decât te-ai aștepta:

- `filter hash 2` elimină aproape tot traficul. Nodurile trimit implicit ID-uri de rută de 1 octet.
- `filter age` se bazează pe ceasul repetorului tău. Îl setezi cu `clock sync` din
  aplicație, îl verifici cu `clock` și pornești cu o valoare generoasă: `filter age 60`. Un repetor
  la care nu ajungi își poate lua ora din anunțurile pe care le aude, cu
  `clock mesh on`.

Toate setările se păstrează după o repornire.

## Ce a aruncat {#stats}

`filter` arată totalurile pe fiecare motiv:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

`filter stats <topic>` arată detaliile pentru o singură setare. Subiectele sunt
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` și `age`. `filter stats top` arată primul octet din ID-urile
nodurilor care au cele mai multe pachete respinse. Multe noduri au același octet.
`filter stats air` arată timpul de emisie economisit de repetorul tău
pentru că nu a retransmis aceste pachete.

Contoarele pornesc din nou de la 0 după o repornire și după `clear stats`.
