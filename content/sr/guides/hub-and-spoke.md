---
title: 'Hub and spoke: okosnica za mesh?'
lead: Nekoliko visoko postavljenih repetitora kao okosnica, a oko njih male ćelije companion uređaja. Evo šta bi to rešilo, zašto MeshCore to danas ne može i šta te sada dovodi najbliže tome.
description: 'Hub and spoke za MeshCore: okosnica na sopstvenoj frekvenciji ili na 2.4 GHz, sa lokalnim ćelijama. Šta bi rešila, šta je sprečava u firmveru 1.19.0 i šta radi danas.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-20'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'c12f568f', '6410a432', '']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', '']
---

Ta ideja iskrsne svaki put kad se lokalni mesh popuni. MeshCore to danas ne može. Regioni, manje repetitora i više companion uređaja daju ti većinu
onoga što ona obećava, sa firmverom koji već koristiš. Ova stranica se odnosi na
MeshCore firmver 1.19.0.

## Ideja {#idea}

Hub and spoke deli mesh na dva sloja, kao Wi-Fi pristupne tačke u
kancelariji:

- **Okosnica.** Nekoliko repetitora na visokim lokacijama prenosi saobraćaj između
  oblasti, na sopstvenoj frekvenciji ili na 2.4 GHz.
- **Ćelije.** Oko svake lokacije okosnice nalazi se ćelija od oko 10 km sa 1 do
  3 repetitora. Susedne ćelije koriste različite frekvencije, pa ne oduzimaju
  jedna drugoj vreme emitovanja.

Repetitor prosleđuje poruke za sve. Companion je čvor sa kojeg šalješ
poruke, uparen sa tvojim telefonom. U ćeliji companion uređaji komuniciraju
preko svojih repetitora, a samo saobraćaj za udaljenija mesta ide preko
okosnice.

## Zašto je privlačan {#why}

Svi čvorovi koji čuju jedni druge dele jedan kanal. Samo jedan od njih
može da šalje u jednom trenutku. Svaki repetitor šalje najviše 360 sekundi
po satu: to je [duty cycle](/repeater-guide/#duty-cycle) od 10%. Na SF7
presetu kao što je Netherlands, kratka poruka na kanalu traje oko 0,23
sekunde, pa jedan repetitor prosleđuje oko 1.500 takvih poruka po satu.

Svaki flood košta jedno emitovanje po repetitoru koji ga čuje. Sa 5
repetitora koji su međusobno u dometu, jedna poruka ide u etar 6 puta. Zamisli
grad u kojem 10.000 ljudi pošalje po jednu poruku. Pri 1.500 na sat, to je
više od 6 sati slanja za svaki repetitor.

Hub and spoke smanjuje oba broja. Svaka ćelija dobija sopstveni kanal, a
poruka ostaje u svojoj ćeliji, osim ako ne treba da stigne dalje.

## Zašto MeshCore to danas ne može {#why-not}

**Čvor ima jedan radio na jednoj frekvenciji.** Repetitor sluša i šalje na
frekvenciji koju podesiš. Da bi preneo saobraćaj između ćelije i okosnice
na drugoj frekvenciji, trebaju ti 2 ploče povezane mostom. MeshCore to ima:
preko serijskog kabla ili preko ESP-NOW-a, Espressifove Wi-Fi veze između ESP32
ploča (`get bridge.type`).

**Most prenosi sve dalje.** Most šalje na drugu stranu ono što šalje njegov
repetitor. Druga strana to ponovo šalje kao flood. Bez
[regiona](/guides/settings/#traffic), svaki flood iz svake ćelije stiže do
svake druge ćelije, a okosnica ništa ne štedi. Ovde posao rade regioni, a
ne posebna frekvencija.

**Companion uređaji ne menjaju ćelije.** Companion koristi samo onu frekvenciju koju
podesiš u aplikaciji. MeshCore ne može da smesti companion u ćeliju. Ne može ni
da ga prebaci u sledeću ćeliju kad putuješ. Za oboje bi bili potrebni novi firmver
na svakom companion uređaju i aplikacija koja u tome učestvuje.

**Opseg ima mesta za 4 kanala.** Evropski preseti za MeshCore su u opsegu
od 869.40 do 869.65 MHz, širine 250 kHz. U to staju 4 kanala od 62.5 kHz.
Svaki čvor na svakom kanalu poštuje duty cycle od 10%. Dva radija u jednom kućištu,
na susednim kanalima, i međusobno se zaglušuju: dok jedan šalje, drugi
slabo čuje.

**2.4 GHz ima manji domet.** U opsegu od 2.4 GHz čvor sme da zrači najviše
100 mW e.i.r.p., računajući i pojačanje antene. Na 869 MHz repetitor sme da zrači
500 mW e.r.p., i to na frekvenciji koja dopire dalje. Na razdaljini od 10 km veza na 2.4 GHz
zahteva čistu optičku vidljivost i paraboličnu antenu na oba kraja: to je fiksna veza
između 2 stuba, a ne mreža koja se sama menja.

**Niko ne upravlja mesh mrežom.** Svako može da postavi repetitor, na bilo koji krov, sa
bilo kojim podešavanjima. Okosnica radi samo ako se vlasnici visokih lokacija dogovore o
frekvencijama, regionima i tome ko se povezuje sa kim. Za to je potrebna lokalna grupa, a ne
funkcija u firmveru.

## Šta danas radi {#today}

Ovim koracima dobijaš većinu onoga što hub and spoke obećava, uz firmver
1.19.0:

- **Manje repetitora, više companion uređaja.** Gde te mesh već dostiže,
  companion na tavanskom prozoru ne dodaje saobraćaj. Repetitor na tom mestu
  svakom floodu dodaje još jedno slanje. Pogledaj [da li ti treba?](/repeater-guide/#need)
- **Regioni kao ćelije.** Stavi svaki repetitor samo u regione koje opslužuje.
  Poruka za `nl-ov-zwo` tada ostaje kod repetitora u toj grupi.
  To je ćelija, samo bez sopstvene frekvencije.
- **Ograničenja hopova.** `set flood.max.unscoped 1` i `set flood.max.advert 3`
  zadržavaju saobraćaj bez regiona blizu kuće.
  [Preporučena podešavanja](/guides/settings/#traffic) ih navode po oblasti.
- **Visoke lokacije, uz dogovor.** Nekoliko repetitora koji povezuju oblasti
  isplaniraj sa svojom [lokalnom grupom](/community/): gde stoje, koje regione
  drže i kolikom snagom šalju.
- **Drži floodove napolju.** [Učini mesh otpornim](/guides/resilient/) pokazuje
  kako da prepoznaš flood i koje podešavanje ga zaustavlja.

## Izvori {#sources}

- MeshCore 1.19.0 command reference:
  [bridge, regions and hop limits](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- 869.40 to 869.65 MHz: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
  Annex 1, band h1.7. See the [legal limits](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  clause 4.3.2.2: at most 20 dBm (100 mW) e.i.r.p. Checked on 15 December 2026.
