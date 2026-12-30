---
title: Alustamine
lead: Uuest raadiost esimese sõnumini võrgus. Vaja on väikest LoRa raadiot, arvutit, millega sellele MeshCore paigaldada, ja telefoni või sülearvutit rakenduse jaoks.
description: Paigalda MeshCore oma raadiole brauserist, seo rakendus, määra oma kandis kasutatav raadio eelseadistus ja piirkond ning saada esimene sõnum.
eyebrow: 6 sammu · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Need sammud on kirjutatud MeshCore'i püsivara 1.19.0 jaoks. Sinu rakenduse versioonis võivad menüüd kanda veidi teistsuguseid nimesid.

Need sõnad korduvad igas sammus:

- **Plaat** on väike LoRa seade, mille ostad. LoRa on raadiotehnika, mis saadab lühikesi sõnumeid kaugele ja kulutab vähe energiat.
- **Püsivara** on tarkvara, mis plaadil töötab. Selle sinna paigaldamist nimetatakse **flashimiseks**.
- **Sõlm** on plaat, millel on MeshCore. Sõlme, millega oma sõnumeid saadad, nimetatakse **companion**.
- **Repiiter** on sõlm, mis edastab teiste sõnumeid.

## 1. Vali plaat {#device}

[Seadmete lehel](/devices/) on iga plaadi juures kirjas, milleks see sobib. Vali selline, mille juures on kirjas companion. Seod selle telefoni või sülearvutiga Bluetoothi või USB kaudu. On ka oma ekraani ja klaviatuuriga plaate ning nende jaoks ei ole telefoni vaja.

Võta versioon, mis on mõeldud sagedusele 868 MHz. Karbis oleva antenniga saad kohe alustada.

Kas sinu plaadil on praegu Meshtastic? Siis asenda see MeshCore'iga. Pärast seda ei saa sa enam Meshtasticu sõlmedega suhelda.

{{< callout type="warning" >}}
Ühenda alati kõigepealt antenn ja lülita plaat sisse alles siis. Kui LoRa-raadio saadab ilma antennita, võib kiip katki minna.
{{< /callout >}}

## 2. Paigalda sellele MeshCore {#flash}

1. Ühenda plaat arvutiga USB kaabli abil. Kui arvuti plaati ei näe, proovi teist kaablit. Mõni kaabel oskab ainult laadida.
2. Ava [flasher](/firmware/flasher/) brauseris Chrome, Edge või Opera.
3. Vali oma plaat ja seejärel roll **Kaasseade, Bluetooth**. Kui kasutad seda ainult kaabliga, vali **Kaasseade, USB**.
4. Uue plaadi puhul vali **Uus paigaldus** ja vajuta **Ühenda ja kirjuta**. Mõne plaadi puhul kopeerid faili plaadile ise. Siis näitab flasher, kuidas seda teha.

Kui tahad hiljem uuemat versiooni, vali **Uuendus**. Siis jäävad alles sinu kontaktid ja ka võti, mille järgi teised sinu sõlme ära tunnevad. Uue paigaldusega kaotad mõlemad.

Kui see ei õnnestu, vaata [veebiflasher ei tööta](/support/flasher/).

## 3. Paigalda rakendus {#app}

