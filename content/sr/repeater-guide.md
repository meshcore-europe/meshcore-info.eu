---
title: Vodič za ripitere
lead: Ripiter postavljen visoko prenosi poruke za sve oko sebe, širom celog grada ili doline. Izaberi lokaciju, napajaj ga solarnom energijom, podesi ga i poštuj zakon.
description: 'Isplaniraj, napajaj, podesi i zakonito koristi MeshCore ripiter u Evropi: izbor lokacije, dimenzionisanje solarnog napajanja, CLI podešavanja, ograničenja snage i duty cycle-a na 868 MHz.'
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

Mesh počiva na repetitorima. Companion uređaji, radiji sa kojih šalješ poruke, ne prosleđuju poruke dalje. Zato bez repetitora stižeš samo do ljudi u direktnom dometu. Repetitor na pravom mestu proširuje mesh za sve oko sebe. Ovaj vodič se odnosi na MeshCore firmver 1.19.0.

Pre nego što počneš, porazgovaraj sa svojom [lokalnom grupom](/community/). Članovi grupe znaju gde nedostaje pokrivenost, [koji preset se koristi u tvom području](/guides/settings/) i kako se ripiteri imenuju. Na [mapama pokrivenosti](/map/) proveri ima li ripitera u tvojoj blizini, pa se javi na javnim ili lokalnim [kanalima](/guides/channels/).

## Da li ti je potreban? {#need}

Repetitor prosleđuje svaku flood poruku koju čuje, a svi repetitori u dometu dele isto vreme emitovanja. Ako te mesh već pokriva, još jedan repetitor dodaje saobraćaj, a ne pokrivenost. Možda ti je dovoljan companion postavljen visoko, na prozoru u potkrovlju ili na balkonu.

