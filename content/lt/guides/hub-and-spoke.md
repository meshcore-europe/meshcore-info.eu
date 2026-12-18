---
title: 'Hub and spoke: mesh tinklo stuburas?'
lead: Keli aukštai pastatyti retransliatoriai kaip stuburas, aplink juos mažos kompanionų ląstelės. Čia rasi, ką tai išspręstų, kodėl MeshCore šiandien to nepadaro ir kas jau dabar duoda didžiąją dalį naudos.
description: 'Hub and spoke MeshCore tinkle: stuburas savo dažniu arba 2.4 GHz, su vietinėmis ląstelėmis. Ką tai išspręstų, kas tam trukdo programinėje įrangoje 1.19.0 ir kas veikia jau šiandien.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '89d3fff4'
  seeded: '2026-12-18'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'c12f568f', '6410a432', '785b33a6']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', 'd36db5ec']
---

Ši idėja iškyla kiekvieną kartą, kai vietiniame mesh tinkle pasidaro ankšta.
MeshCore šiandien to nemoka. Regionai, mažiau retransliatorių ir daugiau
kompanionų duoda didžiąją dalį žadamos naudos. Tam pakanka programinės
įrangos, kurią jau naudoji. Šis puslapis atitinka MeshCore programinės
įrangos 1.19.0 versiją.

## Idėja {#idea}

Hub and spoke padalija mesh tinklą į du sluoksnius, panašiai kaip Wi-Fi
prieigos taškai biure:

- **Stuburas.** Keli retransliatoriai aukštose vietose perduoda srautą tarp
  vietovių. Jie naudoja savo atskirą dažnį arba 2.4 GHz juostą.
- **Ląstelės.** Aplink kiekvieną stuburo vietą yra apie 10 km ląstelė su 1–3
  retransliatoriais. Kaimyninės ląstelės naudoja skirtingus dažnius. Todėl jos
  neatima eterio laiko viena iš kitos.

Retransliatorius persiunčia visų žinutes. Kompanionas yra mazgas, iš kurio
rašai žinutes. Jis susietas su tavo telefonu. Ląstelėje kompanionai
bendrauja per savo retransliatorius. Per stuburą keliauja tik srautas į
tolimesnes vietas.

## Kodėl tai patrauklu {#why}

