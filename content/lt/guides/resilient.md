---
title: Padaryk tinklą atsparų
lead: Ar tinklas šalia tavęs lėtas arba pilnas šlamšto? Išsiaiškink priežastį, įjunk tai stabdantį retransliatoriaus nustatymą ir pranešk vietinei grupei.
description: 'Užtvindymai ir šlamštas MeshCore tinkle: kaip atpažinti kiekvieną rūšį, kuris retransliatoriaus nustatymas padeda, kaip pamatyti užtvindymą ir rasti jo šaltinį.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '24d9791e'
  seeded: '2026-12-18'
  fields: {title: '33ec7ac8', lead: '780da19b', description: '1826e5e8'}
  sections: ['68ca5d36', 'c4df52b3', 'e6451420', 'f4cc9cad', '85eed9f2', 'e9193e3e', 'a3cc1a5d', '3e3554f1', '036abbc7', 'f348e208']
  blocks: ['68ca5d36', 'c9cfbe6c', 'bcb31992', 'de7f60e4', '1fa88772', '3f7df4cf', '25f34d1d', 'c3c3ea52', 'ade4303a', 'ca345747', '2bcea703', '871a7661', '2690aacf', 'a4aec3a1', 'd6da27c6', 'e8405458', 'f9150ee6', '0a314e18', '4b03ccd5', 'ff5fffa6', '695adde7', 'eba5a5b5', '836e0bac', '3497c5e8', '71c78fa1', 'a56b38b3', '6a315252', '7c84dc56', '682e08e6', '258d7a27', '67ef8637', '53af1400', '0dbebf97', 'ac0dca3c', '2d049f37', '9f055f50', 'ae90facc']
---

Žinutės ateina pavėluotai arba visai neateina? Public kanalas pilnas šlamšto? Tai
užtvindymas: srauto daugiau, nei tinklas pajėgia perduoti, o kažkas jį siunčia per klaidą arba
tyčia. Susirask tai, ką matai, lentelėse toliau. Kiekvienoje eilutėje
nurodytas nustatymas, kuris tai sustabdo. Įjunk jį savo retransliatoriuje, tai yra
mazge, kuris persiunčia žinutes. Tada pranešk savo [vietinei grupei](/community/),
kad tą patį padarytų ir aplinkiniai retransliatoriai. Kiekvienas retransliatorius, kuris
atmeta užtvindymą, palieka eterio laiko visiems kitiems.

## Užtvindymai per klaidą {#mistake}

Užtvindymą per klaidą sukelia mazgas, kurio savininkas apie tai nežino. Užtvindymas
baigiasi, kai savininkas tai sužino. Lentelėse toliau prisistatymas (advert) yra
pasisveikinimas, kurį mazgas siunčia, kad kiti galėtų jį rasti.

Lentelėse pateikti nustatymai paremti tuo, ką daro programinė įranga. Ne visi
jie jau yra sustabdę užtvindymą tikrame tinkle.

