---
title: Kai elektros nėra kelias dienas
lead: MeshCore neveikia be pasiruošimo. Jam nereikia nei interneto, nei elektros tinklo, bet viską turi paruošti, kol elektra dar yra. Ką susitvarkyti dabar ir kaip naudotis mesh tinklu, kai elektros nėra.
description: 'Paruošk MeshCore ilgam elektros dingimui: įkrauk ir išbandyk kompanioną, žinok vietinės grupės kanalą, palaikyk retransliatoriaus darbą iš baterijos ar saulės ir siųsk mažiau, kol elektros nėra.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '4d7e9406'
  seeded: '2026-12-25'
  fields: {title: 'd0928dc1', lead: 'c2cd8f40', description: '69fbf406'}
  sections: ['1aeff80d', 'c0199dfb', 'c0c904d3', 'b1c1ebc7', 'ef224612']
  blocks: ['adb0f29e', 'bed6b0c8', 'c9437770', 'c958a61a', 'f25705d0', '390e3cb9', '34a375cc', 'bd673703', '1e1539fa', 'c0c80516', 'df5bb7e6', '5f9ed6c5']
---

Kompanionas ir retransliatorius su baterija toliau perduoda žinutes, kai
dingsta elektra ir internetas. Tai veikia, tik jei viską paruoši iš
anksto. Kai elektros nėra, programėlės neatsisiųsi, kanalo nesurasi ir
plokštės nenusipirksi. Šis puslapis remiasi MeshCore programine įranga 1.19.0.

{{< callout type="warning" >}}
MeshCore nėra pagalbos tarnyba. Iškilus pavojui, skambink 112. Niekas
nežino, ar mesh tinklas šalia tavęs krizės metu perduos žinutę: tai
priklauso nuo aplinkinių retransliatorių, jų baterijų ir srauto.
{{< /callout >}}

## Kol elektra dar yra {#before}

- **Paruošk kompanioną dabar.** Kompanionas yra mazgas, iš kurio rašai
  žinutes. Jis susietas su tavo telefonu. MeshCore programėlė jungiasi prie
  jo per Bluetooth, be interneto. Šiandien įrašyk programinę įrangą,
  susiek jį su telefonu ir nustatyk savo vietovės
  [profilį](/guides/settings/).
- **Išsaugok kontaktus ir kanalus.** Įtrauk į kontaktus žmones, su kuriais
  nori susisiekti, ir prisijunk prie vietinių kanalų. Kai elektros nėra,
  jų nesurasi jokioje svetainėje.
- **Susitark dėl kanalo su namiškiais.** Pasirink vieną kanalą ir laiką,
  kada jį tikrinti, pavyzdžiui, kiekvienos valandos pradžioje. Užrašyk tai
  ant popieriaus.
- **Pažink savo vietinę grupę.** Tavo [vietinė grupė](/community/) žino,
  kurie retransliatoriai turi baterijas. Galbūt ji tam turi ir kanalą.
  Paklausk dabar.
- **Įkrauk ir laikyk įkrautus.** Turėk išorinę bateriją telefonui ir
  kompanionui, ir kas mėnesį juos abu įkrauk. Patikrink, kiek laiko tavo
  kompanionas veikia nuo vieno įkrovimo.
- **Išbandyk.** Kartą per mėnesį nusiųsk žinutę kam nors už kelių gatvių.
  Taip žinosi, kad viskas veikia, dar prieš tai, kai to prireiks.

## Tavo retransliatorius {#repeater}

Retransliatorius perduoda žinutes toliau visiems. Jei jis maitinamas iš
elektros tinklo, dingus elektrai jis išsijungia. Kad jis veiktų toliau:

- **Duok jam bateriją.** Planuok bent nuo 5 iki 7 dienų be saulės. [Retransliatorių vadovas](/repeater-guide/#power) rodo, kaip išmatuoti sąnaudas ir parinkti baterijos bei modulio dydį.
- **Įjunk energijos taupymą.** `powersaving on` leidžia retransliatoriui miegoti tarp paketų.
- **Palaikyk teisingą laikrodį.** Retransliatorius be laikrodžio modulio praranda laiką po kiekvieno elektros dingimo. `clock sync` iš tavo telefono nustato jį iš naujo.

## Kai elektros nėra {#during}

- **Siųsk mažiau.** Kiekvienas retransliatorius, išgirdęs tavo žinutę, ją
  persiunčia, o eterio laiką jie visi dalijasi. Rašyk trumpai ir
  nekartok žinutės, į kurią dar neatsakyta.
- **Lik savo regione.** Siųsk į mažiausią [regioną](/guides/settings/#traffic),
  kuris pasiekia žmones, kuriems rašai.
- **Taupyk baterijas.** Sumažink telefono ekrano ryškumą ir tikrink mesh
  tinklą sutartu laiku, o ne visą dieną.
- **Būk pasiruošęs spragoms.** [Aprėpties žemėlapiams](/map/) ir
  analizatoriams reikia interneto, todėl jie nustoja veikti. Kai
  retransliatoriui išsenka baterija, jis iškrenta iš mesh tinklo. Tada
  žinutės gali keliauti kitu maršrutu arba visai nepasiekti adresato.

## Ko dar tau reikia {#else}

MeshCore perduoda trumpas tekstines žinutes. Jis neatstoja radijo imtuvo
naujienoms ar telefono ryšio su pagalbos tarnybomis. Ką dar laikyti
namuose, nurodo tavo šalies valdžia, pavyzdžiui,
[Denk vooruit](https://www.denkvooruit.nl) Nyderlanduose ir
[BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html)
Vokietijoje.

Europos Komisijos 2026 m. lapkričio
[gairės dėl gyventojų pasirengimo](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness)
siūlo, kad namų ūkio plane būtų nurodyta, kaip susisieksi su šeima ir
draugais, kai mobilieji tinklai neveikia. Mesh tinklas gali būti vienas iš
būdų, kai jį išbandysi iš namų. Gairėse joks mesh radijas neminimas.
