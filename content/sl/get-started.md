---
title: Prvi koraki
lead: Od nove plošče do prvega sporočila v omrežju mesh. Potrebuješ ploščo LoRa, računalnik z brskalnikom Chrome ali Edge ter telefon ali prenosnik za aplikacijo.
description: Iz brskalnika naloži MeshCore, poveži aplikacijo, izberi radijsko prednastavitev svojega območja, pošlji prvo sporočilo in se pridruži lokalnemu kanalu.
eyebrow: 6 korakov · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '13b8196a'
  seeded: '2026-12-12'
  fields: {title: '61e8d44a', lead: '45b0e5c3', description: 'cf031b18', eyebrow: '5e491269'}
  sections: ['184d22f8', 'c5d171d2', 'df7a1665', '9031b58d', 'cb5fb72e', 'a1cf8b26', 'b5081d3f', '1890977a']
  blocks: ['184d22f8', '2a70a7ed', '6f8e6f5f', '16c11d47', '4b1b3466', '081db416', 'd5e7fd0b', '6d28c323', 'eb2ea361', 'de50125c', '83302cd7', 'abd42710', 'c08a865a', '7d1eb0b9', '263e0c96', '0903299f', 'eba20370', '5cdc20cf', '7f542f82', '802ca5a8', '1a854187', '2d51322a', 'f25b16fa', '7c893ae2', '7f5927b4', '237d5276', '39a142cf', 'a786620c', '216897fa', 'c28003fc', 'a9755900', 'f081b357']
---

Ti koraki veljajo za vdelano programsko opremo MeshCore 1.19.0 in uradna orodja, kakršna so bila oktobra 2026. Imena menijev v aplikaciji se lahko med različicami nekoliko razlikujejo.

## 1. Izberi napravo {#device}

Ustreza vsaka plošča, pri kateri je na [strani z napravami](/devices/) naveden
companion. Za svoje prvo vozlišče izberi *companion*: radio, s katerega pošiljaš
sporočila. Prek Bluetootha ali USB ga poveži s telefonom ali prenosnikom. Lahko pa
izbereš model z lastnim zaslonom in tipkovnico, ki deluje samostojno.

Kupi različico za 868 MHz. Priložena antena zadostuje, v
[vodniku po antenah](/guides/antenna/) pa piše, kako anteno preveriš.

Ali na tvoji plošči zdaj teče Meshtastic? Ko naložiš MeshCore, ta nadomesti Meshtastic,
in sistema med seboj ne moreta komunicirati.

{{< callout type="warning" >}}
Anteno priklopi, preden vklopiš radio. Radio LoRa, ki oddaja brez antene,
si lahko poškoduje čip.
{{< /callout >}}

## 2. Naloži vdelano programsko opremo {#flash}

