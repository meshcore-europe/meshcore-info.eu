---
title: Kaip pradėti
lead: Nuo naujo radijo iki pirmosios žinutės mesh tinkle. Tau reikia mažo LoRa radijo, kompiuterio, kuriuo jame įdiegsi MeshCore, ir telefono ar nešiojamojo kompiuterio programėlei.
description: Įdiek MeshCore savo radijuje iš naršyklės, susiek programėlę, nustatyk radijo profilį ir regioną, kuriuos naudoja tavo apylinkė, ir išsiųsk pirmąją žinutę.
eyebrow: 6 žingsniai · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Šie žingsniai parašyti MeshCore programinei įrangai 1.19.0. Tavo programėlės versijoje meniu gali vadintis truputį kitaip.

Šie žodžiai kartojasi kiekviename žingsnyje:

- **Plokštė** yra mažas LoRa įrenginys, kurį nusiperki. LoRa yra radijo technika, kuri siunčia trumpas žinutes dideliu atstumu ir naudoja mažai energijos.
- **Programinė įranga** yra programa, kuri veikia plokštėje. Ją ten įdiegti vadinama **įrašyti** (flash).
- **Mazgas** yra plokštė su MeshCore. Mazgas, iš kurio siunti savo žinutes, vadinamas **kompanionu**.
- **Retransliatorius** yra mazgas, kuris persiunčia kitų žinutes.

## 1. Pasirink plokštę {#device}

[Įrenginių puslapyje](/devices/) prie kiekvienos plokštės parašyta, kam ji tinka. Pasirink tokią, prie kurios parašyta kompanionas. Ją susieji su telefonu ar nešiojamuoju kompiuteriu per Bluetooth arba USB. Yra ir plokščių su savo ekranu ir klaviatūra, joms telefono nereikia.

Imk versiją, skirtą 868 MHz. Su dėžutėje esančia antena gali drąsiai pradėti.

Tavo plokštėje dabar yra Meshtastic? Tada pakeisk jį į MeshCore. Po to su Meshtastic mazgais susirašinėti nebegalėsi.

{{< callout type="warning" >}}
Visada pirmiau prijunk anteną ir tik tada įjunk plokštę. Kai LoRa radijas siunčia be antenos, lustas gali sugesti.
{{< /callout >}}

## 2. Įdiek joje MeshCore {#flash}

1. Prijunk plokštę prie kompiuterio USB kabeliu. Jei kompiuteris plokštės nemato, pabandyk kitą kabelį. Kai kurie kabeliai gali tik krauti.
2. Atidaryk [įrašymo įrankį](/firmware/flasher/) naršyklėje Chrome, Edge arba Opera.
3. Pasirink savo plokštę, o tada vaidmenį **Kompanionas, Bluetooth**. Jei ją naudosi tik su kabeliu, pasirink **Kompanionas, USB**.
4. Naujai plokštei pasirink **Švarus diegimas** ir paspausk **Prijunk ir įrašyk**. Kai kurioms plokštėms failą į plokštę nukopijuoji ranka. Tada įrašymo įrankis parodo, kaip tai padaryti.

Jei vėliau norėsi naujesnės versijos, pasirink **Atnaujinimas**. Tada išliks tavo kontaktai ir raktas, pagal kurį kiti atpažįsta tavo mazgą. Švariai diegiant dingsta abu.

Jei nepavyksta, žiūrėk [žiniatinklio įrašymo įrankis neveikia](/support/flasher/).

## 3. Įdiek programėlę {#app}

