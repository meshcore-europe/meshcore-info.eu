---
title: Vodič za repetitore
lead: Repetitor postavljen visoko prosljeđuje poruke svima oko sebe, diljem cijelog grada ili doline. Odaberi lokaciju, napajaj ga sunčevom energijom, postavi ga i poštuj propise.
description: 'Isplaniraj, napajaj, podesi i zakonito koristi MeshCore repetitor u Europi: izbor lokacije, dimenzioniranje solarnog sustava, CLI postavke, ograničenja snage i radnog ciklusa na 868 MHz.'
eyebrow: 868 MHz · do 500 mW · bez licence
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'dc269d66'
  seeded: '2026-12-25'
  fields: {title: '4608abcd', lead: 'bc670c65', description: '9e483ce5', eyebrow: '9fd33416'}
  sections: ['a991144a', '53c838fd', 'ede40fa5', '29faa3e7', '53a826f0', 'b9991666', '6011f584', 'b6f31ccc', 'ec903c7d', '4476f476', '92beca03', '17634750', 'cadf6024', 'e9cc6834', '2e6e59ca', 'cc266810']
  blocks: ['154bfe2c', 'ed2b1adf', '432543ee', '4e140e98', '6256f960', 'd0f7543a', '9ef3580f', '945e5c87', 'f10f753e', 'd0ef4c21', '3476aef7', '1bab7bec', 'a0457619', '2b9fab3b', 'b13d1947', 'c2bad16f', '636edc86', 'c2d6bcd1', '1cea1a15', '7f12b175', '98874949', '96d1ebad', 'dbd9fa1f', '0d2b5202', 'ca7fb880', '9958aad3', '73642ab6', 'cca1bbdf', '64ef011d', '797cf601', '8265af24', 'b2b5e54d', 'e57141b3', 'fbe995bb', 'a116fdfc', 'dd084dc7', 'a3836de0', '410efb21', 'f5c0c0ac', 'e7f16724', 'd3af2600', 'efd2aa3c', '1665c889', '2b1d995b', '992bed82', 'e34f0968', '6555ea61', '62eb1543', '002619f6', '061fdd52', '40cff582', 'bdc66db0', 'b59f248c', '7184bd63', 'de5a24f9', '351f01e0', '48c7422f', '9d3c0836', '50af0550', 'dd7c556b', '240126df', 'bba068a3', '81a475b8', 'a53e42b5', '36ff1db4', 'e4ca8602', 'e4594afd', '3b24b8e9', '58330858', '68f2966e', 'd7418228', '23536e60', 'cbc5c2d1', '2ea02ba9', '92540256', '6e21f681', 'a8c12311', '3382ae7f', 'cdeafb0f', '7cf2bc81']
---

Mesh počiva na repetitorima. Companioni, radiouređaji s kojih šalješ poruke, ne prosljeđuju poruke dalje. Bez repetitora zato dosežeš samo ljude u izravnom dometu. Repetitor na pravom mjestu proširuje mesh za sve oko sebe. Ovaj vodič prati MeshCore firmware 1.19.0.

Prije početka razgovaraj sa svojom [lokalnom grupom](/community/). Članovi znaju gdje nedostaje pokrivenost, [koji se preset koristi u tvom području](/guides/settings/) i kako imenovati repetitore. Na [kartama pokrivenosti](/map/) provjeri ima li repetitora blizu tebe i pozdravi ostale na javnim ili lokalnim [kanalima](/guides/channels/).

## Treba li ti repetitor? {#need}

Repetitor prosljeđuje svaku flood poruku koju čuje, a svi repetitori u dometu dijele isto vrijeme emitiranja. Gdje te mesh već doseže, još jedan repetitor donosi promet, a ne pokrivenost. Companion postavljen visoko, uz tavanski prozor ili na balkonu, može biti sve što ti treba.

