---
title: Soovitatavad seaded
layout: settings
lead: Sinu piirkonna raadio eelseadistus ja seaded, mida su naabrid on muutnud. Vali oma riik, määra eelseadistus ja kopeeri käsud.
description: MeshCore'i raadio eelseadistus Euroopa alade kaupa, nende piirkonnad ning repiitri ja companioni seaded, mida kohalikud grupid muutsid, koos käskudega.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Iga allpool toodud piirkond kasutab oma raadioeelseadistust või muudab mõnda MeshCore'i
vaikeväärtust. Kõik, mida pole loetletud, jääb vaikeväärtusele, seega muudad ainult
seda, mida sinu piirkond muutis. Repiiter edastab sõnumeid kõigi jaoks. Companion on
sõlm, millelt sa sõnumeid saadad: see on Bluetoothi või USB kaudu seotud sinu telefoni
või sülearvutiga või sellel on oma ekraan.

[Repiitri juhend](/repeater-guide/#config) näitab, kuidas oma repiitri käsureale
pääseda. Selle saidi [jadakonsoolis](/firmware/console/) kirjutad käsud ise.
Iga jaotise all saad selle seaded saata ka USB kaudu. Vaata ka 868 MHz
sagedusel kehtivaid [seaduslikke piiranguid](/repeater-guide/#legal).

**Sul on ainult companion?** Siis vajad sellelt lehelt 2 asja: oma kandi eelseadistust ja selle piirkonda, kui seda kasutatakse. Ülejäänu on inimestele, kes peavad repiiterit.

## Hoia andmeliiklus väikesena {#traffic}

Need seaded kehtivad igas piirkonnas. Iga repiiter edastab iga üleujutussõnumi, mille ta kuuleb. Üks sinu sõnum võtab ühe saatmise, lisaks ühe iga repiitri kohta, mis seda kuuleb. 10% töötsükli piirangu all tohib repiiter saata 360 sekundit tunnis. Lühike kanalisõnum võtab EU/UK (Narrow) eelseadistusega umbes 0,5 sekundit. SF7 eelseadistusega, näiteks Netherlands, võtab see 0,23 sekundit. Repiiter jõuab siis edastada umbes 650 või 1500 sellist sõnumit tunnis. Kõik selle ümber olevad jagavad seda arvu. Sõnum, mis läheb kaugemale kui vaja, kulutab sellest osa ära.

**Saada sõnum väikseimasse regiooni, mis jõuab inimesteni, kellele kirjutad.**
Regioonid paiknevad üksteise sees: riik, provints ja kohalik rühm, igaühel oma kood,
näiteks `nl`, `nl-ov` ja `nl-ov-zwo`. Regioonile `nl-ov-zwo` saadetud sõnum jääb selle
rühma kordusjaamade piiresse. Kordusjaam edastab ainult nende regioonide sõnumeid, mis
on sellele endale määratud: määratud `nl` ei pane seda edastama `nl-ov` sõnumeid. Lisa iga
kordusjaam kõigisse regioonidesse, mida see teenindab, ja ainult nendesse. Su
[kohalik rühm](/community/) teab, millised need on.

**Piiri lähedal lepi piirkonnad naabritega kokku.** Teise riigi lähedal olev repiiter
võib hoida ka selle riigi piirkonda, näiteks `fr` Reini Saksamaa poolel. Siis edastab
see selle piirkonna sõnumeid üle piiri. Lepi see enne kokku teisel pool oleva rühmaga.

**Piira, mida sinu repiiter edasi saadab.** Need seaded hoiavad andmeliikluse, millel pole
vaja kaugele liikuda, kodu lähedal:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: advertid, mis annavad võrgule sõlmest teada, liiguvad
  kõige rohkem 3 hüpet.
- `flood.max.unscoped 1`: regioonita sõnum läbib kõige rohkem ühe kordusjaama.

**Vaata, mida kuulutused maksavad.** Montreali võrgus oli rohkem kui 1 pakett 6-st kuulutus:
30 päevaga 188 927 paketti 1 051 112-st, loendus tehti 20. septembril 2026.
Võrgu haldajad soovitavad nüüd
[vähem kuulutusi ja madalamat hüpete ülempiiri](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/).
Need väärtused kehtivad Montrealis. Kui sinu piirkond on neid seadeid muutnud, leiad
selle piirkonna väärtused allolevast loendist.

## Kiirem eelseadistus või vähem andmeliiklust? {#faster}

Tiheda liiklusega võrgus põrkuvad paketid kokku ja sõnumid lähevad kaduma. Mõni rühm läheb siis üle kiiremale eelseadistusele. Madalama levitusteguriga (SF) võtab iga paketi saatmine vähem aega, aga see ei jõua päris nii kaugele.

Hollandi kogukond mõõtis seda 6.–8. märtsil 2026, kasutades 24 operaatori
138 sõlmepaari. Nende
[SF-testi aruandest](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) selgus:

- Samades paarides jõudis teise otsani SF8 puhul 33,5% trace'idest, SF7 puhul
  59,6% ja SF6 puhul 51,5%.
- Aruande hinnangul kuuleb SF7 3 dB võrra halvemini kui SF8.
- Trace'id ebaõnnestusid peamiselt ülekoormuse tõttu. Laotustegur oli
  teisel kohal.

Selles võrgus korvasid lühemad paketid need 3 dB tasa. Holland kasutab nüüd SF7-t,
ja [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) kirjeldab selle seadeid
samm-sammult.

Portugal valis 2025. aasta oktoobris 868 MHz jaoks SF7. Selle
[uuring](https://www.meshcore.pt/en/docs/articles/estudo868) arvutab iga
paketi edastusaja. [Jätkuartikkel](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
näitab, miks kitsas kanal sagedusel 869.618 MHz püsib LoRaWAN-ist eemal. LoRaWAN on
võrk, mida kasutavad paljud andurid.

Hamburgi ja Kieli rühmad testisid 14. novembril 2026 SF7-t ja MeshCore
Analyzer mõõtis tulemusi. SF7-le üle läinud vaatlejad kulutasid vastuvõtule vähem aega.
Püsinud ühenduste osakaal jäi tavapäevade kõikumise piiresse.
[Tulemused](https://meshcore-analyzer.eu/#sf7-hamburg-results) on saksa keeles.
Seejärel hääletasid HanseMeshi repiitrite haldajad 16 poolt- ja 2 vastuhäälega SF7 kasuks. Hamburgis ja selle
ümbruses
[on seda kasutanud alates 6. detsembrist 2026](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Proovi esmalt andmeliiklust vähendada.** Jaotise
[hoia andmeliiklus väikesena](#traffic) seaded ei vähenda levi. Mine uuele eelseadistusele üle
korraga kõigi piirkonna sõlmedega: sõlm kuuleb ainult sama eelseadistusega sõlmi.
Lepi selles kokku oma [kohalikus rühmas](/community/).
