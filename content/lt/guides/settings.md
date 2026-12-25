---
title: Rekomenduojami nustatymai
layout: settings
lead: Radijo profilis, kurį naudoja tavo vietovė, ir nustatymai, kuriuos pakeitė tavo kaimynai. Pasirink šalį, nustatyk profilį ir nukopijuok komandas.
description: MeshCore radijo profilis pagal sritį Europoje, jos regionai ir retransliatoriaus bei kompaniono nustatymai, kuriuos pakeitė vietinės grupės, su komandomis.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Kiekviena toliau nurodyta vietovė naudoja savo radijo profilį arba keičia kelis numatytuosius MeshCore nustatymus. Visa, kas nenurodyta, lieka kaip numatyta, tad keiti tik tai, ką pakeitė tavo vietovė. Retransliatorius perduoda žinutes toliau visiems. Kompanionas yra mazgas, iš kurio siunti žinutes: jis susietas su tavo telefonu ar nešiojamuoju kompiuteriu per Bluetooth arba USB arba turi savo ekraną.

[Retransliatoriaus vadove](/repeater-guide/#config) parodyta, kaip pasiekti tavo
retransliatoriaus komandų eilutę. Šios svetainės [nuosekliojoje konsolėje](/firmware/console/)
komandas įvedi pats. Prie kiekvienos srities jos nustatymus taip pat gali nusiųsti per USB.
Ten pat rasi [teisinius apribojimus](/repeater-guide/#legal) 868 MHz dažnyje.

**Turi tik kompanioną?** Tada iš šio puslapio tau reikia 2 dalykų: savo apylinkės profilio ir jos regiono, jei ji jį naudoja. Visa kita skirta žmonėms, kurie prižiūri retransliatorių.

## Mažink radijo srautą {#traffic}

Šie nustatymai galioja visoms vietovėms. Kiekvienas retransliatorius perduoda toliau kiekvieną išgirstą flood žinutę. Viena tavo žinutė kainuoja vieną perdavimą ir dar po vieną už kiekvieną ją išgirdusį retransliatorių. Esant 10 % darbo ciklo ribai, retransliatorius gali siųsti 360 sekundžių per valandą. Trumpa kanalo žinutė užtrunka apie 0,5 sekundės su EU/UK (Narrow) profiliu ir 0,23 sekundės su SF7 profiliu, pavyzdžiui, Netherlands. Tada retransliatorius per valandą gali perduoti apie 650 arba 1 500 tokių žinučių, o šį kiekį dalijasi visi aplink jį. Žinutė, nukeliavusi toliau nei reikia, suvartoja dalį šio kiekio.

**Siųsk į mažiausią regioną, kuris pasiekia žmones, kuriems rašai.**
Regionai įeina vienas į kitą: šalis, provincija, vietos grupė. Kiekvienas turi savo
kodą, pavyzdžiui, `nl`, `nl-ov` ir `nl-ov-zwo`. Žinutė, skirta `nl-ov-zwo`, lieka
tos grupės kartotuvuose. Kartotuvas perduoda tik tuos regionus, kuriuos turi pats:
turėdamas `nl`, jis neperduos `nl-ov`. Įtrauk kiekvieną kartotuvą į visus regionus,
kuriuos jis aptarnauja, ir tik į juos. Kurie tai regionai, žino tavo
[vietos grupė](/community/).

**Prie sienos dėl regionų susitark su kaimynais.** Retransliatorius netoli kitos šalies
gali turėti ir tos šalies regioną, pavyzdžiui, `fr` vokiškoje Reino pusėje.
Tada jis perduoda to regiono žinutes per sieną. Pirmiausia dėl to susitark
su grupe kitoje pusėje.

**Ribok, ką tavo retransliatorius perduoda toliau.** Šie nustatymai išlaiko arti namų
srautą, kuriam nereikia keliauti toli:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: skelbimai, kuriais mazgas praneša apie save tinklui, keliauja
  ne daugiau kaip 3 šuolius.
- `flood.max.unscoped 1`: žinutė be regiono praeina ne daugiau kaip per vieną kartotuvą.

**Pažiūrėk, kiek kainuoja skelbimai.** Monrealio mesh tinkle daugiau nei 1 iš 6 paketų
buvo skelbimas: 188 927 iš 1 051 112 per 30 dienų, suskaičiuota 2026 m. rugsėjo 20 d.
Tinklo operatoriai dabar pataria naudoti
[mažiau skelbimų ir mažesnę šuolių ribą](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/).
Šios reikšmės skirtos Monrealiui. Jei tavo vietovė pakeitė šiuos nustatymus, jos
reikšmes rasi žemiau pateiktame sąraše.

## Greitesnis profilis ar mažiau srauto? {#faster}

Užimtame mesh tinkle paketai susiduria, o žinutės dingsta. Tada kai kurios grupės pereina prie greitesnio profilio. Mažesnis sklaidos koeficientas (SF) kiekvieną paketą išsiunčia per trumpesnį laiką, tačiau nepasiekia taip toli.

Nyderlandų bendruomenė tai išmatavo 2026 m. kovo 6–8 d., naudodama 138 mazgų poras,
kurias valdė 24 operatoriai. Jų
[SF bandymo ataskaitoje](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) nustatyta:

- Tose pačiose porose 33,5 % maršruto patikrų pasiekė kitą galą naudojant SF8, 59,6 %
  naudojant SF7 ir 51,5 % naudojant SF6.
- Ataskaitos vertinimu, SF7 girdi 3 dB prasčiau nei SF8.
- Pagrindinė nepavykusių maršruto patikrų priežastis buvo perkrova. Antroje vietoje
  buvo sklaidos koeficientas.

Tame mesh tinkle trumpesni paketai kompensavo tuos 3 dB. Nyderlanduose dabar
naudojamas SF7, o [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/)
žingsnis po žingsnio aprašo savo nustatymus.

Portugalija 2025 m. spalį 868 MHz dažniui pasirinko SF7. Jos
[tyrime](https://www.meshcore.pt/en/docs/articles/estudo868) apskaičiuota,
kiek laiko trunka kiekvienas paketas.
[Tęsinyje](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
paaiškinta, kodėl siauras kanalas ties 869.618 MHz nesikerta su LoRaWAN,
tinklu, kurį naudoja daug jutiklių.

Hamburgo ir Kylio grupės 2026 m. lapkričio 14 d. išbandė SF7, o MeshCore
Analyzer tai išmatavo. Stebėtojai, perėję prie SF7, priėmimui skyrė mažiau laiko.
Išsilaikiusių ryšių dalis liko įprastų dienų svyravimų ribose.
[Rezultatai](https://meshcore-analyzer.eu/#sf7-hamburg-results) pateikti vokiečių kalba.
Tada HanseMesh retransliatorių operatoriai 16 balsų prieš 2 nubalsavo už SF7. Hamburgas ir jo
apylinkės
[jį naudoja nuo 2026 m. gruodžio 6 d.](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Pirmiausia pabandyk sumažinti srautą.** Nustatymai skyriuje
[mažink radijo srautą](#traffic) nuotolio nesumažina. Prie naujo profilio pereik
vienu metu su visais vietovės mazgais: mazgas girdi tik tuos mazgus, kurių profilis toks pat.
Dėl to susitark su savo [vietos grupe](/community/).