Ametlik MeshCore'i rakendus on olemas Androidile, iOS-ile, Windowsile, macOS-ile ja Linuxile. Lehel [MeshCore'i rakendused](/apps/) on kõik versioonid ja nende hinnad. Arvutisse ei pea sa midagi paigaldama: ava [app.meshcore.nz](https://app.meshcore.nz) brauseris Chrome või Edge ja ühenda oma sõlm USB kaabliga.

Meile meeldib ka [KiekR](https://kiekr.app/). Selle rakendusega saadad sõnumeid ja näed kaardil, kus sul on levi. KiekR on veel beetaversioonis ja ainult telefonile. Järgmised sammud on ametliku rakenduse kohta.

## 4. Seo sõlm rakendusega {#pair}

Lülita oma sõlm sisse, ava rakendus ja ühendu Bluetoothi kaudu. Kui rakendus küsib PIN-koodi, leiad selle sõlme ekraanilt. Kui sõlmel ekraani ei ole, on kood `123456`.

Seejärel anna oma sõlmele nimi. Seda nime näevad kõik võrgus, nii et parem ära kasuta oma täisnime ega aadressi.

## 5. Määra oma eelseadistus ja piirkond {#preset}

Sinu raadiol peavad olema samad väärtused kui sinu ümber olevatel sõlmedel, muidu ei kuule sa midagi. Selleks ongi **eelseadistused**: 1 valik paneb kõik väärtused õigeks. Vali rakenduse raadioseadetes eelseadistus, mida sinu lähedal kasutatakse.

{{< presets >}}

Kui sinu riiki ei ole loendis, vali **EU/UK (Narrow)**. Kui sinu eelseadistus rakendusest puudub, saad väärtused ka käsitsi sisestada.

Mõnes kandis on sul vaja ka **piirkonda**. See on lühike kood ala kohta, kuhu sinu sõnum peab jõudma, näiteks `nl` Hollandi jaoks. Uuel companion-sõlmel seda veel ei ole. Siis saad lugeda, mida teised kirjutavad, aga piirkonda jälgivad repiiterid sinu sõnumeid edasi ei saada.

1. Otsi oma kant üles [soovitatud seadetest](/guides/settings/) või küsi oma [kohalikult grupilt](/community/), millist koodi sul vaja on.
2. Sisesta see kood rakenduses vaikepiirkonnaks. Väli on eksperimentaalsetes seadetes.

Kui sinu lähedal piirkondi ei kasutata, jäta väli tühjaks.

## 6. Ütle tere {#hello}

1. **Anna teada, et oled kohal.** Vajuta rakenduses kuulutuse nuppu ja vali *flood*. *Kuulutus* (advert) on lühike sõnum sinu sõlme nimega. Repiiterid saadavad selle edasi, et ka kaugemal olevad inimesed saaksid sind lisada.
2. **Kirjuta midagi kanalisse Public.** See kanal on sinu rakenduses juba olemas. Kontakte ei ole selleks vaja ja igaüks, kes sinu sõnumi kätte saab, saab seda lugeda.
3. **Anna kontaktide loendile veidi aega.** Näed kedagi alles siis, kui oled saanud tema sõlmelt kuulutuse. Repiiterid saadavad selle vaikimisi iga 47 tunni järel, nii et esimesel päeval võib loend veel tühi olla.
4. **Lisa keegi ise.** See õnnestub ka ilma kuulutuseta: skanni rakendusega sõlme QR-kood. Saidil [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) on see iga seal kuuldud sõlme lehel.
5. **Saada privaatsõnum.** Ava kontakt ja kirjuta oma sõnum. Ka teisel inimesel peab sind kontaktina olema.
6. **Lisa kanal.** Puuduta üleval paremal 3 punkti, vali *Add Channel* ja siis *Join a Hashtag Channel* ning sisesta nimi. Katseks kasuta kanalit `#test`. Sinu [kohalik grupp](/community/) teab, millised kanalid sinu lähedal on, näiteks `#nl`.

Tahad teistega ka päriselt kohtuda? Vaata, kas sinu lähedal on mõni [kohtumine](/meetings/).

## Kui miski ei tööta {#troubleshooting}

- **Rakendus ei leia sinu sõlme või sidumine ebaõnnestub.** Võib-olla panid plaadile USB-versiooni. Loe edasi lehelt [Bluetooth ja sidumine](/support/bluetooth/).
- **Kontaktide loend on tühi ka 2 päeva pärast.** Loe edasi lehelt [sõlmi ega kontakte ei ole](/support/no-nodes/).
- **Loed teisi, aga keegi ei vasta.** Kontrolli kõigepealt, kas sinu piirkond on õige. Loe edasi lehelt [sõnumid ei jõua kohale](/support/messages/#reach).
- **Midagi muud.** Jaotises [Abi](/support/) on iga probleemi kohta oma leht ja sinu [kohalik grupp](/community/) tunneb sinu ümbruse võrku.