{{< callout type="warning" >}}
Kai kuriems šio puslapio nustatymams reikia DMC programinės įrangos. Standartinėje **MeshCore** 1.19.0
yra regionai, šuolių ribos `flood.max.*`, kilpų aptikimas ir darbo
ciklas. Paketų filtrą (taisykles, kuriomis tavo retransliatorius atmeta šlamštą) gauni
su **DMC programine įranga** iš
[Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore). Su ja gauni ir
darbo ciklo ribojimą bei kompaniono filtrą. Šis puslapis remiasi DMC
1.19.0.1 dev versija, išleista 2026 m. gruodžio 5 d. (`99e4f96`). Puslapyje
[paketų filtras](/guides/filter/#firmware) rasi, kur ją gauti.
{{< /callout >}}

| Ką matai | Kas tai yra | Kas padeda |
| --- | --- | --- |
| Vieno mazgo užklausos retransliatoriams dieną ir naktį, o mesh tinklas kelias dienas išlieka lėtas | Namų automatikos sistema arba botas, kuris per dažnai klausia retransliatorių jų būsenos | `filter on`. Tada paketų filtras praleidžia 5 užklausas per minutę. Pranešk savininkui. |
| To paties tipo žinutės kanale kas minutę | Botas, kuris per dažnai siunčia žinutes | [Užblokuok kanalą](/guides/filter/#channel) arba [sulėtink siuntėją](/guides/filter/#sender). Pranešk savininkui. |
| Neįskaitomos žinutės Public ir kituose kanaluose | Mazgas su sugadinta programine įranga arba netinkamais radijo nustatymais | `filter malformed on` jas atmeta Public kanale. Pranešk savininkui. |
| Vieno mazgo skelbimas kas kelias minutes | Mazgas, kuris nustatytas per dažnai siųsti skelbimus | `filter advert 24` praleidžia kiekvieno mazgo skelbimą kartą per dieną. `set flood.max.advert 3` laiko skelbimus 3 šuolių ribose. |
| Žinutės iš toli su regionais, kurie čia nepriklauso | Tiltas, kuris jungia mesh tinklus per internetą | `set flood.max.unscoped 1`, o savo retransliatorių priskirk tik tiems [regionams, kuriuos jis aptarnauja](/guides/settings/#traffic). |
| Ta pati žinutė praeina vis iš naujo, o tavo retransliatoriaus ID jos maršrute pasikartoja | Retransliatorius, kuris keičia paketus ir juos persiunčia, todėl jie sukasi ratu | Kilpų aptikimas pagal nutylėjimą veikia `minimal` lygiu. `set loop.detect moderate` kilpą atmeta greičiau. |

## Tyčiniai užtvindymai {#purpose}

Kai kurie užtvindymai yra šlamštas: šiukšlės, kurias kažkas siunčia tyčia, kad
užkimštų tinklą. Siuntėjas keičia vardus, raktus ir kelius, todėl nė viena taisyklė
viena pati užtvindymo nesustabdo.

| Ką matai | Kas tai yra | Kas padeda |
| --- | --- | --- |
| Daug naujų mazgų atsitiktiniais vardais, kiekvienas su nauju raktu | Netikri skelbimai | `filter rate 04 5 60` praleidžia 5 skelbimus per minutę. `filter advert` nepadeda: kiekvienas skelbimas ateina iš [naujo rakto](#forged). |
| Žinutės su neįskaitomu tekstu iš išgalvotų siuntėjų, dažnai su daugiau nei metų senumo data | Šlamštas kanaluose | `filter malformed on` jas atmeta Public kanale. `filter age 60` atmeta žinutes su sena data Public ir [stebimuose kanaluose](/guides/filter/#settings). Jis atmeta ir žinutes su data ateityje. |
| Iki 200 tiesioginių žinučių per minutę mazgams, kurių nėra, ir jokių patvirtinimų atgal | Tiesioginių žinučių užtvindymas | `filter rate 02 5 60`. Tavo programėlė šių žinučių nerodo. Jas parodo stebėtojas. |
| Užklausų pliūpsniai iš vieno mazgo dešimtims kitų | Užklausų šlamštas | Su `filter on` paketų filtras praleidžia 5 užklausas per minutę. |
| Žinutė sugrįžta po 10–20 minučių beveik tuo pačiu maršrutu | Pakartojimas: kopija, išsiųsta dar kartą | Retransliatorius įsimena 160 paskutinių paketų, kuriuos matė, todėl judriame mesh tinkle vėlesnė kopija vėl praeina. `filter age` atmeta grupės žinutę, senesnę, nei tu leidi. |
| Žinutės iš Public kanalo, išsiųstos dar kartą išgalvoto siuntėjo vardu, kartais su sena data | Aido šlamštas | `filter age 60`. `filter malformed on` taip pat atmeta datą, kuri skiriasi daugiau nei savaite. |
| Žinutė kas kelias sekundes keliuose kanaluose, kiekviena nauju vardu, su įprastais klausimais | Botų banga | `filter rate 05 10 60` ir [užblokuok kanalus](/guides/filter/#channel), kurių tavo apylinkėse nenaudoja. Kiekvienas vardas naujas, todėl [siuntėjo taisyklės](#forged) jos nesugauna. |

Companion įrenginyje, tai yra mazge, iš kurio rašai, prieš šlamštą nieko nenustatai: šio vadovo nustatymai skirti retransliatoriams. Neatsakinėk į šlamštą, nes kiekvienas atsakymas eikvoja visų aplinkinių eterio laiką. [MeshCore Analyzer](https://meshcore-analyzer.eu/) puslapis „Kanalai“ pažymi šlamštą ir turi mygtuką jam paslėpti.

## Kas pasiteisino {#worked}

Vietinės grupės užtvindymus sustabdė šiais žingsniais:

1. **Pranešk savininkui.** Užtvindymas per klaidą baigiasi, kai jo savininkas tai
   sužino. Parašyk jam draugišką žinutę.
2. **Nereaguok tinkle.** Atsakymas parodo šlamšto siuntėjui, kad šlamštas veikia.
3. **Paprašyk stebėtojų.** Stebėtojas yra mazgas, kuris per MQTT praneša apie
   kiekvieną girdimą paketą. Kuo daugiau stebėtojų aplink tave, tuo greičiau pamatysi,
   kur užtvindymas patenka į tinklą. Savo retransliatorių gali paversti stebėtoju
   pagal gidą [MQTT tavo stebėtojui](/guides/mqtt/).
4. **Rask šaltinį.** Stebėtojai nustato siuntėjo vietovę. Paskutiniam kilometrui reikia
   žmonių, kurie eina pėsčiomis su radiju. Skaityk skyrių
   [Rask šaltinį](#source).
5. **Įtrauk vietinę grupę.** Vienas retransliatorius su tinkamais nustatymais padeda.
   Visi vietovės retransliatoriai kartu užtvindymą sustabdo. Tavo
   [vietinė grupė](/community/) pasirūpina, kad nustatymą įjungtų kiekvienas savininkas.

## Išgalvoti siuntėjai ir keliai {#forged}

Šias paketo dalis rašo siuntėjas, ir niekas jų netikrina:

- **Siuntėjo vardas.** Kanalo žinutėje vardas yra teksto dalis. Kas turi kanalo
  raktą, gali parašyti bet kokį vardą.
- **Kelio pradžia.** Kiekvienas retransliatorius prideda savo ID kelio gale. Niekas
  netikrina anksčiau ten buvusių ID, todėl siuntėjas gali pradėti kelią išgalvotais
  ID. Kelio galas yra tikras.

{{< forged-path >}}

Todėl `filter sender` ir `filter path` sustabdo siuntėją tik tol, kol jis nepakeičia
vardo ar maršruto. Jei dalis vardo ar teksto nesikeičia, tai daliai skirta taisyklė
vis tiek galioja: skaityk
[Siuntėjas, kuris keičia vardą](/guides/filter/#changing-name). [Maršruto blokavimas](/guides/filter/#path) taip pat atmeta
tikrąjį srautą iš retransliatoriaus, kurio ID jame nurodytas. Srauto ribos, šuolių ribos,
senumo ir sugadintų paketų patikros, kanalų blokavimas, regionai ir darbo ciklas
toliau veikia.

## Nustatymai bet kokiam užtvindymui {#always}

Šie nustatymai padeda viskam, kas mesh tinkle siunčiama flood būdu:

- **Darbo ciklas 10%.** Tada tavo retransliatorius niekada nesiunčia daugiau, nei
  leidžia įstatymas, kad ir kas ateitų. Apie tai rašoma
  [retransliatoriaus gide](/repeater-guide/#duty-cycle).
- **Regionai ir šuolių ribos.** Regionas yra sritis, kurioje žinutė lieka.
  Retransliatorius persiunčia tik jam priskirtų regionų žinutes, o
  `flood.max.*` neleidžia srautui nutolti. Abu dalykai aprašyti skyriuje
  [Sumažink srautą](/guides/settings/#traffic).
- **Paketų filtras užimtam retransliatoriui.** [Paruošti nustatymai](/guides/filter/#busy)
  perpus sumažina grupines žinutes ir prisistatymus. Pirmiausia išbandyk juos
  [dry-run](/guides/filter/#dryrun) režimu: jis tik skaičiuoja, ką atmestų.
- **Companion filtras DMC programinėje įrangoje.** Tavo companion, tai yra mazgas, iš
  kurio rašai žinutes, neįleidžia šlamšto į programėlę. Jis slepia sugadintas ir senas
  žinutes, taip pat žinutes iš užblokuoto retransliatoriaus ar siuntėjo ir žinutes su
  užblokuotu žodžiu. Siuntėjo ar žodžio taisyklė
  žinutę paslepia tik nuo tavęs, o kiti ją vis tiek gauna.

### Darbo ciklo ribojimas {#gate}

DMC programinėje įrangoje tavo retransliatorius gali teikti pirmenybę savo regionui,
kai tampa užimtas. Kai paskutinę minutę jis siuntė ilgiau nei 35% laiko, nustoja
persiųsti žinutes be regiono. Jei lieka užimtas, jis toliau atmeta plačiausią regioną,
po vieną lygį. Jo paties regionas visada praeina. Ribojimas veikia tik
tada, kai retransliatoriuje nustatyti regionai. Įjunk jį ir patikrink:

```text
set dc.gate on
get dc.gate.status
```

{{< dc-gate >}}

Ką ribojimas atmeta, `filter stats` nerodo. Kai retransliatorius vėl aprimsta,
regionai grįžta, pirmiausia vidiniai. Tai prasideda žemiau 25 %: 35 % riba
atėmus 10 atsargą. Abi reikšmes keisk komandomis `set dc.gate.thresh`
ir `set dc.gate.hyst`. Atsarga turi būti mažesnė už ribą, kitaip regionai
niekada negrįš. 1 % pojuostėje geriau tinka riba nuo 10 iki 15.

## Pamatyk užtvindymą {#see}

Tavo programėlė rodo tik tai, kas pasiekia tave. Tiesioginių žinučių užtvindymą
neegzistuojantiems mazgams girdi tik stebėtojas. Kiekvienas stebėtojas siunčia pranešimus
į [MeshCore Analyzer](https://meshcore-analyzer.eu/), kur juos gali matyti visi. Savo
retransliatorių gali paversti stebėtoju pagal gidą
[MQTT tavo stebėtojui](/guides/mqtt/).

Analyzer svetainėje peržiūrėk visas vieno paketo kopijas. Jo kelias dažniausiai parodo,
iš kur jis atėjo. Užtvindytojas gali pradėti kelią
[išgalvotais ID](#forged), todėl pirmieji ID nieko nepasako. Tačiau kiekviena kopija
turi tą pačią išgalvotą pradžią. Kopija su trumpiausiu keliu praėjo pro mažiausiai tikrų
retransliatorių, todėl ji išgirsta arčiausiai siuntėjo.

{{< copies >}}

Nyderlanduose [MC Spam Detector](https://mc-spamdetector.nl/) rodo, ar flood vyksta dabar, ir išvardija ankstesnius.

Savo retransliatoriuje komanda `filter stats` parodo, ką atmetė paketų filtras.
`filter stats top` parodo pirmąjį baitą tų mazgų ID, dėl kurių atmesta daugiausia paketų.
Tą patį baitą turi daug mazgų, todėl jis susiaurina paiešką, bet siuntėjo neįvardija.

## Rask šaltinį {#source}

Kai užtvindymas vis grįžta:

1. **Sek kelius.** Kelią skaityk nuo galo: paskutiniai ID yra retransliatoriai, pro
   kuriuos užtvindymas praėjo. Ankstyviausias tikras ID yra netoli šaltinio, o prieš jį
   esantys ID gali būti [išgalvoti](#forged).
2. **Susiaurink vietovę.** Keli stebėtojai, kurie girdi tą patį paketą, nustato siuntėjo
   vietovę.
   [Localizer](https://meshcore-analyzer.eu/#localizer) ją apskaičiuoja pagal
   retransliatorius, kurie paketą girdėjo.
3. **Paskutinį kilometrą eik pėsčiomis.** Retransliatoriai šaltinį girdi tik savo
   veikimo zonos pakraštyje, todėl paskutinę dalį žmonės eina pėsčiomis.
   [Mesh-Hunter](https://mesh-hunter.eu/) jungiasi prie tavo companion ir kiekvieną
   girdimą paketą įrašo su tavo GPS padėtimi. Kai vienu metu eina keli žmonės, šaltinį
   jie randa greičiau.
4. **Pranešk savo [vietinei grupei](/community/).** Ji mato didesnę tinklo dalį,
   sprendžia, kas bus toliau, ir susisiekia su tais, kurie užtvindo tyčia.

## Pridėk tai, ką matei {#add}

Patyrei užtvindymą, kurio nėra
šiose lentelėse? Kuris nors nustatymas jį sustabdė? Parašyk mums
[Discord](https://discord.meshcore-info.eu/): ką matei ir ką įjungei. Mes tai
įtrauksime į puslapį.
