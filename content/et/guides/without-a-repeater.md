---
title: Saada sõnumeid grupina ilma repiiterita
lead: Matkal, paadis või festivaliplatsil ei pruugi ükski repiiter sinuni ulatuda. Sinu sõlmed kuulevad teineteist otseulatuses ikkagi ja repiiter, mille kaasa võtad, viib sind kaugemale.
description: 'Kasuta MeshCore''i grupina, kui ükski repiiter sinuni ei ulatu: saada sõnumeid otseulatuses, too oma repiiter või kasuta Repeat Mode''i sagedusel 869.495 MHz. Kontrollitud püsivara 1.19.0 põhjal.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-12'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Leht põhineb MeshCore'i püsivara versioonil 1.19.0.

## Otseses levialas {#direct}

Companionid on sõlmed, millest sa sõnumeid saadad. Otseses levialas kuulevad nad
üksteist ka ilma repiitrita. Sul pole midagi lisaks vaja.

- Pane kõigile sama eelseadistus.
- Otsesõnumite jaoks peavad mõlemad sõlmed olema teineteisel kontaktina. Saada
  kuulutus; levialas piisab null-hüppega kuulutusest.
- Kogu grupi jaoks kasuta jagatud võtmega privaatset kanalit või
  räsimärgiga kanalit.

Seinad, mäed ja inimeste kehad vähendavad leviala.

## Võta kaasa repiiter {#repeater}

Repiiter on sõlm, mis annab sõnumeid edasi. Oma kaasa võetud repiiter on parim viis
kaugemale jõuda. Paigalda [flasheriga](/firmware/flasher/) plaadile repiitri püsivara.
Seejärel anna sellele oma eelseadistus, nimi ja uus administraatori parool.
Sammud leiad [repiitri juhendist](/repeater-guide/#config).

Pane see nii kõrgele kui saad: telgipostile, mastile või künkale. Toiteks sobib
akupank või aku.

Sinu enda sõlmede seaded jäävad tavapäraseks. Oled taas võrgus kohe, kui mõni selle
võrgu repiiter on lähedal.

- **Piirkond.** Uus repiiter annab sõnumeid edasi ilma piirkonnata. Kas kellegi
  rakendus saadab sõnumeid piirkonnaga, kas vaikepiirkonnana või kanalil? Lisa see piirkond
  repiitrile või eemalda see rakendusest.
- **Eetriaeg.** Sisesta `set dutycycle 10`. Repiiter alustab väärtusega 50%
  ja Euroopa piirang selles sagedusalas on 10%.

Liikuv repiiter lõhub teekonnad, mille su sõlmed on õppinud. Lähtesta
rakenduses kontakti teekond või kasuta kanalit.

[Room server](/guides/room-server/) hoiab alles viimased 32 postitust neile, kes
olid levialast väljas. Vaikimisi see sõnumeid edasi ei anna.

## Kordusrežiim {#repeat-mode}

Kui kordusrežiim on sees, annab ka companion sõnumeid edasi. See on olemas alates
püsivarast 1.13 ja töötab ainult 3 sagedusel: 433.000, 869.495 ja
918.000 MHz. Euroopas sobib neist ainult 869.495 MHz. 433.000 jääb veidi alla
litsentsivaba sagedusala ja 918 kohta kehtib suures osas Euroopas väga range piirang.

Kasuta seda viimase võimalusena, sest sellel on piirangud:

- **Sa lahkud võrgust.** Ükski Euroopa eelseadistus ei kasuta sagedust 869.495 MHz.
  Kõik grupi liikmed lülituvad samadele 4 raadioväärtusele ja hiljem tagasi.
- **Kasuta ribalaiust 62.5 või 125 kHz.** 250 kHz ulatub üle sagedusala serva.
  Sagedusala on 869.4 kuni 869.65 MHz.
- **Vähemalt ühel sõlmel on kordusrežiim sees.**
- **Hoia grupp väike.** Püsivara ei piira, kui kaugele sõnumit edasi antakse.
- **Saada vähe.** Seaduslik piirang on 10% ajast. Companion ei peata sind enne 50% piiri.

## Testi kodus {#test}

Seadista kõik enne lahkumist valmis. Kõnni teistest eemale ja vaata, kus sõnumid enam kohale ei jõua. Lae iga sõlm täis ja paki kaasa varuaku.

## Hädaolukorrad {#emergencies}

Ära looda abi kutsumisel MeshCore'ile: levialas ei pruugi kedagi olla
ja keegi pole kohustatud kuulama. Mägedes kanna kaasas isiklikku hädaabimajakat (PLB).
Merel kanna kaasas PLB-d ja VHF-raadiot.
