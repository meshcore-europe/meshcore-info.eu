---
title: Kaip pradėti
lead: Nuo naujo radijo iki pirmosios žinutės mesh tinkle. Tau reikia mažo LoRa radijo, kompiuterio, kuriuo jame įdiegsi MeshCore, ir telefono ar nešiojamojo kompiuterio programėlei.
description: Įdiek MeshCore savo radijuje iš naršyklės, susiek programėlę, nustatyk radijo profilį ir regioną, kuriuos naudoja tavo apylinkė, ir išsiųsk pirmąją žinutę.
eyebrow: 6 žingsniai · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Šie žingsniai atitinka MeshCore programinę įrangą 1.19.0. Meniu pavadinimai programėlėje skirtingose versijose gali šiek tiek skirtis.

Šie žodžiai kartojasi kiekviename žingsnyje:

- **Plokštė** yra mažas LoRa radijas, kurį nusiperki. LoRa perduoda trumpas žinutes toli, naudodama mažai energijos.
- **Programinė įranga** yra plokštės programa. **Įrašyti** (flash) reiškia ją ten įdiegti.
- **Mazgas** yra plokštė, kurioje veikia MeshCore. Tavasis tampa **kompanionu**: mazgu, iš kurio rašai.
- **Retransliatorius** yra mazgas, kuris persiunčia kitų žinutes.

## 1. Pasirink plokštę {#device}

[Įrenginių puslapyje](/devices/) pasirink plokštę, prie kurios parašyta kompanionas. Ją susieji su telefonu ar nešiojamuoju kompiuteriu per Bluetooth arba USB. Kai kurios plokštės turi savo ekraną ir klaviatūrą ir veikia be telefono.

Imk 868 MHz versiją. Dėžutėje esančios antenos pakanka.

Tavo plokštėje dabar veikia Meshtastic? MeshCore jį pakeičia, o šie 2 negali susikalbėti tarpusavyje.

{{< callout type="warning" >}}
Prijunk anteną prieš įjungdamas radiją. LoRa radijas, siųsdamas be antenos, gali sugadinti savo lustą.
{{< /callout >}}

## 2. Įdiek joje MeshCore {#flash}

1. Prijunk plokštę prie kompiuterio USB duomenų kabeliu. Kai kurie kabeliai tik krauna, ir tada kompiuteris plokštės nemato.
2. Atidaryk [įrašymo įrankį](/firmware/flasher/) naršyklėje Chrome, Edge arba Opera.
3. Pasirink savo plokštę ir vaidmenį **Kompanionas, Bluetooth**. Pasirink **Kompanionas, USB**, jei ją naudosi tik su kabeliu.
4. Naujai plokštei pasirink **Švarus diegimas** ir paspausk **Prijunk ir įrašyk**. Kai kurioms plokštėms vietoj to nukopijuoji failą į plokštę; įrašymo įrankis parodo, kaip.

Pasirink **Atnaujinimas**, kai vėliau diegsi naujesnę versiją. Ji išsaugo tavo kontaktus ir tavo raktą, pagal kurį kiti atpažįsta tavo mazgą. Naujas diegimas ištrina abu.

Sustoja pusiaukelėje? Žiūrėk [žiniatinklio įrašymo įrankis neveikia](/support/flasher/).

## 3. Įdiek programėlę {#app}