1. Napravo poveži z računalnikom s podatkovnim kablom USB.
2. V brskalniku Chrome ali Edge odpri spletno orodje za nalaganje na
   [flasher.meshcore.io](https://flasher.meshcore.io). Orodje potrebuje Web Serial, tega pa drugi brskalniki nimajo.
3. Izberi svojo napravo, nato vdelano programsko opremo **Companion** za **Bluetooth**
   (ali za USB, če jo boš uporabljal samo prek kabla z računalnikom).
4. Zaženi nalaganje. Nekatere plošče morajo najprej preklopiti v način za posodobitev.
   Orodje ti pove, kako to narediš.

Možnost *erase* uporabi samo za čisti začetek: brisanje odstrani identiteto naprave
in tvoje stike. Pri poznejših posodobitvah naloži brez brisanja. Če želiš identiteto
ohraniti tudi po brisanju, prej v aplikaciji izvozi zasebni ključ svojega companiona
in ga pozneje uvozi.

## 3. Namesti aplikacijo {#app}

Uradna aplikacija MeshCore je na voljo za Android, iOS, Windows in macOS.
Povezave do vseh različic najdeš na [meshcore.io](https://meshcore.io). Na voljo je tudi
spletna aplikacija na [app.meshcore.nz](https://app.meshcore.nz), ki deluje v brskalniku Chrome ali
Edge na računalniku. Na strani [Aplikacije MeshCore](/apps/) so naštete vse različice in njihove
cene.

## 4. Poveži svoje vozlišče {#pair}

Vklopi vozlišče, odpri aplikacijo in se z njim poveži prek Bluetootha. Ko aplikacija
zahteva PIN:

- vozlišče **z** zaslonom prikaže PIN, ti pa ga vtipkaj;
- vozlišče **brez** zaslona uporablja `123456`.

Če povezovanje ne uspe, odstrani napravo iz nastavitev Bluetootha na telefonu in
poskusi znova. Nato vozlišču daj ime. To ime vidijo drugi, zato ne uporabi
polnega imena ali naslova, razen če to želiš.

## 5. Izberi radijsko prednastavitev svojega območja {#preset}

Vsi radii na območju uporabljajo isto frekvenco in iste nastavitve, sicer se med seboj
ne slišijo. V radijskih nastavitvah aplikacije izberi prednastavitev svojega območja.
Zunaj spodnjih območij Evropa uporablja **EU/UK (Narrow)**. Nizozemska, Češka,
Madžarska, Slovaška, Portugalska in Švica uporabljajo svoje, Limburg na Nizozemskem
pa ima posebno različico:

{{< presets >}}

Tvoja naprava ne ponuja prednastavitve za tvoje območje? V radijskih nastavitvah
aplikacije ročno vnesi 4 vrednosti iz tabele: frekvenco, pasovno širino, faktor
razširjanja in kodno razmerje. Vozlišče z drugačnimi vrednostmi omrežja mesh ne sliši.

Ne veš zagotovo? Tvoja [lokalna skupina](/community/) ve, katero prednastavitev
uporablja tvoje območje. Aplikacija ta seznam prenese od projekta MeshCore, zato nova
prednastavitev ne zahteva posodobitve aplikacije.

## 6. Pozdravi {#hello}

1. **Najavi se.** V aplikaciji pošlji *najavo*. Najava s »poplavljanjem« potuje
   prek repetitorjev (vozlišč, ki sporočila posredujejo naprej), zato te lahko
   doda vsak v mreži.
   Companioni se nikoli ne najavijo samodejno.
2. **Poišči druge.** Ljudje se pojavijo med tvojimi stiki, ko te doseže njihova
   najava. Repetitorji privzeto pošljejo najavo s poplavljanjem vsakih 47 ur, zato
   lahko traja 2 dni, da se tvoj seznam napolni.
3. **Pošlji sporočilo.** Odpri stik in piši. Prvo sporočilo se po mreži širi s
   poplavljanjem. Prejemnik ti sporoči pot, po kateri je prišlo, poznejša
   sporočila pa sledijo tej poti.
4. **Pridruži se kanalom.** Kanal **Public** je že nastavljen. Vse, kar napišeš
   tam, doseže vsakogar v mreži. *Kanal s ključnikom* svoje regije (ime se začne z `#`)
   dodaš tako, da vtipkaš njegovo ime. Tvoja
   [lokalna skupina](/community/) ti pove, kateri kanali so dejavni.
   Bi jih rad spoznal v živo? Oglej si [srečanja](/meetings/) v svoji bližini.

## Ko kaj ne deluje {#troubleshooting}

**Aplikacija prek Bluetootha ne najde moje naprave.**
Verjetno si naložil companion za USB. Nalaganje ponovi in izberi različico za
Bluetooth. Na plošči Heltec V3 ima majhna vgrajena antena za Bluetooth kratek doseg,
zato drži telefon blizu.

**Povezovanje vedno znova spodleti.**
Odstrani napravo iz nastavitev Bluetootha na telefonu, znova zaženi Bluetooth in se
ponovno poveži s PIN-om z zaslona ali s `123456`.

**Med mojimi stiki se ne pojavi nihče.**
Preveri, ali prednastavitev ustreza tvojemu območju. Pošlji najavo s poplavljanjem. Če v dosegu ni
repetitorja, slišiš samo radijske postaje v bližini. Na
[strani z zemljevidom](/map/) vidiš, kje so repetitorji.

**Pri stiku piše „last seen“ pred več dnevi, čeprav je aktiven.**
Eno od obeh vozlišč ima napačen čas. Companion dobi čas s tvojega telefona. Pri
repetitorjih in strežnikih sob (vozliščih, ki hranijo sporočila za skupino) mora čas
nastaviti lastnik.

**Neposredno sporočilo nikoli ne prispe.**
Oba morata imeti drug drugega med stiki. Vozlišče zavrže sporočilo nekoga, ki ga ne
pozna, pošiljatelju pa tega ne sporoči. Pošlji advert flood in prosi drugo osebo, naj
ga pošlje tudi sama. V aplikaciji preveri, ali samodejno dodaja nove stike. Dodaja samo
vozlišča znotraj svoje omejitve skokov.

**Stari stiki delujejo, novi se nikoli ne povežejo.**
Prvo sporočilo preplavi omrežje, repetitor pa ga posreduje samo, če ima nastavljeno
regijo tega sporočila. Naslednja sporočila gredo po naučeni poti, ki je preverjanje
regije ne ustavi. Svojo [lokalno skupino](/community/) vprašaj, katere regije imajo
repetitorji v tvoji bližini, in preveri [nastavitve za svoje območje](/guides/settings/#traffic).

**Aplikacija se ne poveže več s tvojim companionom.**
Nekatere plošče imajo uporabniško tipko, na primer nekatere plošče RAK in Heltec T114.
Drži jo v prvih 8 sekundah po zagonu plošče. Companion prek USB odpre
reševalno konzolo. V konzoli na
[flasher.meshcore.io](https://flasher.meshcore.io) ukaz `set pin <pin>` nastavi
nov PIN za Bluetooth, ukaz `erase` pa izbriše napravo.

**Orodje za nalaganje v Linuxu ne more odpreti serijskih vrat.**
Tvoj uporabnik potrebuje dostop do vrat, na primer
`sudo setfacl -m u:$USER:rw /dev/ttyUSB0`, ali članstvo v skupini `dialout`.

**Nekaj drugega.** V
[MeshCore FAQ](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md)
je opisanih še veliko drugih težav.