Oficiali MeshCore programėlė yra skirta Android, iOS, Windows, macOS ir Linux. Puslapyje [MeshCore programėlės](/apps/) yra visos versijos ir jų kainos. Kompiuteryje nieko diegti nereikia: atidaryk [app.meshcore.nz](https://app.meshcore.nz) naršyklėje Chrome arba Edge ir prijunk mazgą USB kabeliu.

Mums taip pat patinka [KiekR](https://kiekr.app/). Šia programėle siunti žinutes ir žemėlapyje matai, kur turi ryšį. KiekR dar yra beta versijos ir skirta tik telefonui. Kituose žingsniuose naudojame oficialią programėlę.

## 4. Susiek savo mazgą {#pair}

Įjunk mazgą, atidaryk programėlę ir prisijunk per Bluetooth. Jei programėlė prašo PIN kodo, jį rasi mazgo ekrane. Jei mazgas ekrano neturi, kodas yra `123456`.

Tada duok mazgui pavadinimą. Jį mato visi tinkle, todėl geriau nenaudok viso savo vardo ar adreso.

## 5. Nustatyk savo profilį ir regioną {#preset}

Tavo radijo reikšmės turi būti tokios pačios kaip aplinkinių mazgų, kitaip nieko negirdi. Tam ir yra **profiliai**: 1 pasirinkimas teisingai nustato visas reikšmes. Programėlės radijo nustatymuose pasirink profilį, kurį naudoja netoli tavęs.

{{< presets >}}

Jei tavo šalies nėra sąraše, pasirink **EU/UK (Narrow)**. Jei tavo profilio programėlėje trūksta, reikšmes gali įvesti ir ranka.

Kai kuriose vietovėse reikia ir **regiono**. Tai trumpas kodas vietovei, kurią turi pasiekti tavo žinutė, pavyzdžiui, `nl` Nyderlandams. Naujas kompanionas regiono dar neturi. Tada gali skaityti, ką rašo kiti, bet retransliatoriai, kurie žiūri į regioną, tavo žinučių nepersiunčia.

1. Susirask savo apylinkę [rekomenduojamuose nustatymuose](/guides/settings/) arba paklausk savo [vietinės grupės](/community/), kurio kodo tau reikia.
2. Įvesk tą kodą programėlėje kaip numatytąjį regioną. Laukas yra eksperimentiniuose nustatymuose.

Jei netoli tavęs regionų nenaudoja, palik lauką tuščią.

## 6. Pasisveikink {#hello}

1. **Parodyk, kad čia esi.** Paspausk skelbimo mygtuką programėlėje ir pasirink *flood*. *Skelbimas* (advert) yra trumpa žinutė su tavo mazgo pavadinimu. Retransliatoriai jį persiunčia toliau, kad tave galėtų pridėti ir toliau esantys žmonės.
2. **Parašyk ką nors kanale Public.** Šis kanalas jau yra tavo programėlėje. Kontaktų jam nereikia, ir kiekvienas, kas gauna tavo žinutę, gali ją perskaityti.
3. **Duok kontaktų sąrašui šiek tiek laiko.** Žmogų pamatai tik tada, kai gauni skelbimą iš jo mazgo. Retransliatoriai pagal numatytuosius nustatymus jį siunčia kas 47 valandas, todėl pirmąją dieną sąrašas dar gali būti tuščias.
4. **Pridėk ką nors ranka.** Galima ir be skelbimo: nuskaityk programėle mazgo QR kodą. Svetainėje [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) jį rasi kiekvieno ten išgirsto mazgo puslapyje.
5. **Išsiųsk asmeninę žinutę.** Atidaryk kontaktą ir parašyk žinutę. Kitas žmogus taip pat turi turėti tave tarp kontaktų.
6. **Pridėk kanalą.** Viršuje dešinėje bakstelėk 3 taškus, pasirink *Add Channel*, tada *Join a Hashtag Channel* ir įvesk pavadinimą. Bandymui naudok `#test`. Tavo [vietinė grupė](/community/) žino, kokie kanalai yra netoli tavęs, pavyzdžiui, `#nl`.

Nori su kitais susitikti ir gyvai? Pažiūrėk, ar netoli tavęs yra [susitikimas](/meetings/).

## Kai kas nors neveikia {#troubleshooting}

- **Programėlė neranda tavo mazgo arba nepavyksta susieti.** Galbūt plokštėje įrašyta USB versija. Skaityk toliau puslapyje [Bluetooth ir susiejimas](/support/bluetooth/).
- **Kontaktų sąrašas tuščias ir po 2 dienų.** Skaityk toliau puslapyje [nėra mazgų ar kontaktų](/support/no-nodes/).
- **Skaitai kitus, bet niekas neatsako.** Pirmiausia patikrink, ar tavo regionas teisingas. Skaityk toliau puslapyje [žinutės nepasiekia gavėjo](/support/messages/#reach).
- **Kas nors kita.** Skiltyje [Pagalba](/support/) yra puslapis kiekvienai problemai, o tavo [vietinė grupė](/community/) pažįsta tinklą aplink tave.
