---
title: Toistinopas
lead: Korkealle sijoitettu toistin välittää viestejä kaikille ympärillään, koko kaupungin tai laakson alueella. Valitse paikka, anna aurinkopaneelin tuottaa virta, tee asetukset ja pysy lain rajoissa.
description: 'Näin suunnittelet, hoidat virran, määrität ja käytät laillisesti MeshCore-toistinta Euroopassa: paikan valinta, aurinkovirran mitoitus, CLI-asetukset sekä 868 MHz:n teho- ja käyttöasteen rajat.'
eyebrow: 868 MHz · enintään 500 mW · ilman lupaa
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'dc269d66'
  seeded: '2026-12-25'
  fields: {title: '4608abcd', lead: 'bc670c65', description: '9e483ce5', eyebrow: '9fd33416'}
  sections: ['a991144a', '53c838fd', 'ede40fa5', '29faa3e7', '53a826f0', 'b9991666', '6011f584', 'b6f31ccc', 'ec903c7d', '4476f476', '92beca03', '17634750', 'cadf6024', 'e9cc6834', '2e6e59ca', 'cc266810']
  blocks: ['154bfe2c', 'ed2b1adf', '432543ee', '4e140e98', '6256f960', 'd0f7543a', '9ef3580f', '945e5c87', 'f10f753e', 'd0ef4c21', '3476aef7', '1bab7bec', 'a0457619', '2b9fab3b', 'b13d1947', 'c2bad16f', '636edc86', 'c2d6bcd1', '1cea1a15', '7f12b175', '98874949', '96d1ebad', 'dbd9fa1f', '0d2b5202', 'ca7fb880', '9958aad3', '73642ab6', 'cca1bbdf', '64ef011d', '797cf601', '8265af24', 'b2b5e54d', 'e57141b3', 'fbe995bb', 'a116fdfc', 'dd084dc7', 'a3836de0', '410efb21', 'f5c0c0ac', 'e7f16724', 'd3af2600', 'efd2aa3c', '1665c889', '2b1d995b', '992bed82', 'e34f0968', '6555ea61', '62eb1543', '002619f6', '061fdd52', '40cff582', 'bdc66db0', 'b59f248c', '7184bd63', 'de5a24f9', '351f01e0', '48c7422f', '9d3c0836', '50af0550', 'dd7c556b', '240126df', 'bba068a3', '81a475b8', 'a53e42b5', '36ff1db4', 'e4ca8602', 'e4594afd', '3b24b8e9', '58330858', '68f2966e', 'd7418228', '23536e60', 'cbc5c2d1', '2ea02ba9', '92540256', '6e21f681', 'a8c12311', '3382ae7f', 'cdeafb0f', '7cf2bc81']
---

Toistimet kantavat meshiä. Companionit eli radiot, joilta lähetät viestisi, eivät välitä viestejä eteenpäin. Ilman toistimia tavoitat siis vain suoran kantaman päässä olevat ihmiset. Oikeaan paikkaan sijoitettu toistin laajentaa meshiä kaikille lähistöllä oleville. Tämä opas perustuu MeshCore-laiteohjelmiston versioon 1.19.0.

Ennen kuin aloitat, ota yhteyttä [paikalliseen ryhmääsi](/community/). Ryhmä tietää, missä
kuuluvuus puuttuu, [mitä esiasetusta alueellasi käytetään](/guides/settings/) ja miten toistimet nimetään. Katso
[kuuluvuuskartoilta](/map/) lähelläsi olevat toistimet ja tervehdi muita julkisilla
tai paikallisilla [kanavilla](/guides/channels/).

## Tarvitsetko toistimen? {#need}

Toistin välittää eteenpäin jokaisen kuulemansa flood-viestin, ja kaikki kantaman
sisällä olevat toistimet jakavat saman lähetysajan. Jos mesh jo tavoittaa sinut,
yksi toistin lisää tuo liikennettä, ei kuuluvuutta. Korkealle sijoitettu companion,
ullakon ikkunassa tai parvekkeella, voi olla kaikki mitä tarvitset.

