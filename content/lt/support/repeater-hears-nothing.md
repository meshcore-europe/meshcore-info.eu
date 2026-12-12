---
title: Tavo retransliatorius nieko negirdi
lead: Tavo retransliatorius veikia, bet jo sąraše nesimato nė vieno netoliese esančio mazgo. Patikrink profilį, priėmimo stiprinimą, anteną, triukšmo lygį ir trukdžius, būtent tokia tvarka.
description: MeshCore retransliatorius nieko negirdi? Patikrink jo radijo profilį, sustiprintą priėmimo stiprinimą, anteną, triukšmo lygį ir trukdžius prie jo dažnio. Kiekvienam žingsniui rasi komandas. Patikrinta su programine įranga 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-12'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

Šis puslapis atitinka MeshCore programinę įrangą 1.19.0. Komandas rašyk
[nuosekliojoje konsolėje](/firmware/console/) per USB arba prisijungęs nuotoliu
iš savo kompaniono. Kiekviena komanda paaiškinta puslapyje
[CLI komandos](/guides/cli/).

## 1. Patikrink, ką jis girdi {#check}

`neighbors` parodo retransliatorius, kuriuos jis girdėjo tiesiogiai, pagal jų
paskutinius 8 skelbimus. `stats-radio` (tik per USB) parodo triukšmo lygį,
paskutinio signalo stiprumą ir priėmimo klaidas.

## 2. Profilis atitinka tavo vietovę {#preset}

```
get radio
```

Visos 4 reikšmės (dažnis, juostos plotis, plitimo koeficientas ir kodavimo
santykis) turi atitikti profilį iš [tavo vietovės nustatymų](/guides/settings/).
Jei bent viena skiriasi, retransliatorius nieko negirdi.

## 3. Padidintas priėmimo stiprinimas įjungtas {#rxgain}

```
get radio.rxgain
```

Turi būti rodoma `on`. Jei retransliatorių atnaujinai iki 1.14.1 ar naujesnės
versijos neištrynęs flash atminties, gali būti nustatyta `off`. Įjunk jį komanda
`set radio.rxgain on`.

## 4. Antena {#antenna}

Patikrink, ar antena tvirtai prisukta ir tinka 868 MHz dažniui. Patikrink ir
jos kabelį: jis neturi būti suspaustas ar šlapias. [Antenų vadove](/guides/antenna/)
rasi daugiau apie jungtis ir nuostolius kabelyje.

## 5. Perskaityk triukšmo lygį {#noise}

`stats-radio` parodo triukšmo lygį dBm vienetais. Tai radijo triukšmas, kurį
tavo retransliatorius girdi, kai niekas nesiunčia. Kuo žemesnis, tuo tyliau.
2026 m. gruodžio 2 d. pusė iš 1 543 stebėtojų svetainėje
[MeshCore Analyzer](https://meshcore-analyzer.eu/#observers) rodė -109 dBm ar
mažiau. Tyliausias ketvirtadalis rodė -115 ar mažiau, triukšmingiausia
dešimtoji dalis -91 ar daugiau.

- **-110 ar mažiau:** vieta tyli. Jei retransliatorius vis tiek nieko negirdi,
  priežasties ieškok 2–4 žingsniuose.
- **Daugiau nei -100:** tavo retransliatorius pusiau kurčias. Kiekvienas dB virš
  -110 reiškia, kad mazgui reikia vienu dB stipresnio signalo, kad jį pasiektų. Todėl
  jis negirdi silpnų mazgų, kuriuos girdi tylus retransliatorius. Ieškok stipraus
  siųstuvo prie antenos, pavyzdžiui, mobiliojo ryšio bokšto ant to paties stogo.
  Tada išbandyk 6 žingsnį. Jei tai nepadeda, naudok filtrą.

**Pasirink filtrą.** Filtras tarp radijo ir antenos praleidžia tavo juostą ir
blokuoja visa kita. Mažos galios mazgui pakanka mažo SAW filtro. Ant stiebo su
mobiliojo ryšio antenomis arba kai galia viršija SAW filtro vardinę galią, naudok
ertminį filtrą: jo nuostoliai mažesni, ir jis atlaiko kelis vatus.
[Antenų vadove](/guides/antenna/#filters) abu filtrai palyginti ir nurodyta, ką
tikrinti duomenų lape.

Jei tavo retransliatorius kartu yra ir stebėtojas, MeshCore Analyzer jo puslapyje
rodo triukšmo lygio grafiką pagal valandas. Jei lygis šokteli tomis pačiomis
valandomis, tai rodo siųstuvą, kuris tuo metu įjungtas.

## 6. Trukdžiai apkurtina radiją {#agc}

Stiprus siųstuvas, veikiantis artimu tavo retransliatoriui dažniu, gali apkurtinti
jo radiją silpniems signalams. Padeda, jei kas kelias sekundes iš naujo nustatai
radijo stiprinimo valdymą:

```
set agc.reset.interval 4
```

Reikšmė nurodoma sekundėmis ir apvalinama žemyn iki 4 kartotinio. `0` šią
funkciją išjungia, ir tai yra numatytoji reikšmė.

**Vis dar nepavyksta?** Klausk savo [vietinės grupės](/community/) arba peržiūrėk
kitas [problemas](/support/).