Visi mazgai, kurie girdi vienas kitą, dalijasi vienu kanalu. Siųsti vienu
metu gali tik vienas iš jų. Kiekvienas retransliatorius siunčia daugiausia
360 sekundžių per valandą: tai 10%
[darbo ciklas](/repeater-guide/#duty-cycle). Su SF7 profiliu, pavyzdžiui
Netherlands, trumpa kanalo žinutė užtrunka apie 0.23 sekundės. Todėl vienas
retransliatorius per valandą perduoda apie 1500 tokių žinučių.

Kiekvienas flood kainuoja po vieną siuntimą kiekvienam jį girdinčiam
retransliatoriui. Jei 5 retransliatoriai girdi vienas kitą, viena žinutė
išsiunčiama 6 kartus. Įsivaizduok miestą, kuriame 10 000 žmonių siunčia po
vieną žinutę. Kai per valandą perduodama 1500 žinučių, kiekvienam
retransliatoriui tai daugiau nei 6 valandos siuntimo.

Hub and spoke mažina abu skaičius. Kiekviena ląstelė gauna savo kanalą.
Žinutė lieka savo ląstelėje, nebent ji skirta tolimesnei vietai.

## Kodėl MeshCore šiandien to nemoka {#why-not}

**Mazgas turi vieną radiją vienu dažniu.** Retransliatorius klauso ir
siunčia tavo nustatytu dažniu. Kad srautas eitų tarp ląstelės ir kito dažnio
stuburo, reikia 2 plokščių, sujungtų tiltu. MeshCore tiltą turi: per
nuoseklųjį kabelį arba per ESP-NOW, Espressif Wi-Fi ryšį tarp ESP32 plokščių
(`get bridge.type`).

**Tiltas perduoda viską.** Tiltas perduoda į kitą pusę tai, ką siunčia jo
retransliatorius. Kita pusė vėl paleidžia tai kaip flood. Be
[regionų](/guides/settings/#traffic) kiekvienas flood iš kiekvienos ląstelės
pasiekia visas kitas ląsteles, ir stuburas nieko nesutaupo. Čia darbą atlieka
regionai, o ne atskiras dažnis.

**Kompanionai nekeičia ląstelių.** Kompanionas naudoja vieną dažnį, kurį
nustatai programėlėje. MeshCore negali priskirti kompaniono ląstelei ar
perkelti jo į kitą ląstelę, kai keliauji. Abiem atvejais reikėtų naujos
programinės įrangos kiekviename kompanione ir programėlės, kuri tame
dalyvautų.

**Juostoje telpa 4 kanalai.** MeshCore Europos profiliai yra
869.40–869.65 MHz ruože, kurio plotis 250 kHz. Į jį telpa 4 kanalai po
62.5 kHz. Kiekvienas mazgas kiekviename kanale laikosi 10% darbo ciklo. Be
to, du radijai vienoje dėžutėje gretimuose kanaluose apkurtina vienas kitą:
kai vienas siunčia, kitas mažai ką girdi.

**2.4 GHz signalas sklinda ne taip toli.** 2.4 GHz juostoje mazgas gali
spinduliuoti daugiausia 100 mW e.i.r.p., įskaitant antenos stiprinimą.
869 MHz dažniu retransliatorius gali spinduliuoti 500 mW e.r.p., o šis
dažnis sklinda toliau. 10 km atstumu 2.4 GHz ryšiui reikia tiesioginio
matomumo ir parabolinės antenos abiejuose galuose. Tai fiksuota jungtis tarp
2 stiebų, o ne tinklas, kuris keičiasi pats.

**Mesh tinklo niekas nevaldo.** Bet kas gali pastatyti retransliatorių ant
bet kokio stogo, su bet kokiais nustatymais. Stuburas veikia tik tada, kai
aukštų vietų savininkai susitaria dėl dažnių, regionų ir to, kas su kuo
jungiasi. Tam reikia vietinės grupės, o ne programinės įrangos funkcijos.

## Kas veikia šiandien {#today}

Su programine įranga 1.19.0 šie žingsniai duoda didžiąją dalį to, ką žada
hub and spoke:

- **Mažiau retransliatorių, daugiau kompanionų.** Kur mesh tinklas tave jau
  pasiekia, kompanionas prie palėpės lango srauto neprideda.
  Retransliatorius toje vietoje prideda siuntimą prie kiekvieno flood. Žr.
  [ar tau jo reikia?](/repeater-guide/#need)
- **Regionai kaip ląstelės.** Priskirk kiekvieną retransliatorių tik tiems
  regionams, kuriuos jis aptarnauja. Tada žinutė, skirta `nl-ov-zwo`, lieka
  tos grupės retransliatoriuose. Tai ir yra ląstelė, tik be atskiro dažnio.
- **Šuolių ribos.** `set flood.max.unscoped 1` ir `set flood.max.advert 3`
  neleidžia srautui be regiono nutolti nuo namų.
  [Rekomenduojamuose nustatymuose](/guides/settings/#traffic) jie išvardyti
  pagal vietovę.
- **Aukštos vietos, dėl kurių susitarta.** Kelis retransliatorius, jungiančius
  vietoves, suplanuok su savo [vietine grupe](/community/): kur jie stovi,
  kokius regionus aptarnauja ir kokia galia siunčia.
- **Neįleisk flood.** Puslapyje [Padaryk mesh tinklą atsparų](/guides/resilient/)
  rasi, kaip atpažinti flood ir koks nustatymas jį sustabdo.

## Šaltiniai {#sources}

- MeshCore 1.19.0 komandų žinynas:
  [tiltas, regionai ir šuolių ribos](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- 869.40–869.65 MHz: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
  1 priedas, juosta h1.7. Žr. [teisines ribas](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  4.3.2.2 punktas: daugiausia 20 dBm (100 mW) e.i.r.p. Patikrinta 2026 m.
  gruodžio 15 d.