Kun samassa paikassa on useampi toistin, ne eivät jaa työtä. Jokainen viestin kuuleva toistin
lähettää sen uudelleen lyhyen satunnaisen odotuksen jälkeen. Jos 5 toistinta on toistensa
kantaman sisällä, yksi viesti lähtee 6 kertaa. Jokainen toistin kuluttaa siihen omaa
[käyttösuhdettaan](#duty-cycle). Kuudes toistin samassa paikassa ei päästä läpi yhtään
viestiä enempää. Se tuo vain seitsemännen lähetyksen. Toistimet lisäävät kapasiteettia vain
siellä, missä ne kuljettavat eri viestejä: missä ne eivät kuule toisiaan tai ovat eri
[alueilla](/guides/settings/#traffic). Sivulla
[hub and spoke](/guides/hub-and-spoke/) kerrotaan, miksi erillinen runkoverkko ja sen
ympärillä olevat solut eivät vielä korjaa tätä.

Pystytä toistin sinne, missä kuuluvuus puuttuu:

- [kuuluvuuskartoilla](/map/) ei näy toistinta lähelläsi, tai näkyy vain sellaisia, joita
  companionisi ei kuule;
- paikallinen ryhmäsi sanoo, että alue tarvitsee toistimen.

Kartta näyttää, missä toistimet ovat. Se ei näytä, tavoittaako companionisi ne.
Tarkista se ennen kuin päätät:

- **Etsi lähellä olevat solmut.** Tämä MeshCore-sovelluksen työkalu pyytää
  suoran kantaman päässä olevia toistimia vastaamaan ja näyttää, kuinka hyvin kukin
  niistä kuulee sinut. Companionissasi pitää olla laiteohjelmiston versio 1.10.0 tai uudempi.
- **Kävele alueella.** Kierrä alue companion mukanasi, pingaa toistimia ja lähetä
  testiviestejä. Siellä, missä viestit eivät enää mene perille, kuuluvuutta ei ole.
- **Seuraa testiviestiä.** Lähetä viesti kanavalle ja etsi se
  [analysaattorista](/map/). Analysaattori näyttää, mitkä toistimet välittivät viestin eteenpäin.

Vilkkaalla alueella toistimesi kuulee monta muuta toistinta. Silloin pienempi
[lähetysteho](#erp) voi riittää. Se myös estää toistintasi lisäämästä liikennettä kaukana.

## Valitse paikka {#site}

Korkeus on tärkeämpää kuin teho. LoRa kulkee 868 MHz:llä parhaiten esteettömällä
näköyhteydellä. Mäet, rakennukset ja tiheä metsä syövät kantamaa paljon enemmän
kuin muutama lisämilliwatti voittaa takaisin.

- **Mene korkealle.** Katto, masto, korkea rakennus tai mäki kattaa paljon laajemman alueen
  kuin ikkunalauta. Jo muutama metri ympäröiviä kattoja korkeammalla auttaa.
  Esimerkkejä löydät [DTIS:n käyttämistä paikoista](https://www.dtis.io/locaties)
  Alankomaissa: 30 toistinta, 10–208 m korkeudella. Drenthessä toistin
  on [Hoogersmilden TV-mastossa](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/).
- **Pidä antennin ympäristö avoimena.** Asenna antenni kattojen reunojen yläpuolelle, etäälle
  metallista, räystäskouruista ja muista antenneista.
- **Tarkista näkymä.** [HeyWhatsThatin](https://www.heywhatsthat.com/) kaltaiset työkalut
  näyttävät, mitä paikasta näkyy. MeshCore-sovellus
  [laskee, mihin asti siellä oleva toistin yltää](#check-site).
- **Jätä tilaa.** Radioreitti tarvitsee vapaata tilaa suoran linjan ympärillä,
  ei pelkästään itse linjalla. 868 MHz:n taajuudella tilaa tarvitaan noin 20 m 5 km:n reitin
  keskikohdan ympärillä. 20 km:n matkalla sitä tarvitaan noin 40 m.
- **Pyydä lupa.** Hanki katon tai maston omistajan suostumus ja sovi,
  miten pääset toistimen luo huoltoa varten. Lähetä omistajalle
  [Toistin rakennuksessasi](/guides/host-a-repeater/). Se vastaa omistajan
  kysymyksiin, ja siinä on lyhyt allekirjoitettava sopimus.

### Tarkista paikka sovelluksessa {#check-site}

MeshCore-sovelluksen versiossa 1.33 ja uudemmissa nämä työkalut löytyvät valikon kohdasta **Tools**.
Ne toimivat ilman yhdistettyä radiota.

- **Line of Sight** piirtää maanpinnan 2 pisteen välille ja tilan, jonka signaali
  tarvitsee sen yläpuolella. Paina pitkään 2 pistettä kartalla tai napauta toistimia.
- **Antenna Coverage** näyttää kartalla, mihin 1 pisteessä oleva antenni yltää.
  Paina pitkään pistettä tai napauta toistinta. Lisää pisteitä, niin voit verrata paikkoja.

Valitse tietokoneella työkalun valikosta **Add Point** ja kirjoita koordinaatit.

Molemmat työkalut asettavat oletuksena antennin paikassasi 5 m:n korkeuteen, joten
aseta suunnittelemasi korkeus työkalun asetuksissa. Antenna Coverage asettaa oletuksena
vastaanottavan antennin 1 m:n korkeuteen. Jos radiota ei ole yhdistetty, Line of Sight
käyttää oletuksena taajuutta 915 MHz: aseta [esiasetuksesi](/guides/settings/) taajuus sen asetuksissa.

Työkalut laskevat korkeustietojen perusteella eivätkä testaa radiotasi. Tarkista puut ja
uudet rakennukset itse, vie sitten companion paikan päälle ja katso, mitkä
toistimet se kuulee.

[Bonnissa tehty mittaus](https://github.com/mclab-hbrs/lora-bonn) näyttää, miksi.
Jäteautojen anturit lähettivät LoRa-viestejä 9 katoilla olevalle vastaanottimelle
230 päivän ajan. Samalla etäisyydellä signaali erosi usein kymmenkertaisesti
kadulta toiselle. Tarkkoihin korkeustietoihin perustuva laskelma ei ennustanut sitä
yhtään yksinkertaista kaavaa paremmin. Useimmat viestit tulivat perille noin 3 km:n
päästä ja kaukaisin 13 km:n päästä. Mittauksessa käytettiin LoRaWANin asetuksia, ei MeshCoren.

![MeshCore-sovelluksen Line of Sight: maanpinta 2 pisteen välillä ja tila, jonka signaali tarvitsee sen yläpuolella](/media/guides/line-of-sight.webp)

![Antenna Coverage MeshCore-sovelluksessa: kartta alueesta, johon mäellä oleva antenni yltää](/media/guides/antenna-coverage.webp)

## Laitteisto {#hardware}

- **Piirilevy.** Valitse vähävirtainen nRF52-piirilevy, kuten
  [Heltec T114](/devices/), RAK WisBlock tai SenseCAP Solar Node. ESP32-piirilevyt
  kuluttavat enemmän virtaa (laitesivulla ne on merkitty High). Siksi niitä on
  vaikea käyttää aurinkovoimalla.
- **Antenni.** Käytä 868 MHz:lle tehtyä antennia ja asenna se pystyyn.
  [Antenniopas](/guides/antenna/) käsittelee tyypit, liittimet, kaapelin ja
  asennuksen. Antennin vahvistus lasketaan mukaan sallittuun tehorajaan, katso
  [Lailliset rajat](#legal).
- **Kaapeli.** Pidä koaksiaalikaapeli lyhyenä tai käytä pienihäviöistä kaapelia. 868 MHz:n
  taajuudella muutama metri ohutta kaapelia voi hukata puolet tehostasi.
- **Kotelo.** Valitse sääsuojattu kotelo (IP65 tai parempi), jossa on kaapeliläpivienti
  ja tuuletus- tai valutusreikä tiivistyvää kosteutta vastaan. Kotelon pitää olla vaalea tai auringolta suojattu.
  Akut kärsivät kuumuudesta, eikä niitä voi ladata pakkasella.
- **Salama.** Katolla oleva antenni on salaman kohde. Noudata paikallisia maadoitusmääräyksiä
  tai asenna antenni paikkaan, josta salamanisku ei ulotu rakennuksen
  sähköjohtoihin.

**Katso kokonaisia rakennelmia.** Tšekkiläinen yhteisö listaa
[toistinrakennelmia](https://meshcore.cz/en:hardware:stavby) osineen,
hintoineen ja paloriskin arvioineen. Ne ovat esimerkkejä, eikä wiki ole tarkistanut
niitä. Akut voivat syttyä palamaan: rakenna toistin itse vain, jos osaat
elektroniikkaa.

## Virta ja aurinkovirran mitoitus {#power}

Aurinkosähköllä toimivan toistimen on selvittävä talven pimeimmistä viikoista. Kytke ensin
virransäästö päälle: komennon `powersaving on` jälkeen toistin nukkuu pakettien välillä. Se
toimii nRF52-levyillä sekä ESP32-levyillä, joiden laiteohjelmistossa ei ole siltaa. Mitoita
sitten akku ja paneeli:

1. **Mittaa kuorma.** Kytke valmiiksi määritetty toistin vuorokaudeksi USB-tehomittarin
   kautta. Lue kulutettu energia wattitunteina (Wh). Alueesi liikenne
   vaikuttaa lukuun, joten mittaa paikan päällä, jos voit.
2. **Lisää varaa.** Mitoita akun kapasiteetti vähintään 5–7 päiväksi
   ilman hyödyllistä auringonvaloa.
3. **Selvitä talven auringonvalo.** EU:n maksuton
   [PVGIS-työkalu](https://re.jrc.ec.europa.eu/pvg_tools/en/) näyttää mille tahansa
   paikalle, paljonko energiaa paneeli tuottaa kuukaudessa. Käytä kuukautta, jolloin
   aurinkoa on vähiten.
4. **Mitoita paneeli.** Paneelin on korvattava jokaisen päivän kulutus tuona huonoimpana
   kuukautena, ja lataushäviöille on jäätävä varaa.

Laskuesimerkki oletetuilla luvuilla: toistin, joka kuluttaa 1 Wh päivässä,
tarvitsee viikon varaa varten vähintään 7 Wh:n akun. Se on noin 2 Ah
käytettävää kapasiteettia 3,7 V:n jännitteellä. Jos PVGIS kertoo, että 1 W:n paneeli tuottaa paikallasi
0,5 Wh päivässä joulukuussa, tarvitset vähintään 2 W:n paneelin. 3–5 W:n paneeli
jättää varaa pilville, lumelle ja vanhenemiselle.

### Kallista paneeli {#panel}

Talven aurinko paistaa matalalta, joten vaakatasossa oleva paneeli kerää vähän valoa. Suuntaa se etelään ja kallista se 60–70°:n kulmaan. Myös lumi liukuu silloin pois nopeammin.

Tämän verran kukin paneelin watti tuottaa keskimääräisenä joulukuun päivänä:

| Paikka | Vaakatasossa | 60° kallistettuna |
| --- | --- | --- |
| Rooma | 1,34 Wh | 3,13 Wh |
| München | 0,71 Wh | 1,85 Wh |
| Amsterdam | 0,37 Wh | 1,08 Wh |
| Tukholma | 0,08 Wh | 0,54 Wh |
| Trondheim | 0,01 Wh | 0,08 Wh |
| Tromssa | 0 Wh | 0 Wh |

Laskettu PVGIS 5.2:lla etelään suunnatulle paneelille, häviöt 14 %. Puut,
rakennukset ja lumi pienentävät näitä lukuja. Tarkistettu viimeksi 3. joulukuuta 2026.

**Kaukana pohjoisessa** aurinko ei pidä toistinta käynnissä talven yli. Tromssan
lähellä se ei tuota mitään joulu- ja tammikuussa, oli kulma mikä tahansa. Valitse paikka,
jossa on verkkovirta, tai varaudu siihen, että toistin pysähtyy, kunnes aurinko palaa.

### Valitse piirilevylle sopiva paneeli {#panel-voltage}

Liian suuri jännite voi rikkoa piirilevyn aurinkopaneelitulon. Tarkista piirilevysi jänniteraja
ennen kuin ostat paneelin:

- RAK19007-pohjalevy kestää
  [enintään 5,5 V](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/).
- Heltec suosittelee Heltec T114:lle
  [noin 5 V:n paneelia](https://heltec.org/project/mesh-node-t114/).
- Heltec MeshSolar tarvitsee
  [18–24 V:n](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf) paneelin.

12 V:n paneeli tarvitsee paneelin ja akun väliin sille tarkoitetun laturin.

## Asetukset {#config}

**Flashaa.** Käytä [flasheria](/firmware/flasher/) ja valitse levysi rooliksi **Toistin**. Flashauksen vaiheet ovat sivulla [Aloita tästä](/get-started/#flash).

**Määritä USB:n kautta.** Kun toistin on vielä kytkettynä tietokoneeseen, avaa tämän sivuston [sarjakonsoli](/firmware/console/) tai [config.meshcore.io](https://config.meshcore.io). Voit käyttää myös mitä tahansa sarjapäätettä nopeudella 115200 baudia. Tärkeimmät komennot:

| Toiminto | Komento |
|---|---|
| Vaihda ylläpitäjän salasana | `password <new password>` |
| Salasana vieraille, jotka voivat lukea toistimen tilan | `set guest.password <password>` |
| Salasana, jolla voi lukea myös anturitiedot (versiosta 1.19 alkaen) | `set ro.password <password>` |
| Anna toistimelle nimi | `set name <name>` |
| Radion esiasetus: taajuus, kaistanleveys, SF, CR (ota käyttöön käynnistämällä uudelleen) | `set radio <freq>,<bw>,<sf>,<cr>` |
| Lähetysaikaraja prosentteina | `set dutycycle 10` |
| Radiopiirin lähetysteho (dBm) | `set tx <dBm>` |
| Sijainti, jotta toistin näkyy kartoilla | `set lat <degrees>` ja `set lon <degrees>` |
| Yhteystiedot muille ylläpitäjille | `set owner.info <text>` |
| Flood-ilmoitusten väli tunteina (koko mesh kuulee nämä ilmoitukset) | `set flood.advert.interval <hours>` |
| Lähetä ilmoitus heti | `advert` |
| Käynnistä uudelleen | `reboot` |

Ylläpitäjän oletussalasana on `password`, ja jokainen sillä kirjautuva
saa ylläpitäjän oikeudet. Vaihda se, ennen kuin toistin alkaa lähettää.

Vierassalasana on aluksi tyhjä. Silloin kuka tahansa voi kirjautua vieraana ilman
salasanaa ja nähdä toistimen tilan ja sen naapurit. Jokainen pyyntö tuottaa
liikennettä meshiin. Aseta vierassalasana ja anna se niille, jotka sitä
tarvitsevat.

Versiosta 1.19 alkaen toistimella voi olla myös vain luku -salasana. Sillä kirjautuva
näkee myös toistimen anturitiedot eikä muuta mitään. Salasana on aluksi tyhjä, eikä
silloin kukaan voi käyttää sitä. Kaikkien 3 salasanan on oltava keskenään
erilaiset.

**Pidä ilmoitukset vähissä.** Toistin reitittää ilman ilmoituksia. Sen ilmoitukset vain lisäävät sen
muiden yhteystietoluetteloihin. Flood-ilmoitus leviää samoin kuin ensimmäinen
viesti: jokainen sen kuuleva toistin lähettää sen uudelleen, oletuksena enintään 8 hypyn päähän.
Toistin lähettää oletuksena sellaisen 47 tunnin välein. Poista se käytöstä komennolla
`set flood.advert.interval 0`, ellei [paikallinen ryhmäsi](/community/) pyydä
sitä. Jos pidät sen käytössä, pisin väli on 168 tuntia. Nollan hypyn ilmoitus
tavoittaa vain suoraan kantamassa olevat solmut ja vie yhden lähetyksen. Uusi toistin
lähettää sellaisen 2 minuutin välein, kunnes tallennat jonkin asetuksen. Jos haluat pitää ne käytössä,
aseta `advert.interval` välille 60–240 minuuttia.

**Valitse nimi.** Nimeä toistin samalla tavalla kuin paikallinen ryhmäsi nimeää toistimensa.
Jos ryhmää ei ole, laita nimeen maa, paikka ja lyhyt nimi, esimerkiksi
`DE-63477-MUF1`. Silloin muut ylläpitäjät näkevät, missä toistin on. Nimeen mahtuu enintään 31 tavua, ja ilmoitukseen, jossa on myös sijainti, mahtuu 23.

**Käytä seutusi esiasetusta.** [Suositellut asetukset](/guides/settings/) luettelee `set radio` -arvot maittain. Muilla arvoilla toistimesi ei kuule meshiä. Esiasetukselle EU/UK (Narrow) komento on `set radio 869.618,62.5,8,8`.

**Aseta kello.** Ilman kellomoduulia (RTC) toistin menettää ajan
jokaisessa sähkökatkossa ja aloittaa taas toukokuusta 2024. Käynnissä ollessaan sen kello myös
ajautuu: se edistää tai jätättää yhä enemmän. Aseta siis kello aina välillä: kirjaudu
etänä sovelluksesta ja käytä komentoa `clock sync`, tai aseta aika USB:n kautta. RTC-moduulin
kanssa sinun tarvitsee tehdä tätä harvoin: moduuli säilyttää ajan sähkökatkojen yli ja ajautuu
paljon vähemmän. Laiteohjelmisto tunnistaa DS3231-, RV3028-, PCF8563- tai RX8130-moduulin
itse.

**GPS:llä varustettu kortti** asettaa molemmat puolestasi. Komennon `gps on` jälkeen toistin hakee ajan GPS:stä 30 minuutin välein, ja `gps setloc` kopioi GPS:n sijainnin asetuksiin `lat` ja `lon`. GPS kuluttaa virtaa koko sen ajan, kun se on päällä. Aurinkosähköllä suorita `gps setloc` kerran paikan päällä ja kytke GPS pois komennolla `gps off`. Sen jälkeen kello tarvitsee taas komennon `clock sync`. Versiosta 1.19 alkaen `gps period 1h` herättää GPS:n kerran tunnissa eikä pidä sitä koko ajan päällä.

**Hallitse etänä.** Kun toistin on meshissä, kirjaudu sille MeshCore-sovelluksesta
ylläpitäjän salasanalla. Sovelluksessa näet sen tilan ja voit antaa samat komennot
radion kautta. Jotkin komennot toimivat vain USB:n kautta, kuten `set freq` ja
tehdasasetusten palautus `erase`.

**Säilytä identiteetti.** Kirjoita ennen tyhjennystä USB:n kautta `get prv.key` ja tallenna
sen näyttämä yksityinen avain turvalliseen paikkaan. Tyhjennyksen jälkeen `set prv.key <key>`
ja `reboot` palauttavat toistimelle sen vanhan identiteetin. Silloin sen tuntevat solmut
löytävät sen saman etuliitteen alta.

Koko komentoluettelo on
[MeshCoren CLI-ohjeessa](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).

## Päivitä langattomasti {#update}

Kun toistin on korkealla, päivität sen maasta käsin. Kirjaudu MeshCore-sovelluksessa
ylläpitäjän salasanalla, avaa toistimen komentorivi ja kirjoita
`start ota`. nRF52- ja ESP32-levyjen vaiheet ovat alla. Kaikki muut levyt vastaavat `Error`:
päivitä ne USB:n kautta.

**nRF52-levyt**, kuten RAK, Heltec T114, Seeed XIAO ja SenseCAP Solar:

1. Lataa levysi uuden laiteohjelmiston **ZIP**-tiedosto
   [verkkoflasherista](https://flasher.meshcore.io).
2. Kirjoita `start ota`. Toistin vastaa `OK` ja näkyy Bluetoothissa
   nimellä `<board>_OTA`, esimerkiksi `RAK4631_OTA`.
3. Avaa puhelimessa nRF Device Firmware Update -sovellus, valitse ZIP-tiedosto ja
   toistin ja lähetä päivitys. Se kestää muutaman minuutin.

Asenna nRF52-levylle [OTAFIX-käynnistyslatain](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX)
ennen kuin nostat sen ylös. Vakiokäynnistyslataimella epäonnistuneen
päivityksen voi korjata vain USB:n kautta. OTAFIXilla levy palaa
päivitystilaan, ja yrität uudelleen Bluetoothin kautta. `get bootloader.ver` näyttää,
kumpi levyllä on: OTAFIXilla vastauksessa lukee `OTAFIX`.

Päivityksen jälkeen `ver` näyttää nyt käytössä olevan laiteohjelmiston version.

**ESP32-levyt**, kuten Heltec V3 ja V4:

1. Lataa laitteellesi **yhdistämätön** `.bin`-tiedosto web flasherista:
   se tiedosto, jonka nimessä ei ole sanaa "merged".
2. Kirjoita `start ota`. Toistin avaa Wi-Fi-verkon nimeltä `MeshCore-OTA`
   ja vastaa lähettämällä lataussivunsa osoitteen.
3. Mene Wi-Fi-kantaman sisälle ja yhdistä puhelimesi tai kannettavasi tähän verkkoon. Avaa
   osoite ja lataa tiedosto sivulle.

## Lailliset rajat {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
MeshCoren eurooppalaiset esiasetukset sijaitsevat alikaistalla **869.40-869.65 MHz**. EU:ssa,
Isossa-Britanniassa, Sveitsissä ja Norjassa lyhyen kantaman laitteet saavat käyttää sitä ilman
lupaa näissä rajoissa:

- säteilyteho enintään **500 mW e.r.p.**;
- käyttöaste (duty cycle) enintään **10 %**: enintään 360 sekuntia lähetystä
  tunnissa laitetta kohden. Vaihtoehtoisesti laite voi käyttää kuuntele ennen lähetystä -menettelyä
  ja mukautuvaa taajuusketteryyttä standardin ETSI EN 300 220-2 mukaisesti;
- koko signaalin, enintään 250 kHz leveän, on pysyttävä alikaistan sisällä.

Kaista on jaettu: et saa häiritä luvanvaraisia palveluja, ja muut voivat
häiritä sinua.
Radiossa on oltava CE-merkintä (Isossa-Britanniassa CE tai UKCA).
{{< /callout >}}

Lähteet: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
liite 1, kaista h1.7;
[Komission päätös 2006/771/EY](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123)
ja sen muutokset;
[ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf),
kaista O.

### Teho: e.r.p. ja antennisi {#erp}

Raja koskee *säteilytehoa*, joka mitataan suhteessa yksinkertaiseen dipoliantenniin
(e.r.p.). Antennin vahvistus lasketaan mukaan, kaapelihäviö vähennetään. Valmistajat
ilmoittavat antennin vahvistuksen dBi:nä. Se on 2.15 dB enemmän kuin sama vahvistus dBd:nä
(suhteessa dipoliin). Pidä tämä summa enintään 27 dBm:ssä (500 mW):

> lähetysteho (dBm) + antennin vahvistus (dBi) − kaapelihäviö (dB) − 2.15 ≤ 27

- Levy lähettää 22 dBm 5 dBi:n antenniin 1 dB:n kaapelihäviön kautta:
  22 + 5 − 1 − 2.15 = 23.85 dBm, noin 240 mW e.r.p. Rajan sisällä.
- Levyssä on 30 dBm:n (1 W) vahvistin ja 3 dBi:n antenni:
  30 + 3 − 2.15 = 30.85 dBm, noin 1.2 W e.r.p. Yli rajan. Laske
  lähetystehoa.

`set tx` asettaa LoRa-piirin lähtötehon dBm:inä. SX1262-piiri itse
yltää enintään 22 dBm:iin. Laiteohjelmisto ei tarkista antamaasi lukua. Levyt, joissa on lisävahvistin,
kuten Heltec V4 tai Station G2, lähettävät paljon enemmän kuin
asettamasi luku. Tarkista valmistajan taulukko, ennen kuin asetat arvon, ja
aloita pienestä.

### Käyttöaste {#duty-cycle}

Toistin lähettää kaikille ympärillään, joten se kuluttaa lähetysaikansa nopeammin
kuin companion. MeshCoren käyttöasteen rajoitin on oletuksena 50 %, mikä on
enemmän kuin tällä kaistalla saa. Aseta se 10 %:iin jokaisessa toistimessa:

```text
set dutycycle 10
```

### Taajuuden tarkkuus {#frequency}

EU/UK (Narrow) -kanava, 869.618 MHz ja kaistanleveys 62.5 kHz, ulottuu 869.649 MHz:iin asti. Se on alle 1 kHz alikaistan ylärajan alapuolella. Signaalin on pysyttävä kaistan sisällä kaikissa lämpötiloissa. Siihen tarvitaan lämpötilakompensoitu kide (TCXO). Lähes jokaisessa nykyisessä levyssä on sellainen. Vanhemmat levyt ilman sitä, kuten Heltec V2, ryömivät liian kauas. Ne eivät toimi luotettavasti 62.5 kHz:n kaistanleveydellä.

### Maakohtaiset huomiot {#countries}

- **EU:n jäsenvaltioiden** on asetettava tämä alikaista saataville näillä ehdoilla
  (päätös 2006/771/EY, 3 artikla).
- **Iso-Britannia:** samat rajat, Ofcomin määräyksessä
  [IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices).
- **Sveitsi ja Liechtenstein:** samat rajat, OFCOMin määräyksessä
  [RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09).
- **Norja:** samat rajat,
  [yleisluvista annetussa asetuksessa](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77)
  (fribruksforskriften).

Nämä huomiot eivät ole oikeudellista neuvontaa. Säännöt muuttuvat. Jos olet epävarma, tarkista asia
kansalliselta viranomaiselta.

## Käyttöönoton tarkistuslista {#checklist}

Ennen kuin nostat toistimen paikalleen, käy läpi
[toistimen tarkistuslista](/guides/repeater-checklist/). Siinä on jokainen
tarkistettava asia ja komento, jolla näet sen.