Više repetitora na jednom mjestu ne dijeli posao. Svaki koji čuje poruku ponovno je šalje, nakon kratkog nasumičnog čekanja. Uz 5 repetitora koji se međusobno čuju, jedna se poruka odašilje 6 puta. Svaki repetitor na nju troši vlastiti [duty cycle](#duty-cycle). Šesti repetitor tamo ne propušta nijednu poruku više. Samo dodaje sedmo odašiljanje. Repetitori dodaju kapacitet samo ondje gdje prenose različite poruke: gdje se međusobno ne čuju ili u različitim [regijama](/guides/settings/#traffic). Zašto zasebna okosnica s ćelijama oko nje to još ne rješava, pročitaj na stranici [hub and spoke](/guides/hub-and-spoke/).

Postavi repetitor tamo gdje nedostaje pokrivenost:

- na [kartama pokrivenosti](/map/) nema repetitora blizu tebe ili su tu samo oni koje tvoj companion ne čuje;
- tvoja lokalna grupa kaže da tom području treba repetitor.

Karta pokazuje gdje su repetitori, ali ne i doseže li ih tvoj companion.
Provjeri to prije nego što odlučiš:

- **Otkrij obližnje čvorove.** Ovaj alat u MeshCore aplikaciji traži od
  repetitora u izravnom dometu da odgovore i pokazuje koliko te svaki od njih
  dobro čuje. Tvoj companion treba firmware 1.10.0 ili noviji.
- **Prošetaj okolo.** Ponesi svoj companion po području, pingaj repetitore i
  šalji testne poruke. Gdje poruke prestanu prolaziti, nedostaje pokrivenost.
- **Prati testnu poruku.** Pošalji poruku u kanal i potraži je u
  [analizatoru](/map/). Analizator pokazuje koji su je repetitori proslijedili.

U gustom području tvoj repetitor čuje mnogo drugih. Tada može biti dovoljna i manja
[snaga odašiljanja](#erp), a tvoj repetitor tako ne stvara dodatni promet
u udaljenim područjima.

## Odaberi lokaciju {#site}

Visina vrijedi više od snage. LoRa na 868 MHz najbolje se širi uz čistu liniju vidljivosti. Brda, zgrade i gusto drveće oduzmu daleko više dometa nego što nekoliko dodatnih milivata može vratiti.

- **Postavi ga visoko.** Krov, stup, visoka zgrada ili brdo pokrivaju puno više
  od prozorske daske. Pomaže već i nekoliko metara iznad okolnih krovova.
  Primjere vidiš na [lokacijama koje koristi DTIS](https://www.dtis.io/locaties)
  u Nizozemskoj: 30 repetitora, na visini od 10 do 208 m. U Drentheu jedan
  repetitor stoji na [TV tornju u Hoogersmildeu](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/).
- **Antenu drži na čistom.** Postavi je iznad rubova krova, podalje od
  metala, oluka i drugih antena.
- **Provjeri vidik.** Alati poput [HeyWhatsThat](https://www.heywhatsthat.com/)
  pokazuju što se vidi s neke lokacije. MeshCore aplikacija
  [računa dokle repetitor na tom mjestu doseže](#check-site).
- **Ostavi slobodan prostor.** Radijskom putu treba slobodan prostor oko izravne
  linije, ne samo sama linija. Na 868 MHz taj prostor iznosi oko 20 m oko
  sredine puta od 5 km. Kod puta od 20 km iznosi oko 40 m.
- **Zatraži dopuštenje.** Pribavi suglasnost vlasnika za krov ili stup i dogovori
  kako ćeš pristupiti repetitoru radi održavanja. Pošalji mu
  [Repetitor na tvojoj zgradi](/guides/host-a-repeater/). Taj vodič odgovara na
  njegova pitanja i sadrži kratak ugovor za potpisivanje.

### Provjeri lokaciju u aplikaciji {#check-site}

Od verzije 1.33 aplikacija MeshCore ima ove alate u izborniku, pod **Tools**. Rade i bez spojenog radija.

- **Line of Sight** crta teren između 2 točke i prostor koji signalu treba iznad njega. Dugo pritisni 2 točke na karti ili dodirni repetitore.
- **Antenna Coverage** na karti pokazuje dokle doseže antena na 1 točki. Dugo pritisni točku ili dodirni repetitor. Dodaj još točaka da usporediš lokacije.

Na računalu u izborniku alata odaberi **Add Point** i upiši koordinate.

Oba alata polaze od antene na tvojoj lokaciji na 5 m, pa u postavkama alata
upiši visinu koju planiraš. Antenna Coverage polazi od prijamne antene
na 1 m. Bez spojenog radija Line of Sight polazi od 915 MHz: u njegovim postavkama
upiši frekvenciju svog [preseta](/guides/settings/).

Alati računaju na temelju podataka o visini i ne testiraju tvoj radio. Drveće i
nove zgrade provjeri sam, a zatim odnesi companion na to mjesto i pogledaj koje
repetitore čuje.

[Mjerenje u Bonnu](https://github.com/mclab-hbrs/lora-bonn) pokazuje zašto.
Senzori na kamionima za smeće 230 dana su slali LoRa poruke prema 9 prijamnika
na krovovima. Na istoj udaljenosti signal se od ulice do ulice često razlikovao
deset puta. Izračun s detaljnim podacima o visini nije ga predvidio ništa
bolje od jednostavne formule. Većina poruka stigla je s udaljenosti od oko 3 km,
najdalja s 13 km, i to s postavkama za LoRaWAN, a ne s onima MeshCorea.

![Line of Sight u aplikaciji MeshCore: teren između 2 točke i prostor koji signalu treba iznad njega](/media/guides/line-of-sight.webp)

![Antenna Coverage u aplikaciji MeshCore: područje koje antena na brdu može doseći, prikazano na karti](/media/guides/antenna-coverage.webp)

## Hardver {#hardware}

- **Pločica.** Odaberi štedljivu nRF52 pločicu, na primjer
  [Heltec T114](/devices/), RAK WisBlock ili SenseCAP Solar Node. ESP32
  pločice troše više struje (stranica uređaja označava ih s High). Zato ih je
  teško pokretati na solarno napajanje.
- **Antena.** Koristi antenu izrađenu za 868 MHz i postavi je okomito.
  [Vodič za antene](/guides/antenna/) objašnjava vrste, konektore, kabel i
  montažu. Dobitak antene ulazi u zakonsko ograničenje snage, vidi
  [Zakonska ograničenja](#legal).
- **Kabel.** Neka koaksijalni kabel bude kratak ili koristi kabel s malim gubicima.
  Na 868 MHz na nekoliko metara tankog kabela možeš izgubiti pola snage.
- **Kućište.** Koristi vodootpornu kutiju (IP65 ili bolju) s kabelskom uvodnicom,
  otvorom za ventilaciju ili odvod protiv kondenzacije, svijetle boje ili
  sa zaštitom od sunca. Baterijama šteti vrućina, a ispod ništice se ne mogu
  puniti.
- **Munja.** Antena na krovu meta je za munju. Drži se lokalnih propisa o
  uzemljenju ili je postavi tamo gdje udar ne bi došao do električnih
  instalacija zgrade.

**Pogledaj gotove izrade.** Češka zajednica navodi
[izrade repetitora](https://meshcore.cz/en:hardware:stavby) s dijelovima,
cijenama i ocjenom opasnosti od požara. To su primjeri, a wiki ih nije
provjerio. Baterije se mogu zapaliti: repetitor izradi sam samo ako se
razumiješ u elektroniku.

## Napajanje i dimenzioniranje solarnog sustava {#power}

Solarni repetitor mora preživjeti najmračnije zimske tjedne. Najprije uključi štednju energije:
nakon `powersaving on` repetitor spava između paketa. Štednja radi na nRF52 pločicama
i na ESP32 pločicama čiji firmware nema bridge. Zatim odredi veličinu baterije i panela:

1. **Izmjeri potrošnju.** Pusti podešeni repetitor da jedan dan radi preko USB mjerača snage. Očitaj utrošenu energiju u vat-satima (Wh). Promet u tvom području utječe na taj broj, pa mjeri na lokaciji ako možeš.
2. **Dodaj rezervu.** Planiraj kapacitet baterije za najmanje 5 do 7 dana bez korisnog sunca.
3. **Provjeri koliko sunca imaš zimi.** Besplatni EU-ov [alat PVGIS](https://re.jrc.ec.europa.eu/pvg_tools/en/) za svaku lokaciju pokazuje koliko energije panel proizvede mjesečno. Uzmi mjesec s najmanje sunca.
4. **Dimenzioniraj panel.** Panel mora nadoknaditi dnevnu potrošnju u tom najgorem mjesecu, uz rezervu za gubitke pri punjenju.

Primjer izračuna s pretpostavljenim brojkama: repetitoru koji troši 1 Wh dnevno treba baterija od najmanje 7 Wh za tjedan dana rezerve, što je oko 2 Ah iskoristivog kapaciteta na 3.7 V. Ako PVGIS kaže da panel od 1 W na tvojoj lokaciji u prosincu daje 0.5 Wh dnevno, treba ti panel od najmanje 2 W. S 3 do 5 W imaš rezervu za oblake, snijeg i starenje.

### Nagni panel {#panel}

Zimsko sunce stoji nisko, pa panel koji leži ravno hvata malo. Okreni ga prema
jugu i nagni 60 do 70°. I snijeg s njega prije sklizne.

Ovoliko svaki vat panela daje prosječnog dana u prosincu:

| Mjesto | Ravno | Nagnut 60° |
| --- | --- | --- |
| Rim | 1.34 Wh | 3.13 Wh |
| München | 0.71 Wh | 1.85 Wh |
| Amsterdam | 0.37 Wh | 1.08 Wh |
| Stockholm | 0.08 Wh | 0.54 Wh |
| Trondheim | 0.01 Wh | 0.08 Wh |
| Tromsø | 0 Wh | 0 Wh |

Izračunato alatom PVGIS 5.2 za panel okrenut prema jugu, uz gubitke od 14%. Drveće,
zgrade i snijeg smanjuju te brojke. Zadnja provjera: 3. prosinca 2026.

**Na dalekom sjeveru** sunce ne može održati repetitor preko zime. Kod
Tromsøa u prosincu i siječnju ne daje ništa, pod bilo kojim kutom. Odaberi mjesto
s mrežnim napajanjem ili računaj s tim da će repetitor prestati raditi dok se sunce ne vrati.

### Uskladi panel s pločicom {#panel-voltage}

Previsok napon može oštetiti solarni ulaz pločice. Prije kupnje panela provjeri
ograničenje svoje pločice:

- Osnovna pločica RAK19007 podnosi
  [najviše 5,5 V](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/).
- Heltec za T114 preporučuje
  [panel od oko 5 V](https://heltec.org/project/mesh-node-t114/).
- Za Heltec MeshSolar potreban je panel od
  [18 do 24 V](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf).

Solarnom panelu od 12 V treba odgovarajući punjač između panela i baterije.

## Postavljanje {#config}

**Flashaj ga.** Koristi [flasher](/firmware/flasher/) i odaberi **Repetitor** kao ulogu svoje pločice. Korake flashanja pogledaj u [Prvi koraci](/get-started/#flash).

**Postavi preko USB-a.** Dok je repetitor još spojen na računalo, otvori [serijsku konzolu](/firmware/console/) ove stranice ili [config.meshcore.io](https://config.meshcore.io). Možeš koristiti i bilo koji serijski terminal na 115200 bauda. Najvažnije naredbe:

| Što | Naredba |
|---|---|
| Promijeni administratorsku lozinku | `password <new password>` |
| Lozinka za goste, koji mogu očitati njegov status | `set guest.password <password>` |
| Lozinka koja omogućuje i očitavanje senzora, od verzije 1.19 | `set ro.password <password>` |
| Daj mu ime | `set name <name>` |
| Radijski preset: frekvencija, širina pojasa, SF, CR (ponovno ga pokreni da se primijeni) | `set radio <freq>,<bw>,<sf>,<cr>` |
| Ograničenje radnog ciklusa, u postocima | `set dutycycle 10` |
| Snaga odašiljanja radijskog čipa, u dBm | `set tx <dBm>` |
| Položaj, da se vidi na kartama | `set lat <degrees>` i `set lon <degrees>` |
| Kontaktni podaci za druge operatere | `set owner.info <text>` |
| Broj sati između flood adverta, onih koje čuje cijeli mesh | `set flood.advert.interval <hours>` |
| Odmah ga najavi | `advert` |
| Ponovno ga pokreni | `reboot` |

Zadana administratorska lozinka je `password`, a svatko tko se njome prijavi postaje administrator. Promijeni je prije nego što repetitor počne emitirati.

Lozinka za goste na početku je prazna. Tada se svatko može prijaviti kao gost bez
lozinke i čitati status repetitora i njegove susjede. Svaki zahtjev stvara promet
na meshu. Postavi lozinku za goste i daj je ljudima kojima je potrebna.

Od verzije 1.19 repetitor može imati i lozinku samo za čitanje. Tko se njome
prijavi, čita i senzore repetitora, a ništa ne mijenja. Na početku je prazna
i tada je nitko ne može koristiti. Sve 3 lozinke moraju se međusobno razlikovati.

**Neka adverta bude malo.** Repetitor usmjerava poruke i bez adverta. Njegovi adverti
samo ga upisuju u popise kontakata drugih ljudi. Flood advert širi se kao prva
poruka: svaki repetitor koji ga čuje šalje ga ponovno, zadano do 8 skokova.
Repetitor zadano šalje jedan svakih 47 sati. Isključi ga naredbom
`set flood.advert.interval 0`, osim ako tvoja [lokalna grupa](/community/) traži
da ga zadržiš. Ako ga zadržiš, najdulji interval je 168 sati. Advert bez skokova
doseže samo čvorove u izravnom dometu i košta jedno odašiljanje. Novi repetitor
šalje jedan svake 2 minute dok ne spremiš neku postavku. Ako ih želiš zadržati,
postavi `advert.interval` na vrijednost između 60 i 240 minuta.

**Odaberi ime.** Nazovi ga onako kako tvoja lokalna grupa naziva svoje repetitore.
Ako nemaš grupu, u ime stavi državu, mjesto i kratki naziv, na primjer
`DE-63477-MUF1`. Drugi operateri tada vide gdje je repetitor. Ime
može imati do 31 bajt, a u advert koji nosi i položaj stane ih 23.

**Koristi preset svog područja.** [Preporučene postavke](/guides/settings/) navodi vrijednosti za `set radio` po zemljama. S drugim vrijednostima tvoj repetitor ne čuje mrežu. Za EU/UK (Narrow) naredba je `set radio 869.618,62.5,8,8`.

**Namjesti sat.** Bez modula sata (RTC) repetitor gubi vrijeme pri svakom nestanku struje i ponovno kreće od svibnja 2024. Dok radi, sat mu također odstupa: sve više žuri ili kasni. Zato povremeno namjesti sat: daljinski se prijavi iz aplikacije i upotrijebi `clock sync` ili namjesti vrijeme preko USB-a. S RTC modulom to rijetko trebaš: modul čuva vrijeme i tijekom nestanka struje i puno manje odstupa. Firmware sam pronalazi modul DS3231, RV3028, PCF8563 ili RX8130.

**Pločica s GPS-om** sama namješta oboje. Nakon `gps on` repetitor svakih 30 minuta
uzima vrijeme s GPS-a, a `gps setloc` kopira njegov položaj u `lat` i `lon`.
GPS troši struju cijelo vrijeme dok je uključen. Kod solarnog napajanja pokreni
`gps setloc` jednom na lokaciji i isključi GPS naredbom `gps off`. Sat tada opet
moraš uskladiti naredbom `clock sync`. Od verzije 1.19 `gps period 1h` budi GPS
jednom na sat umjesto da ga drži uključenim.

**Upravljanje na daljinu.** Kad je repetitor na mreži, prijavi se iz aplikacije MeshCore administratorskom lozinkom. Tamo očitavaš njegov status i preko radija koristiš iste naredbe. Neke naredbe rade samo preko USB-a, primjerice `set freq` i `erase` za vraćanje na tvorničke postavke.

**Sačuvaj identitet.** Prije brisanja upiši `get prv.key` preko USB-a i spremi prikazani privatni ključ na sigurno mjesto. Nakon brisanja naredbe `set prv.key <key>` i `reboot` vraćaju repetitoru stari identitet. Čvorovi koji ga poznaju tako ga nalaze pod istim prefiksom.

Cijeli popis naredbi nalazi se u [referenci za MeshCore CLI](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).

## Bežično ažuriranje {#update}

Kad je repetitor postavljen visoko, ažuriraš ga sa zemlje. Iz aplikacije MeshCore prijavi se administratorskom lozinkom, otvori njegov naredbeni redak i upiši `start ota`. Slijede koraci za nRF52 i ESP32 pločice. Ostale pločice odgovaraju s `Error`: njih ažuriraj preko USB-a.

**nRF52 pločice**, poput RAK, Heltec T114, Seeed XIAO i SenseCAP Solar:

1. S [web flashera](https://flasher.meshcore.io) preuzmi **ZIP** novog firmwarea za svoju pločicu.
2. Upiši `start ota`. Repetitor odgovara s `OK` i preko Bluetootha se pojavljuje kao `<board>_OTA`, primjerice `RAK4631_OTA`.
3. Na mobitelu otvori aplikaciju nRF Device Firmware Update, odaberi ZIP i repetitor te pokreni prijenos. To traje nekoliko minuta.

Instaliraj [OTAFIX bootloader](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX)
na nRF52 pločicu prije nego što je postaviš na visinu. S tvorničkim bootloaderom neuspjelo
ažuriranje možeš popraviti samo preko USB-a. S OTAFIX-om se pločica vraća u
način ažuriranja, pa ponovno pokušaš preko Bluetootha. `get bootloader.ver` pokazuje
koji bootloader pločica ima: s OTAFIX-om odgovor sadrži `OTAFIX`.

Nakon ažuriranja `ver` prikazuje verziju firmwarea koja sada radi.

**ESP32 pločice**, poput Heltec V3 i V4:

1. S web flashera preuzmi **non-merged** `.bin` za svoju pločicu:
   datoteku koja u imenu nema "merged".
2. Upiši `start ota`. Repetitor otvara Wi-Fi mrežu `MeshCore-OTA`
   i odgovara adresom svoje stranice za prijenos.
3. U dometu Wi-Fi mreže spoji mobitel ili laptop na tu mrežu, otvori
   adresu i prenesi datoteku.

## Zakonska ograničenja {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
Europski preseti za MeshCore nalaze se u podpojasu **869.40-869.65 MHz**. U EU-u, Ujedinjenoj Kraljevini, Švicarskoj i Norveškoj taj je podpojas otvoren uređajima kratkog dometa bez licence, uz ova ograničenja:

- najviše **500 mW e.r.p.** izračene snage;
- najviše **10% radnog ciklusa**: ne više od 360 sekundi odašiljanja u bilo kojem satu, po uređaju. Uređaj umjesto toga smije koristiti listen-before-talk s adaptivnom frekvencijskom agilnošću, kako je definirano u ETSI EN 300 220-2;
- cijeli signal, širok najviše 250 kHz, mora ostati unutar podpojasa.

Pojas je zajednički: ne smiješ ometati licencirane službe, a drugi smiju ometati tebe.
Radio mora imati oznaku CE (u Velikoj Britaniji CE ili UKCA).
{{< /callout >}}

Izvori: [CEPT ERC preporuka 70-03](https://docdb.cept.org/document/845), Prilog 1, pojas h1.7; [Odluka Komisije 2006/771/EZ](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123) i njezine izmjene; [ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf), pojas O.

### Snaga: e.r.p. i tvoja antena {#erp}

Ograničenje se odnosi na *izračenu* snagu, mjerenu u odnosu na običnu dipolnu antenu (e.r.p.). Dobitak antene se pribraja, a gubitak u kabelu oduzima. Proizvođači navode dobitak antene u dBi, što je 2.15 dB više od istog dobitka u dBd (u odnosu na dipol). Neka ovaj zbroj bude najviše 27 dBm (500 mW):

> snaga odašiljanja (dBm) + dobitak antene (dBi) − gubitak u kabelu (dB) − 2.15 ≤ 27

- Pločica odašilje 22 dBm u antenu od 5 dBi kroz kabel s gubitkom od 1 dB: 22 + 5 − 1 − 2.15 = 23.85 dBm, oko 240 mW e.r.p. To je unutar ograničenja.
- Pločica s pojačalom od 30 dBm (1 W) odašilje u antenu od 3 dBi: 30 + 3 − 2.15 = 30.85 dBm, oko 1.2 W e.r.p. To je iznad ograničenja, pa smanji snagu odašiljanja.

`set tx` postavlja izlaznu snagu LoRa čipa, u dBm. Sam čip SX1262 doseže najviše 22 dBm, a firmware ne provjerava broj koji upišeš. Pločice s dodatnim pojačalom, poput Heltec V4 ili Station G2, odašilju puno više od postavljenog broja. Prije postavljanja provjeri proizvođačevu tablicu i kreni od niske vrijednosti.

### Radni ciklus {#duty-cycle}

Repetitor odašilje za sve oko sebe, pa svoje vrijeme emitiranja troši brže od companiona. Limiter radnog ciklusa u MeshCoreu zadano je postavljen na 50%, što je iznad dopuštenog u ovom pojasu. Postavi ga na 10% na svakom repetitoru:

```text
set dutycycle 10
```

### Točnost frekvencije {#frequency}

Kanal EU/UK (Narrow), 869.618 MHz sa širinom pojasa od 62.5 kHz, seže do 869.649 MHz: manje od 1 kHz ispod gornje granice podpojasa. Signal mora ostati unutar pojasa na svakoj temperaturi. Za to treba temperaturno kompenzirani kristal (TCXO). Ima ga gotovo svaka današnja pločica. Starije pločice bez njega, poput Heltec V2, previše odstupaju za pouzdan rad na 62.5 kHz.

### Napomene po državama {#countries}

- **Države članice EU-a** moraju staviti ovaj podpojas na raspolaganje pod ovim uvjetima (Odluka 2006/771/EZ, članak 3).
- **Ujedinjena Kraljevina:** ista ograničenja, u Ofcomovu dokumentu [IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices).
- **Švicarska i Lihtenštajn:** ista ograničenja, u OFCOM-ovu dokumentu [RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09).
- **Norveška:** ista ograničenja, u [propisu o općim odobrenjima](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77) (fribruksforskriften).

Ove napomene nisu pravni savjet. Pravila se mijenjaju, pa u slučaju dvojbe provjeri kod nacionalnog regulatora.

## Kontrolni popis za postavljanje {#checklist}

Prije nego što repetitor postaviš na visinu, prođi kroz
[kontrolni popis za repetitor](/guides/repeater-checklist/). Navodi sve što
treba provjeriti, uz naredbu koja to prikazuje.
