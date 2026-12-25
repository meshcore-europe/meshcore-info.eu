---
title: Setări recomandate
layout: settings
lead: Presetarea radio folosită în zona ta și setările pe care le-au schimbat vecinii tăi. Alege-ți țara, setează presetarea și copiază comenzile.
description: Presetarea radio MeshCore pentru fiecare zonă din Europa, regiunile ei și setările de repetor și companion schimbate de grupurile locale, cu comenzile.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Fiecare zonă de mai jos folosește propria presetare radio sau schimbă câteva dintre setările implicite ale MeshCore. Tot ce nu apare în listă rămâne la valoarea implicită, deci schimbi doar ce a schimbat zona ta. Un repetor transmite mai departe mesajele tuturor. Un companion este nodul de pe care trimiți mesaje: asociat cu telefonul sau laptopul tău prin Bluetooth sau USB, ori unul cu ecran propriu.

[Ghidul pentru repetor](/repeater-guide/#config) arată cum ajungi la linia de comandă a repetorului tău. În [consola serială](/firmware/console/) de pe acest site tastezi tu comenzile. La fiecare zonă poți trimite și setările ei prin USB. Tot acolo vezi [limitele legale](/repeater-guide/#legal) pentru 868 MHz.

**Ai doar un companion?** Atunci ai nevoie de 2 lucruri de pe această pagină: presetarea zonei tale și regiunea ei, dacă folosește una. Restul este pentru cei care administrează un repetor.

## Limitează traficul {#traffic}

Aceste setări se aplică în fiecare zonă. Fiecare repetor retransmite orice mesaj flood pe care îl aude. Un mesaj de la tine costă o transmisie, plus câte una pentru fiecare repetor care îl aude. Cu un duty cycle de 10%, un repetor poate transmite 360 de secunde pe oră. Un mesaj scurt pe un canal durează circa 0,5 secunde pe presetarea EU/UK (Narrow) și 0,23 secunde pe o presetare SF7, cum e Netherlands. Un repetor poate retransmite deci circa 650, respectiv 1.500 de astfel de mesaje pe oră. Toți cei din jurul lui împart acest număr. Un mesaj care ajunge mai departe decât e nevoie consumă o parte din el.

**Trimite în cea mai mică regiune care ajunge la cei cărora le scrii.**
Regiunile sunt incluse unele în altele: o țară, o provincie, un grup local,
fiecare cu propriul cod, de exemplu `nl`, `nl-ov` și `nl-ov-zwo`. Un mesaj
pentru `nl-ov-zwo` rămâne la repetoarele din acel grup. Un repetor transmite
mai departe doar regiunile pe care le are el însuși: dacă are `nl`, nu transmite
și `nl-ov`. Pune fiecare repetor în toate regiunile pe care le deservește, și doar
în acelea. [Grupul tău local](/community/) știe care sunt acestea.

**Lângă o graniță, stabilește regiunile împreună cu vecinii.** Un repetor
aflat aproape de altă țară poate avea și regiunea acelei țări, de exemplu `fr`
pe malul german al Rinului. Astfel, repetorul transmite peste graniță
mesajele pentru acea regiune. Stabilește asta mai întâi cu grupul de pe cealaltă
parte.

**Limitează ce transmite mai departe repetorul tău.** Aceste setări țin aproape
de casă traficul care nu are nevoie să ajungă departe:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: anunțurile, prin care un nod se face cunoscut în mesh,
  parcurg cel mult 3 salturi.
- `flood.max.unscoped 1`: un mesaj fără regiune trece prin cel mult un repetor.

**Vezi cât costă anunțurile.** În mesh-ul din Montreal, peste 1 din 6 pachete
era un anunț: 188.927 din 1.051.112 în 30 de zile, numărate pe 20 septembrie 2026.
Operatorii lui recomandă acum
[mai puține anunțuri și o limită mai mică de salturi](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/).
Valorile acestea sunt pentru Montreal. Dacă zona ta a schimbat aceste setări,
propriile ei valori sunt în lista de mai jos.

## Presetare mai rapidă sau mai puțin trafic? {#faster}

Într-un mesh aglomerat, pachetele se ciocnesc și mesajele se pierd. Unele grupuri trec atunci
la o presetare mai rapidă. Un spreading factor (SF) mai mic trimite fiecare pachet în mai puțin
timp, dar nu ajunge chiar la fel de departe.

Comunitatea olandeză a făcut aceste măsurători între 6 și 8 martie 2026, pe 138 de perechi de noduri
de la 24 de operatori. Iată ce a constatat
[raportul ei despre testul SF](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF):

- Pe aceleași perechi, 33,5% din trace-uri au ajuns la celălalt capăt pe SF8, 59,6% pe
  SF7 și 51,5% pe SF6.
- Conform estimării din raport, SF7 are o sensibilitate cu 3 dB mai slabă decât SF8.
- Congestia a fost principala cauză a trace-urilor eșuate. Pe locul doi a fost
  spreading factor-ul.

În acel mesh, pachetele mai scurte au compensat cei 3 dB. Țările de Jos folosesc acum
SF7, iar [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) îți arată
setările pas cu pas.

Portugalia a ales SF7 pentru 868 MHz în octombrie 2025. [Studiul](https://www.meshcore.pt/en/docs/articles/estudo868) ei calculează
timpul de transmisie al fiecărui pachet. [Articolul următor](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
arată de ce un canal îngust pe 869.618 MHz nu se suprapune cu LoRaWAN, o rețea
pe care o folosesc mulți senzori.

Grupurile din Hamburg și Kiel au testat SF7 pe 14 noiembrie 2026, iar MeshCore
Analyzer a făcut măsurătorile. Observatorii trecuți pe SF7 au stat mai puțin timp în recepție.
Proporția conexiunilor care au rezistat a rămas în limitele variației din zilele obișnuite.
[Rezultatele](https://meshcore-analyzer.eu/#sf7-hamburg-results) sunt în germană.
Operatorii de repetoare din HanseMesh au votat apoi cu 16 la 2 pentru SF7. Hamburgul și
împrejurimile sale
[îl folosesc din 6 decembrie 2026](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Încearcă mai întâi să reduci traficul.** Setările de la
[limitează traficul](#traffic) nu îți micșorează raza. Treci la o presetare nouă
odată cu toate nodurile din zonă: un nod aude doar nodurile de pe propria presetare.
Pune-te de acord în [grupul tău local](/community/).
