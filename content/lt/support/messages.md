---
title: Žinutės nepasiekia gavėjo
lead: Siunti žinutę, o kita pusė jos taip ir negauna. Išsiaiškink, ar tai tiesioginė žinutė, ar kanalas, ir patikrink to tipo priežastis.
description: MeshCore žinutės nepasiekia gavėjo? Patikrink kontaktus abiejose pusėse, retransliatorių regionus, kanalo pavadinimą ir raktą bei savo mazgo aprėptį. Patikrinta su programine įranga 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b9c60bca'
  seeded: '2026-12-12'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '9557c96c', 'bf9df677']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', '5e02c996', '2aac749f', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', 'f9cb8da3', '3526eddc', '203ae516', '9f6efd17']
---

Šis puslapis aprašo MeshCore programinę įrangą 1.19.0. Pirmiausia patikrink,
ar tavo mazgas apskritai mato kitus mazgus. Jei ne, pradėk nuo puslapio
[nėra mazgų ar kontaktų](/support/no-nodes/).

## Tiesioginė žinutė nepasiekia gavėjo {#direct}

**Tu ir kitas žmogus turite turėti vienas kitą kontaktuose.** Mazgas išmeta nepažįstamo
siuntėjo žinutę ir jam apie tai nepraneša. Išsiųsk flood skelbimą ir paprašyk
kito žmogaus padaryti tą patį. Tada abu atsirasite vienas kito sąraše.

**Seni kontaktai veikia, nauji niekada.** Pirmoji žinutė siunčiama flood būdu.
Jei joje nurodytas regionas, retransliatorius ją perduoda tik tada, kai turi tą
regioną. Žinutė be regiono praeina, nebent retransliatorius tokias blokuoja.
Vėlesnės žinutės keliauja išmoktu maršrutu, ir regiono patikra jų nestabdo.
Paklausk savo [vietinės grupės](/community/), kokius regionus turi aplinkiniai
retransliatoriai, ir patikrink [savo vietovės nustatymus](/guides/settings/#traffic).

**Žinutė pasiekia gavėją, o patvirtinimas ne.** Kitas žmogus perskaitė tavo
žinutę, o tavo programėlė vis dar laukia. Kelias atgal gali būti silpnesnis nei
kelias pirmyn. Gavusi pirmąją žinutę, gavėjo programėlė patvirtinimą siunčia
flood būdu savo regione. Jei tavo ir kito žmogaus regionai skiriasi ir nė vienas
retransliatorius neturi abiejų, patvirtinimas tavęs niekada nepasieks. Susitark
su kontaktu dėl vieno regiono arba paklausk savo [vietinės grupės](/community/),
kurį naudoti.

**Anksčiau veikė, o dabar nustojo.** Žinutė žinomam kontaktui keliauja išmoktu
maršrutu. Kai dingsta kuris nors to maršruto retransliatorius, žinutė pakeliui
pasimeta. Programėlėje iš naujo nustatyk maršrutą iki to kontakto. Tada kita
žinutė bus siunčiama flood būdu ir ras naują maršrutą.

## Kanalo žinutė nepasiekia gavėjo {#channel}

**Naudojate tą patį kanalą.** Kanalas yra pavadinimas ir raktas. Grotažymės
kanalo, pavyzdžiui, `#nl`, raktas išvedamas iš pavadinimo. Todėl tas pats
pavadinimas reiškia tą patį kanalą. Patikrink rašybą kartu su `#`. Privačiam
kanalui tau ir kitam žmogui reikia to paties rakto. Puslapyje
[Rask kanalus](/guides/channels/) matysi savo šalyje girdimus kanalus su jų
raktais.

**Aplinkiniai retransliatoriai turi kanalo regioną.** Kanalo žinutė visada
siunčiama flood būdu. Jei joje nurodytas regionas, retransliatorius be to
regiono jos neperduoda, kaip ir pirmosios tiesioginės žinutės atveju aukščiau.
Be regiono ji praeina, nebent retransliatorius tokias blokuoja.

## Tavo žinutė neišeina {#reach}

Skaitai, ką rašo kiti, bet niekas tau neatsako. Vadinasi, tavo profilis teisingas:
su netinkamu nieko negirdėtum.

**Pažiūrėk, ar tave išgirdo retransliatorius.** Programėlė gali suskaičiuoti,
kiek kartų tavo mazgas girdėjo retransliatorių perduodant tavo žinutę. Jei
girdėjo, tavo žinutę turi netoliese esantis retransliatorius. Apie gavėją tai
nieko nesako. Tiesioginei žinutei gavėjas atsiunčia patvirtinimą, kanalo
žinutei niekada.

**Retransliatorius tave pasiekia, o tu jo ne.** Aukštai įrengtas
retransliatorius su gera antena pasiekia mažą mazgą. Tačiau to mazgo signalas
ten per silpnas, kad prasimuštų pro triukšmą. Retransliatorius tavo kontaktų
sąraše ne visada yra aprėptyje: retransliatoriai perduoda skelbimus toliau,
pagal nutylėjimą iki 8 šuolių. [Žemėlapiuose](/map/) matyti, kur yra
retransliatoriai. Išnešk mazgą į lauką arba prie aukšto lango ir patikrink, ar
antena prisukta. Įrenginių surinkėjai praneša apie antenas, parduodamas kaip
868 MHz, nors jos skirtos 915 MHz. Žr. [antenų vadovą](/guides/antenna/).
[Atsek maršrutą](/support/reach-repeater/#ping) ir pamatysi, kuris šuolis silpnas.

**Tavo žinutės neturi regiono.** Naujas kompanionas neturi nustatyto regiono.
Daug kur retransliatoriai nustatyti išmesti žinutes be regiono, iš karto arba po
tam tikro šuolių skaičiaus. Tavo mazgas gaunamų žinučių pagal regioną nefiltruoja,
todėl kitų žinutes ir toliau skaitai. Paklausk savo [vietinės grupės](/community/),
kokį regioną nustatyti.

**Nustatei ilgesnes maršruto maišos reikšmes.** Retransliatoriai su programine
įranga 1.13 ar senesne išmeta žinutes, kurių maršruto maiša yra 2 arba 3 baitai.
Programėlės eksperimentiniuose nustatymuose grąžink 1 baitą ir siųsk iš naujo.

**Heltec V4 plokštėje programėlė rodo 10 dBm.** Taip ir turi būti, todėl
nedidink: plokštės stiprintuvas padidina galią iki maždaug 22 dBm.

**Vis dar nepavyksta?** Paklausk savo [vietinės grupės](/community/) arba
peržiūrėk kitas [problemas](/support/).