Oficiali MeshCore programėlė veikia sistemose Android, iOS, Windows, macOS ir Linux. [MeshCore programėlės](/apps/) pateikia nuorodas į kiekvieną versiją ir nurodo, kiek ji kainuoja. Kompiuteryje taip pat gali naudoti [app.meshcore.nz](https://app.meshcore.nz) naršyklėje Chrome arba Edge, su USB kabeliu.

Mums taip pat patinka [KiekR](https://kiekr.app/), žinučių programėlė telefonui, kuri dar ir žymi aprėptį žemėlapyje. Ji yra beta versijos. Kiti žingsniai atitinka oficialią programėlę.

## 4. Susiek savo mazgą {#pair}

Įjunk mazgą, atidaryk programėlę ir prisijunk prie jo per Bluetooth. Kai paprašys PIN kodo:

- mazgas **su** ekranu parodo PIN kodą, tad įvesk jį;
- mazgas **be** ekrano naudoja `123456`.

Tada duok savo mazgui pavadinimą. Jį mato visi tinkle, todėl nerašyk viso vardo ir adreso, nebent nori jais dalytis.

## 5. Nustatyk savo apylinkės profilį ir regioną {#preset}

**Profilis yra būtinas.** Jis nustato dažnį ir dar 3 radijo reikšmes. Su kitokiomis reikšmėmis nei aplinkinių mazgų nieko negirdi. Programėlės radijo nustatymuose pasirink profilį, kurį naudoja tavo apylinkė:

{{< presets >}}

Tavo šalies nėra sąraše? Tada naudok **EU/UK (Narrow)**. Tavo profilio nėra programėlėje? Įvesk jo reikšmes ranka.

**Nustatyk regioną, jei tavo apylinkė jį naudoja.** Regionas yra trumpas kodas vietovei, kuriai skirta žinutė, pavyzdžiui, `nl` Nyderlandams. Naujas kompanionas regiono neturi, o kai kur retransliatoriai atmeta žinutę be regiono. Tada skaitai kitus, bet tavo žinutės nepraeina.

1. Susirask savo apylinkę [rekomenduojamuose nustatymuose](/guides/settings/) arba paklausk savo [vietinės grupės](/community/), kurį kodą naudoti.
2. Įvesk jį kaip numatytąjį regioną programėlės eksperimentiniuose nustatymuose.

Tavo apylinkė regionų nenaudoja? Palik lauką tuščią.

## 6. Pasisveikink {#hello}

1. **Prisistatyk.** Paspausk skelbimo mygtuką programėlėje ir pasirink *flood*. *Skelbimas* (advert) yra trumpa žinutė su tavo mazgo pavadinimu. Retransliatoriai persiunčia flood skelbimą toliau, kad tave galėtų pridėti ir toliau esantys žmonės.
2. **Rašyk kanale Public.** Šis kanalas jau yra programėlėje ir jam naudoti kontaktų nereikia. Kiekvienas, kas gauna tavo žinutę, gali ją perskaityti.
3. **Duok laiko kontaktų sąrašui.** Kas nors ten atsiranda, kai jo skelbimas pasiekia tave. Retransliatoriai pagal numatytuosius nustatymus siunčia flood skelbimą kas 47 valandas, todėl tuščias sąrašas pirmąją dieną yra normalu.
4. **Pridėk ką nors ranka.** Skelbimo laukti nebūtina: nuskaityk programėle jo mazgo QR kodą. [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) rodo jį kiekvieno išgirsto mazgo puslapyje.
5. **Išsiųsk asmeninę žinutę.** Atidaryk kontaktą ir rašyk. Kitas žmogus taip pat turi turėti tave tarp kontaktų.
6. **Pridėk kanalą.** Programėlėje viršuje dešinėje bakstelėk 3 taškus, pasirink *Add Channel*, tada *Join a Hashtag Channel* ir įvesk pavadinimą. Bandymams naudok `#test`. Tavo [vietinė grupė](/community/) žino, kurie kanalai netoli tavęs aktyvūs, pavyzdžiui, `#nl`.

Nori susitikti su kitais gyvai? Žiūrėk [susitikimus](/meetings/) netoli savęs.

## Kai kas nors neveikia {#troubleshooting}

- **Programėlė neranda tavo mazgo arba nepavyksta susieti.** Plokštėje gali būti USB versija. Žiūrėk [Bluetooth ir susiejimas](/support/bluetooth/).
- **Kontaktų sąrašas tuščias ir po 2 dienų.** Žiūrėk [nėra mazgų ar kontaktų](/support/no-nodes/).
- **Skaitai kitus, bet niekas neatsako.** Pirmiausia patikrink savo regioną. Žiūrėk [žinutės nepasiekia gavėjo](/support/messages/#reach).
- **Kas nors kita.** [Pagalba](/support/) turi puslapį kiekvienai problemai, o tavo [vietinė grupė](/community/) pažįsta tinklą aplink tave.