Više repetitora na jednom mestu ne deli posao. Svaki koji čuje poruku šalje je ponovo, posle kratkog nasumičnog čekanja. Sa 5 repetitora u međusobnom dometu, jedna poruka ode u etar 6 puta. Svaki repetitor na nju troši svoj [duty cycle](#duty-cycle). Šesti repetitor tu ne propušta nijednu poruku više; samo dodaje sedmo emitovanje. Repetitori dodaju kapacitet samo tamo gde prenose različite poruke: gde ne čuju jedni druge ili u različitim [regionima](/guides/settings/#traffic). Zašto odvojena okosnica sa ćelijama oko nje to još ne rešava, pročitaj na stranici [hub and spoke](/guides/hub-and-spoke/).

Postavi ripiter tamo gde nedostaje pokrivenost:

- na [mapama pokrivenosti](/map/) nema ripitera u tvojoj blizini ili su tu samo oni koje tvoj kompanjon ne čuje;
- tvoja lokalna grupa kaže da je području potreban ripiter.

Mapa pokazuje gde su repetitori, a ne da li tvoj companion stiže do njih.
Proveri to pre nego što odlučiš:

- **Otkrij obližnje čvorove.** Ovaj alat u MeshCore aplikaciji traži od repetitora u direktnom dometu da odgovore. Za svaki pokazuje koliko te dobro čuje. Tvom companionu treba firmver 1.10.0 ili noviji.
- **Prošetaj okolo.** Obiđi područje sa svojim companionom, pinguj repetitore i šalji test poruke. Tamo gde poruke prestanu da prolaze, nema pokrivenosti.
- **Prati test poruku.** Pošalji poruku na kanalu i potraži je na [analizatoru](/map/). On pokazuje koji su je repetitori prosledili.

U gusto pokrivenom području tvoj repetitor čuje mnogo drugih. Tada može biti dovoljna niža
[snaga predajnika](#erp), a tako sprečavaš da tvoj repetitor stvara saobraćaj daleko od sebe.

## Izaberi lokaciju {#site}

Visina vredi više od snage. LoRa na 868 MHz najbolje se prostire duž čiste linije vidljivosti. Brda, zgrade i gusto drveće oduzimaju daleko više dometa nego što ti nekoliko dodatnih milivata može vratiti.

- **Idi visoko.** Krov, stub, visoka zgrada ili brdo pokrivaju daleko više
  od prozorske daske. Pomaže čak i nekoliko metara iznad okolnih krovova.
  Za primere pogledaj [lokacije koje DTIS koristi](https://www.dtis.io/locaties)
  u Holandiji: 30 repetitora, na visini od 10 do 208 m. U Drenteu repetitor
  stoji na [TV tornju u Hogersmildeu](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/).
- **Drži antenu na otvorenom.** Montiraj je iznad ivica krova, dalje od
  metala, oluka i drugih antena.
- **Proveri pogled.** Alati kao što je [HeyWhatsThat](https://www.heywhatsthat.com/)
  pokazuju šta se vidi sa neke lokacije. MeshCore aplikacija
  [izračunava dokle repetitor na tom mestu stiže](#check-site).
- **Ostavi slobodan prostor.** Radio putanji treba slobodan prostor oko direktne
  linije, a ne samo sama linija. Na 868 MHz taj prostor iznosi oko 20 m oko
  sredine putanje od 5 km. Na 20 km iznosi oko 40 m.
- **Traži dozvolu.** Dobij saglasnost vlasnika krova ili stuba i dogovori
  kako ćeš pristupati repetitoru radi održavanja. Pošalji vlasniku
  [Repetitor na tvojoj zgradi](/guides/host-a-repeater/). Taj vodič odgovara
  na njegova pitanja i sadrži kratak sporazum za potpisivanje.

### Proveri lokaciju u aplikaciji {#check-site}

U verziji 1.33 ili novijoj, MeshCore aplikacija ima ove alate u meniju,
pod **Tools**. Rade i bez povezanog radija.

- **Line of Sight** crta teren između 2 tačke i prostor koji signalu treba
  iznad njega. Dugo pritisni 2 tačke na mapi ili dodirni repetitore.
- **Antenna Coverage** na mapi pokazuje dokle dopire antena u 1 tački.
  Dugo pritisni tačku ili dodirni repetitor. Dodaj još tačaka da uporediš lokacije.

Na računaru izaberi **Add Point** u meniju alata i upiši koordinate.

Oba alata na početku postavljaju antenu na tvojoj lokaciji na 5 m, pa u podešavanjima
alata unesi visinu koju planiraš. Antenna Coverage na početku postavlja prijemnu antenu
na 1 m. Kad radio nije povezan, Line of Sight na početku koristi 915 MHz: u njegovim
podešavanjima unesi frekvenciju svog [preseta](/guides/settings/).

Alati računaju na osnovu podataka o visini i ne testiraju tvoj radio. Drveće i
nove zgrade proveri sam, pa ponesi companion na to mesto i pogledaj koje
repetitore čuje.

Jedno [merenje u Bonu](https://github.com/mclab-hbrs/lora-bonn) pokazuje zašto.
Senzori na kamionima za smeće slali su LoRa poruke ka 9 prijemnika na krovovima
tokom 230 dana. Na istoj udaljenosti signal se često razlikovao i deset puta,
od jedne ulice do druge. Proračun sa detaljnim podacima o visini nije ga predvideo
ništa bolje od jednostavne formule. Većina poruka stigla je sa udaljenosti od oko 3 km,
najdalja sa 13 km, i to sa LoRaWAN podešavanjima, a ne sa podešavanjima MeshCore-a.

![Line of Sight u MeshCore aplikaciji: teren između 2 tačke i prostor koji signalu treba iznad njega](/media/guides/line-of-sight.webp)

![Antenna Coverage u MeshCore aplikaciji: područje do kog dopire antena na brdu, na mapi](/media/guides/antenna-coverage.webp)

## Hardver {#hardware}

- **Ploča.** Izaberi nRF52 ploču male potrošnje, kao što su
  [Heltec T114](/devices/), RAK WisBlock ili SenseCAP Solar Node. ESP32
  ploče troše više struje (stranica o uređajima ih označava kao High). Zato
  ih je teško napajati solarnom energijom.
- **Antena.** Koristi antenu namenjenu za 868 MHz i postavi je vertikalno.
  [Vodič za antene](/guides/antenna/) opisuje tipove, konektore, kabl i
  montažu. Pojačanje antene ulazi u zakonsko ograničenje snage. Pogledaj
  [Zakonska ograničenja](#legal).
- **Kabl.** Koristi što kraći koaksijalni kabl ili kabl sa malim gubicima.
  Na 868 MHz u nekoliko metara tankog kabla možeš izgubiti pola snage.
- **Kućište.** Vodootporna kutija (IP65 ili bolja) sa uvodnicom za kabl,
  otvorom za ventilaciju ili odvod protiv kondenzacije, svetle boje ili sa
  zaštitom od sunca. Baterijama škodi vrućina i ne mogu se puniti ispod nule.
- **Grom.** Antena na krovu je meta za grom. Poštuj lokalne propise o
  uzemljenju ili je postavi tamo gde udar ne bi dopro do električnih
  instalacija zgrade.

**Pogledaj kompletne sklopove.** Češka zajednica vodi spisak
[sklopova repetitora](https://meshcore.cz/en:hardware:stavby) sa delovima,
cenama i ocenom rizika od požara. To su primeri i wiki ih nije proverio.
Baterije mogu da se zapale: sklopi repetitor sam samo ako se razumeš
u elektroniku.

## Napajanje i dimenzionisanje solarnog sistema {#power}

Solarni repetitor mora da preživi najmračnije zimske nedelje. Prvo uključi štednju
energije: posle `powersaving on` repetitor spava između paketa. Štednja radi na nRF52
pločama i na ESP32 pločama čiji firmver nema bridge. Zatim dimenzioniši
bateriju i panel:

1. **Izmeri potrošnju.** Pusti podešeni ripiter da radi jedan dan preko USB merača snage. Očitaj utrošenu energiju u vat-satima (Wh). Saobraćaj u tvom području menja tu vrednost, pa meri na licu mesta ako možeš.
2. **Dodaj rezervu.** Planiraj kapacitet baterije za najmanje 5 do 7 dana bez korisnog sunca.
3. **Saznaj koliko sunca imaš zimi.** Besplatni alat EU [PVGIS](https://re.jrc.ec.europa.eu/pvg_tools/en/) pokazuje za svaku lokaciju koliko energije panel proizvede mesečno. Koristi mesec s najmanje sunca.
4. **Odredi veličinu panela.** Panel mora da nadoknadi dnevnu potrošnju u tom najgorem mesecu, uz rezervu za gubitke pri punjenju.

Primer računice, s pretpostavljenim brojevima: ripiteru koji troši 1 Wh dnevno treba baterija od najmanje 7 Wh za nedelju dana rezerve, što je oko 2 Ah korisnog kapaciteta na 3.7 V. Ako PVGIS kaže da panel od 1 W na tvojoj lokaciji u decembru daje 0.5 Wh dnevno, treba ti panel od najmanje 2 W. Sa 3 do 5 W imaš rezervu za oblake, sneg i starenje.

### Nagni panel {#panel}

Zimsko sunce stoji nisko, pa panel koji leži ravno uhvati malo svetla. Okreni ga
ka jugu i nagni ga pod uglom od 60 do 70°. Sneg sa njega i brže sklizne.

Ovoliko energije daje svaki vat panela prosečnog dana u decembru:

| Mesto | Ravno | Nagnuto pod 60° |
| --- | --- | --- |
| Rim | 1,34 Wh | 3,13 Wh |
| Minhen | 0,71 Wh | 1,85 Wh |
| Amsterdam | 0,37 Wh | 1,08 Wh |
| Stokholm | 0,08 Wh | 0,54 Wh |
| Trondhajm | 0,01 Wh | 0,08 Wh |
| Tromse | 0 Wh | 0 Wh |

Izračunato pomoću PVGIS 5.2 za panel okrenut ka jugu, uz gubitke od 14%. Drveće,
zgrade i sneg umanjuju ove vrednosti. Poslednja provera: 3. decembra 2026.

**Na dalekom severu** sunce ne može da održi repetitor kroz zimu. Kod
Tromsea u decembru i januaru ne daje ništa, pod bilo kojim uglom. Izaberi mesto
sa strujom iz mreže ili računaj da će repetitor prestati da radi dok se sunce ne vrati.

### Uskladi panel sa pločom {#panel-voltage}

Previsok napon može da ošteti solarni ulaz ploče. Proveri ograničenje svoje ploče
pre nego što kupiš panel:

- Osnovna ploča RAK19007 podnosi
  [najviše 5,5 V](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/).
- Za Heltec T114 Heltec preporučuje
  [panel od oko 5 V](https://heltec.org/project/mesh-node-t114/).
- Heltec MeshSolar zahteva panel od
  [18 do 24 V](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf).

Panelu od 12 V treba poseban punjač za njega, između panela i baterije.

## Podesi ga {#config}

**Flešuj ga.** Koristi [flešer](/firmware/flasher/) i izaberi **Repetitor** kao ulogu svoje pločice. Korake flešovanja pogledaj u [Prvi koraci](/get-started/#flash).

**Podesi preko USB veze.** Dok je repetitor još povezan sa računarom, otvori [serijsku konzolu](/firmware/console/) ovog sajta ili [config.meshcore.io](https://config.meshcore.io). Možeš da koristiš i bilo koji serijski terminal na 115200 bauda. Najvažnije komande:

| Šta | Komanda |
|---|---|
| Promeni administratorsku lozinku | `password <new password>` |
| Lozinka za goste, koji mogu da čitaju njegov status | `set guest.password <password>` |
| Lozinka za čitanje i senzora, od verzije 1.19 | `set ro.password <password>` |
| Daj mu ime | `set name <name>` |
| Radio preset: frekvencija, širina opsega, SF, CR (primenjuje se posle restarta) | `set radio <freq>,<bw>,<sf>,<cr>` |
| Ograničenje radnog ciklusa (duty cycle), u procentima | `set dutycycle 10` |
| Predajna snaga radio čipa, u dBm | `set tx <dBm>` |
| Položaj, da bi se prikazivao na mapama | `set lat <degrees>` i `set lon <degrees>` |
| Kontakt podaci za druge operatere | `set owner.info <text>` |
| Broj sati između flood advertova, onih koje čuje ceo mesh | `set flood.advert.interval <hours>` |
| Objavi ga odmah | `advert` |
| Restart | `reboot` |

Podrazumevana administratorska lozinka je `password`, a svako ko se njome prijavi postaje administrator. Promeni je pre nego što ripiter počne da emituje.

Lozinka za goste je na početku prazna. Tada svako može da se prijavi kao gost bez
lozinke i da čita status repetitora i listu njegovih suseda. Svaki zahtev stvara
saobraćaj na mesh mreži. Postavi lozinku za goste i daj je onima kojima
treba.

Od verzije 1.19 repetitor može da ima i lozinku samo za čitanje. Ko se prijavi
s njom, čita i senzore repetitora, ali ništa ne menja. Na početku je prazna i
tada niko ne može da je koristi. Sve 3 lozinke moraju međusobno da se razlikuju.

**Šalji što manje advertova.** Repetitor prosleđuje poruke i bez advertova. Njegovi advertovi ga samo
dodaju na liste kontakata drugih ljudi. Flood advert se širi kao prva
poruka: svaki repetitor koji ga čuje šalje ga dalje, podrazumevano do 8 hopova.
Repetitor podrazumevano šalje jedan na svakih 47 sati. Isključi ga komandom
`set flood.advert.interval 0`, osim ako tvoja [lokalna grupa](/community/) ne traži
da ostane. Ako ga zadržiš, najduži interval je 168 sati. Zero-hop advert
stiže samo do čvorova u direktnom dometu i košta jedno emitovanje. Novi repetitor
šalje jedan na svaka 2 minuta dok ne sačuvaš neko podešavanje. Ako želiš da ih zadržiš,
postavi `advert.interval` na vrednost između 60 i 240 minuta.

**Izaberi ime.** Nazovi ga onako kako tvoja lokalna grupa naziva svoje repetitore.
Ako nemaš grupu, stavi u ime državu, mesto i kratak naziv, na primer
`DE-63477-MUF1`. Tako drugi operateri vide gde se repetitor nalazi. Ime
može da ima najviše 31 bajt, a u advert koji nosi i poziciju staje 23.

**Koristi preset svog kraja.** [Preporučena podešavanja](/guides/settings/) navodi vrednosti za `set radio` po zemljama. Sa drugim vrednostima tvoj repetitor ne čuje mrežu. Za EU/UK (Narrow) komanda je `set radio 869.618,62.5,8,8`.

**Podesi sat.** Bez modula za sat (RTC) repetitor gubi vreme pri svakom nestanku
struje i ponovo kreće od maja 2024. Dok radi, sat mu još i odstupa: sve više
žuri ili kasni. Zato povremeno podesi sat: prijavi se na daljinu iz aplikacije
i pokreni `clock sync` ili podesi vreme preko USB-a. Sa RTC modulom to retko
moraš da radiš: on čuva vreme i kad nestane struje i mnogo manje odstupa.
Firmver sam prepoznaje modul DS3231, RV3028, PCF8563 ili RX8130.

**Ploča sa GPS-om** podešava ti oboje. Posle `gps on` repetitor uzima
vreme sa GPS-a na svakih 30 minuta, a `gps setloc` upisuje njegov položaj u
`lat` i `lon`. GPS troši struju sve dok je uključen. Na solarnom napajanju
pokreni `gps setloc` jednom na lokaciji, pa isključi GPS komandom `gps off`. Sat
posle toga opet moraš da podesiš sa `clock sync`. Od verzije 1.19, `gps period 1h` budi GPS jednom
na sat, umesto da bude stalno uključen.

**Upravljaj njime na daljinu.** Kada je ripiter u mreži, prijavi se iz MeshCore aplikacije administratorskom lozinkom. Tamo čitaš njegov status i preko radija koristiš iste komande. Neke komande rade samo preko USB-a, na primer `set freq` i vraćanje na fabrička podešavanja komandom `erase`.

**Sačuvaj njegov identitet.** Pre brisanja unesi `get prv.key` preko USB-a i privatni ključ koji se prikaže sačuvaj na bezbednom mestu. Posle brisanja, `set prv.key <key>` i `reboot` vraćaju ripiteru stari identitet. Čvorovi koji ga poznaju tako ga nalaze pod istim prefiksom.

Celu listu komandi naći ćeš u [referenci za MeshCore CLI](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).

## Ažuriraj ga bežično {#update}

Kad repetitor jednom bude gore na visini, ažuriraš ga sa zemlje. Prijavi se u
MeshCore aplikaciji administratorskom lozinkom, otvori njegovu komandnu liniju i
unesi `start ota`. Koraci za nRF52 i ESP32 ploče slede u nastavku. Svaka druga ploča odgovara `Error`:
nju ažuriraj preko USB-a.

**nRF52 ploče**, kao što su RAK, Heltec T114, Seeed XIAO i SenseCAP Solar:

1. Preuzmi **ZIP** novog firmware-a za svoju ploču sa [web flasher-a](https://flasher.meshcore.io).
2. Unesi `start ota`. Ripiter odgovara sa `OK` i pojavljuje se preko Bluetooth-a kao `<board>_OTA`, na primer `RAK4631_OTA`.
3. Na telefonu otvori aplikaciju nRF Device Firmware Update, izaberi ZIP i ripiter, pa pokreni otpremanje. To traje nekoliko minuta.

Instaliraj [OTAFIX bootloader](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX)
na nRF52 ploču pre nego što je montiraš na visinu. Sa fabričkim bootloader-om
neuspelo ažuriranje možeš da popraviš samo preko USB-a. Sa OTAFIX-om ploča se
vraća u režim ažuriranja, a ti ponovo pokušaš preko Bluetooth-a. `get bootloader.ver`
pokazuje koji bootloader ploča ima: sa OTAFIX-om odgovor sadrži `OTAFIX`.

Posle ažuriranja, `ver` prikazuje verziju firmvera koja sada radi.

**ESP32 ploče**, kao što su Heltec V3 i V4:

1. Preuzmi `.bin` **bez merge-a** (non-merged) za svoju ploču iz web flashera:
   fajl koji u imenu nema "merged".
2. Ukucaj `start ota`. Repetitor otvara Wi-Fi mrežu pod imenom `MeshCore-OTA`
   i odgovara adresom svoje stranice za otpremanje.
3. Kad si u dometu Wi-Fi mreže, poveži telefon ili laptop na tu mrežu, otvori
   adresu i otpremi fajl.

## Zakonska ograničenja {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
Evropski preseti za MeshCore nalaze se u podopsegu **869.40-869.65 MHz**. U EU, Ujedinjenom Kraljevstvu, Švajcarskoj i Norveškoj uređaji kratkog dometa mogu da ga koriste bez licence, u okviru ovih ograničenja:

- najviše **500 mW e.r.p.** izračene snage;
- najviše **10% duty cycle**: ne više od 360 sekundi emitovanja u svakom satu, po uređaju. Uređaj umesto toga može da koristi listen-before-talk s adaptive frequency agility, kako je definisano u ETSI EN 300 220-2;
- ceo signal, širok najviše 250 kHz, mora da ostane unutar podopsega.

Opseg je deljen: ne smeš da ometaš licencirane službe, a drugi mogu da ometaju tebe.
Radio mora da ima CE oznaku (u Velikoj Britaniji CE ili UKCA).
{{< /callout >}}

Izvori: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845), Aneks 1, opseg h1.7; [Odluka Komisije 2006/771/EC](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123) i njene izmene; [ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf), opseg O.

### Snaga: e.r.p. i tvoja antena {#erp}

Ograničenje važi za *izračenu* snagu, merenu u odnosu na običnu dipol antenu (e.r.p.). Dobitak antene se dodaje, a gubitak u kablu oduzima. Proizvođači navode dobitak antene u dBi, što je 2.15 dB više od istog dobitka u dBd (u odnosu na dipol). Neka ovaj zbir bude najviše 27 dBm (500 mW):

> predajna snaga (dBm) + dobitak antene (dBi) − gubitak u kablu (dB) − 2.15 ≤ 27

- Ploča emituje 22 dBm u antenu od 5 dBi kroz kabl s gubitkom od 1 dB: 22 + 5 − 1 − 2.15 = 23.85 dBm, oko 240 mW e.r.p. To je u okviru ograničenja.
- Ploča s pojačavačem od 30 dBm (1 W) emituje u antenu od 3 dBi: 30 + 3 − 2.15 = 30.85 dBm, oko 1.2 W e.r.p. To je iznad ograničenja, pa smanji predajnu snagu.

`set tx` podešava izlaz LoRa čipa, u dBm. Sam čip SX1262 ide najviše do 22 dBm, a firmware ne proverava broj koji uneseš. Ploče s dodatnim pojačavačem, kao što su Heltec V4 ili Station G2, emituju mnogo više od broja koji podesiš. Pre podešavanja proveri tabelu proizvođača i počni s niskom vrednošću.

### Duty cycle {#duty-cycle}

Ripiter emituje za sve oko sebe, pa svoje vreme emitovanja troši brže od kompanjona. Ograničavač duty cycle-a u MeshCore-u podrazumevano stoji na 50%, što je iznad dozvoljenog u ovom opsegu. Podesi ga na 10% na svakom ripiteru:

```text
set dutycycle 10
```

### Tačnost frekvencije {#frequency}

Kanal EU/UK (Narrow), 869.618 MHz sa širinom opsega od 62.5 kHz, doseže do 869.649 MHz: manje od 1 kHz ispod gornje granice podopsega. Signal mora da ostane unutar opsega na svakoj temperaturi. Za to je potreban temperaturno kompenzovan kristal (TCXO). Skoro svaka današnja ploča ga ima. Starije ploče bez njega, kao što je Heltec V2, previše odstupaju da bi pouzdano radile na 62.5 kHz.

### Napomene po zemljama {#countries}

- **Države članice EU** moraju da omoguće ovaj podopseg pod ovim uslovima (Odluka 2006/771/EC, član 3).
- **Ujedinjeno Kraljevstvo:** ista ograničenja, u Ofcom dokumentu [IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices).
- **Švajcarska i Lihtenštajn:** ista ograničenja, u OFCOM dokumentu [RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09).
- **Norveška:** ista ograničenja, u [propisu o opštim odobrenjima](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77) (fribruksforskriften).

Ove napomene nisu pravni savet. Pravila se menjaju. U nedoumici proveri kod svog nacionalnog regulatora.

## Kontrolna lista za postavljanje {#checklist}

Pre nego što postaviš repetitor, prođi kroz
[kontrolnu listu za repetitor](/guides/repeater-checklist/). Ona navodi sve što treba
da proveriš, uz komandu koja to pokazuje.
