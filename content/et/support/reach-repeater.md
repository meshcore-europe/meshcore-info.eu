---
title: Repiitri poole ühendust võtma
lead: 'Repiitrini jõuad võrgu kaudu oma companionist: logid sisse selle parooliga ja loed selle olekut. Bluetoothiga repiitriga ühendust ei saa.'
description: 'Ühendu MeshCore repiitriga: logi rakendusest võrgu kaudu sisse külalise või adminina, kontrolli, kas see vastab, ja jälgi teekonda selleni. Kontrollitud püsivara 1.19.0 järgi.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '58a1365d'
  seeded: '2026-12-12'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '37a97b1a', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', '9e32cba7', '0dfff463', '4d146221']
---

See leht põhineb MeshCore püsivaral 1.19.0. Menüüde nimed võivad rakenduse
versiooniti veidi erineda.

Repiitril pole Bluetoothi. Sellega saad ühendust võrgu või kaabli kaudu:

- **Võrgu kaudu**, oma companioni rakendusest. See toimib kõikjal, kuhu võrk
  ulatub.
- **USB kaudu**, kaabliga, [jadakonsoolis](/firmware/console/).

## Logi sisse võrgu kaudu {#login}

1. Leia repiiter oma kontaktide seast. See ilmub sinna, kui selle kuulutus
   on sinuni jõudnud. Repiitrid saadavad kuulutuse iga 47 tunni järel.
2. Ava see ja logi sisse.
   - **Külalisena** külalise parooliga või ilma paroolita, kui sellel parooli
     pole. Näed selle olekut ja naabreid.
   - **Lugemisõiguse parooliga**, kui omanik on selle määranud. Näed ka selle
     andureid. Repiitritel on see parool alates versioonist 1.19.
   - **Adminina** admini parooliga. Saad ka selle seadeid muuta.
     Vaata lehte [repiitri haldamine](/support/manage-repeater/).
3. Kui oled sisse loginud, küsi selle olekut: akutase, tööaeg ning saadetud ja
   kuuldud pakettide arv.

Iga päring tekitab võrgus liiklust. Logi sisse siis, kui sul on vaja, mitte
taimeri järgi.

## Kontrolli, kas see vastab {#ping}

Vastus sinu sisselogimisele ongi kontroll: repiiter kuulis sind ja sina kuulsid
seda. Kui vastust pole, ei jõudnud üks neist kahest kohale. Proovi uuesti
kõrgemast kohast või kontrolli teekonda, nagu allpool kirjeldatud.

**Jälgi teekonda.** Rakendusest saad saata jälituse mööda teekonda kontaktini.
Iga repiiter teekonnal lisab, kui hästi ta eelmist kuulis. Nii näed, milline
hüpe on nõrk.

## See ei vasta {#fails}

- **Parool on vale.** Valele paroolile repiiter üldse ei vasta. Seepärast
  tundub, nagu oleks see levialast väljas.
- **See on levialast väljas.** Vaata lehelt
  [sõlmi ega kontakte pole](/support/no-nodes/#reach), kuidas leida levialas
  olev repiiter.
- **Teekond selleni on katki.** Lähtesta rakenduses repiitri teekond. Siis
  levib järgmine sisselogimine üleujutusena.

Edasi: [repiitri haldamine](/support/manage-repeater/).
