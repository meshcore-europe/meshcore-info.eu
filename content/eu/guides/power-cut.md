---
title: Elektrizitatea egunetan zehar joaten denean
lead: MeshCore-k ez du internetik ez sare elektrikorik behar, baina argindarra joan aurretik konfiguratzen baduzu bakarrik. Zer prestatu orain, eta nola erabili mesh sarea argindarrik ez dagoen bitartean.
description: 'Prestatu MeshCore argindar-etenaldi luze baterako: kargatu eta probatu zure companion-a, ezagutu zure tokiko taldearen kanala, mantendu zure errepikagailua bateriarekin edo eguzkiarekin martxan, eta bidali gutxiago argindarrik ez dagoen bitartean.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4600a45'
  seeded: '2026-12-18'
  fields: {title: 'd0928dc1', lead: 'c2cd8f40', description: '69fbf406'}
  sections: ['1aeff80d', 'c0199dfb', '420b03c9', 'b1c1ebc7', 'ef224612']
  blocks: ['adb0f29e', 'bed6b0c8', 'c9437770', 'c958a61a', 'f25705d0', '390e3cb9', 'c181d419', 'bd673703', '1e1539fa', 'c0c80516', 'df5bb7e6', '5f9ed6c5']
---

Bateriaz dabiltzan companion batek eta errepikagailu batek mezuak helarazten jarraitzen dute
argindarrik eta internetik ez dagoenean. Horrek aldez aurretik dena prestatu baduzu bakarrik
funtzionatzen du. Argindar-etenaldi batean ezin duzu aplikaziorik deskargatu, kanalik bilatu edo plakarik
erosi. Orri hau MeshCore firmwarearen 1.19.0 bertsioan oinarritzen da.

{{< callout type="warning" >}}
MeshCore ez da larrialdi-zerbitzu bat. Arriskuan bazaude, deitu 112ra. Inork ez daki
zure inguruko mesh sareak krisi batean mezu bat eramango ote duen: zure inguruko
errepikagailuen, haien baterien eta trafikoaren araberakoa da.
{{< /callout >}}

## Argindarra joan aurretik {#before}

- **Konfiguratu zure companion orain.** Companion bat mezuak bidaltzeko erabiltzen duzun nodoa da,
  zure telefonoarekin parekatuta. MeshCore aplikazioa Bluetooth bidez komunikatzen da harekin,
  internetik gabe. Instalatu firmwarea, parekatu eta ezarri zure inguruko
  [preset](/guides/settings/)-a gaur.
- **Gorde zure kontaktuak eta kanalak.** Gehitu harremanetan jarri nahi duzun jendea
  kontaktu gisa, eta sartu zure inguruko kanaletan. Argindarra joaten denean, ez dago
  webgunerik haiek bilatzeko.
- **Adostu kanal bat zure etxekoekin.** Aukeratu kanal bat eta hura begiratzeko ordu bat,
  adibidez ordu oro, puntuan. Idatzi paper batean.
- **Ezagutu zure inguruko taldea.** Zure [inguruko taldeak](/community/) badaki zein
  errepikagailuk duten bateria, eta baliteke horretarako kanal bat izatea. Galdetu orain.
- **Kargatu eta eduki kargatuta.** Eduki power bank bat zure telefonorako eta zure
  companionerako, eta kargatu biak hilero. Begiratu zenbat irauten duen zure companionak
  karga bakar batekin.
- **Probatu.** Hilean behin, bidali mezu bat kale batzuk harago dagoen norbaiti.
  Horrela, behar izan aurretik jakingo duzu badabilela.

## Zure errepikagailua {#repeater}

Errepikagailu batek mezuak guztientzat birbidaltzen ditu. Sare elektrikotik elikatzen bada,
argindarra joaten denean gelditu egiten da. Martxan mantentzeko:

- **Jarri bateria bat.** Aurreikusi gutxienez 5 eta 7 egun eguzkirik gabe.
  [Errepikagailuen gidak](/repeater-guide/#power) karga nola neurtu erakusten du,
  eta bateria eta panela nola dimentsionatu.
- **Aktibatu energia-aurrezpena.** `powersaving on` aginduarekin, errepikagailuak
  lo egiten du paketeen artean.
- **Prestatu erlojua argindar-etenetarako.** Erloju-modulurik gabeko errepikagailuak
  ordua galtzen du argindarra joaten den bakoitzean. `clock sync` aginduarekin, zure
  telefonotik ezartzen duzu berriro ordua.

## Argindarra joan bitartean {#during}

- **Bidali gutxiago.** Zure mezua entzuten duen errepikagailu orok berriro bidaltzen du, eta
  guztiek emisio-denbora bera partekatzen dute. Idatzi mezu laburrak, eta ez errepikatu
  oraindik erantzunik jaso ez duen mezurik.
- **Gelditu zure eskualdean.** Bidali idazten diezun jendearengana iristen den
  [eskualde](/guides/settings/#traffic) txikienera.
- **Aurreztu bateriak.** Jaitsi telefonoaren pantailaren distira, eta begiratu
  mesh sarea adostutako orduetan, egun osoan begiratu beharrean.
- **Espero izan hutsuneak.** [Estaldura-mapek](/map/) eta analizatzaileek internet behar dute,
  beraz, gelditu egiten dira. Bateria agortzen zaion errepikagailua mesh saretik ateratzen da,
  eta orduan mezuek beste bide bat har dezakete, edo baliteke ez iristea.

## Zer gehiago behar duzun {#else}

MeshCore-k testu-mezu laburrak eramaten ditu. Ez da albisteak entzuteko
irratiaren ordezkoa, ezta larrialdi-zerbitzuetara deitzeko telefono-linearena ere.
Zure gobernuak esaten dizu etxean beste zer eduki behar duzun, adibidez
Herbehereetan [Denk vooruit](https://www.denkvooruit.nl) eta
Alemanian [BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html).

Europako Batzordearen 2026ko azaroko
[biztanleriaren prestakuntzari buruzko jarraibideek](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness)
iradokitzen dute etxeko planean jasotzea nola jarriko zaren harremanetan familiarekin
eta lagunekin sare mugikorrek huts egiten dutenean. Mesh sarea aukera bat izan daiteke,
etxetik probatu ondoren. Jarraibideek ez dute mesh irratirik aipatzen.
