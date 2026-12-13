---
title: Repiitri haldamine
lead: Logi rakenduses administraatorina sisse ja muuda repiitri seadeid raadio kaudu, ilma et peaksid selle juurde ronima. Mõne käsu jaoks on vaja USB-kaablit.
description: 'MeshCore repiitri seadistamine eemalt: logi rakenduses administraatorina sisse, muuda seadeid võrgu kaudu, sea kell ja vaata, mis vajab USB-d. Kontrollitud püsivara 1.19.0 järgi.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98bdd854'
  seeded: '2026-12-12'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '85de7254', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

See leht põhineb MeshCore püsivaral 1.19.0. Menüüde nimed võivad rakenduse
versiooniti veidi erineda.

Uue repiitri seadistad kõigepealt USB kaudu: eelseadistuse, nime ja paroolid.
[Repiitri juhend](/repeater-guide/#config) näitab, kuidas. Kui repiiter on
võrgus, saad seda hallata igalt poolt, kuhu võrk ulatub.

## Logi administraatorina sisse {#login}

1. Leia repiiter oma kontaktide hulgast ja ava see.
2. Logi sisse administraatori parooliga. Kui repiiter ei vasta, vaata lehte
   [repiitrini jõudmine](/support/reach-repeater/).
3. Ava repiitri seaded või käsurida, kuhu käske sisestada.

Androidis ja iOS-is paneb rakendus sind päringute vahel ootama. Ooteajast saad
lahti, kui avad kaughalduse rakendusesisese ostuga. Windowsi ja macOS-i
rakendustes on kaughaldus juba avatud. Vaata lehte [MeshCore rakendused](/apps/#cost).

## Mida saad muuta {#settings}

Raadio kaudu kasutad samu käske nagu USB kaudu. Kõige sagedamini läheb sul vaja
neid:

| Mida | Käsk |
| --- | --- |
| Repiitri nimi | `set name <name>` |
| Repiitri asukoht | `set lat <degrees>` ja `set lon <degrees>` |
| Repiitri kell, sinu telefoni aja järgi | `clock sync` |
| Tunnid üleujutuskuulutuste vahel | `set flood.advert.interval <hours>` |
| Kuuluta repiiter kohe välja | `advert` |
| Taaskäivitus | `reboot` |

**Kasuta oma piirkonna väärtusi.** Sinu piirkonnas võib mõni vaikeväärtus olla
muudetud, näiteks tundide arv kuulutuste vahel. Lehel
[Soovitatud seaded](/guides/settings/) on need piirkondade kaupa koos
kopeeritavate käskudega. Lehe osa [hoia liiklus väike](/guides/settings/#traffic)
kehtib kõigis piirkondades.

**Sea kell aeg-ajalt õigeks.** Kui repiitril pole kellamoodulit, kaotab see iga
voolukatkestusega kellaaja. Käsuga `clock sync` sead kella oma telefoni järgi.

**Uuenda püsivara õhu kaudu.** Käsuga `start ota` alustad püsivara uuendust
plaatidel, mis seda toetavad. Sammud leiad
[repiitri juhendist](/repeater-guide/#update).

## Mis vajab USB-d {#usb}

Mõni käsk töötab ainult USB kaudu, näiteks `set freq` ja tehaseseadete
taastamine `erase`. Kui muudad eelseadistust raadio kaudu, võib ka sinu ühendus
katkeda: repiiter ei kuule siis enam sinu companion-seadet. Muuda eelseadistust
USB kaudu.

Kõik käsud koos selgituse ja algväärtusega leiad lehelt
[CLI käsud](/guides/cli/).
