---
title: Guia de repetidors
lead: Un repetidor col·locat ben alt retransmet els missatges per a tothom del voltant, per tota una població o una vall. Tria un emplaçament, alimenta'l amb energia solar, configura'l i respecta la llei.
description: 'Planifica, alimenta, configura i fes servir legalment un repetidor MeshCore a Europa: emplaçament, càlcul solar, ordres CLI, límits de potència i de cicle de treball a 868 MHz.'
eyebrow: 868 MHz · fins a 500 mW · sense llicència
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'dc269d66'
  seeded: '2026-12-25'
  fields: {title: '4608abcd', lead: 'bc670c65', description: '9e483ce5', eyebrow: '9fd33416'}
  sections: ['a991144a', '53c838fd', 'ede40fa5', '29faa3e7', '53a826f0', 'b9991666', '6011f584', 'b6f31ccc', 'ec903c7d', '4476f476', '92beca03', '17634750', 'cadf6024', 'e9cc6834', '2e6e59ca', 'cc266810']
  blocks: ['154bfe2c', 'ed2b1adf', '432543ee', '4e140e98', '6256f960', 'd0f7543a', '9ef3580f', '945e5c87', 'f10f753e', 'd0ef4c21', '3476aef7', '1bab7bec', 'a0457619', '2b9fab3b', 'b13d1947', 'c2bad16f', '636edc86', 'c2d6bcd1', '1cea1a15', '7f12b175', '98874949', '96d1ebad', 'dbd9fa1f', '0d2b5202', 'ca7fb880', '9958aad3', '73642ab6', 'cca1bbdf', '64ef011d', '797cf601', '8265af24', 'b2b5e54d', 'e57141b3', 'fbe995bb', 'a116fdfc', 'dd084dc7', 'a3836de0', '410efb21', 'f5c0c0ac', 'e7f16724', 'd3af2600', 'efd2aa3c', '1665c889', '2b1d995b', '992bed82', 'e34f0968', '6555ea61', '62eb1543', '002619f6', '061fdd52', '40cff582', 'bdc66db0', 'b59f248c', '7184bd63', 'de5a24f9', '351f01e0', '48c7422f', '9d3c0836', '50af0550', 'dd7c556b', '240126df', 'bba068a3', '81a475b8', 'a53e42b5', '36ff1db4', 'e4ca8602', 'e4594afd', '3b24b8e9', '58330858', '68f2966e', 'd7418228', '23536e60', 'cbc5c2d1', '2ea02ba9', '92540256', '6e21f681', 'a8c12311', '3382ae7f', 'cdeafb0f', '7cf2bc81']
---

Els repetidors sostenen la malla. Els companions, les ràdios des d'on envies missatges, no reenvien missatges, així que sense repetidors només arribes a la gent que tens a l'abast directe. Un repetidor ben situat amplia la malla per a tothom del voltant. Aquesta guia es basa en el firmware 1.19.0 de MeshCore.

Abans de començar, parla amb el teu [grup local](/community/). El grup sap on
falta cobertura, [quin preset es fa servir a la teva zona](/guides/settings/) i com es posa nom als repetidors. Mira els
[mapes de cobertura](/map/) per trobar repetidors a prop teu, i saluda als
[canals](/guides/channels/) públics o locals.

## El necessites? {#need}

Un repetidor reenvia cada missatge d'inundació que sent. Tots els repetidors a l'abast comparteixen el mateix temps d'emissió. On la malla ja t'arriba, un repetidor més afegeix trànsit, no cobertura. Pot ser que en tinguis prou amb un companion col·locat en un lloc alt, a la finestra de les golfes o al balcó.

Més repetidors en un mateix lloc no es reparteixen la feina. Cada repetidor que sent un
missatge el torna a enviar, després d'una breu espera aleatòria. Amb 5 repetidors
a l'abast l'un de l'altre, un missatge surt 6 vegades, i cada repetidor hi gasta
el seu propi [cicle de treball](#duty-cycle). Un sisè repetidor allà no fa passar
cap missatge més; només afegeix una setena transmissió. Els repetidors afegeixen
capacitat només on transporten missatges diferents: on no es poden sentir entre ells, o
en [regions](/guides/settings/#traffic) diferents. A
[hub and spoke](/guides/hub-and-spoke/) trobaràs per què una xarxa troncal
separada amb cel·les al voltant encara no ho resol.

Instal·la un repetidor on falti cobertura:

- els [mapes de cobertura](/map/) no mostren cap repetidor a prop teu, o només
  n'hi ha que el teu companion no capta;
- el teu grup local diu que la zona en necessita un.

Un mapa mostra on hi ha repetidors, no si el teu companion hi arriba.
Comprova-ho abans de decidir:

- **Descobreix nodes propers.** Aquesta eina de l'app de MeshCore demana als
  repetidors a l'abast directe que responguin, i mostra com de bé et sent cadascun.
  El teu companion necessita el firmware 1.10.0 o posterior.
- **Fes una volta.** Porta el teu companion per la zona, fes ping als
  repetidors i envia missatges de prova. On deixen d'arribar, falta cobertura.
- **Segueix un missatge de prova.** Envia un missatge en un canal i busca'l en
  un [analitzador](/map/). Mostra quins repetidors l'han reenviat.

En una zona amb molta activitat, el teu repetidor en sent molts d'altres. Llavors pot bastar una
[potència d'emissió](#erp) més baixa, i així el teu repetidor no afegeix trànsit lluny d'on ets.

## Tria un emplaçament {#site}

L'alçada val més que la potència. A 868 MHz, LoRa arriba més lluny amb una línia de
visió lliure. Els turons, els edificis i els arbres densos et fan perdre molt més abast
del que recuperes amb uns quants mil·liwatts de més.

- **Puja amunt.** Un terrat, un pal, un edifici alt o un turó cobreixen
  molt més que l'ampit d'una finestra. Fins i tot uns quants metres per sobre
  dels terrats del voltant ajuden. Per veure'n exemples, mira els
  [emplaçaments que fa servir DTIS](https://www.dtis.io/locaties) als Països Baixos:
  30 repetidors, entre 10 i 208 m d'alçada. A Drenthe, hi ha un repetidor a la
  [torre de televisió de Hoogersmilde](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/).
- **Deixa l'antena lliure.** Munta-la per sobre de les vores del terrat, lluny
  del metall, dels canalons i d'altres antenes.
- **Comprova la visibilitat.** Eines com [HeyWhatsThat](https://www.heywhatsthat.com/)
  mostren què es veu des d'un lloc. L'app de MeshCore
  [calcula fins on arribaria un repetidor situat allà](#check-site).
- **Deixa espai lliure.** Una ruta de ràdio necessita espai lliure al voltant de
  la línia directa, no només la mateixa línia. A 868 MHz, aquest espai és d'uns
  20 m al voltant del centre d'una ruta de 5 km. En una de 20 km és d'uns 40 m.
- **Demana permís.** Aconsegueix el consentiment del propietari per al terrat o
  el pal, i acorda amb ell com accediràs al repetidor per fer-ne el manteniment. Envia-li
  [Un repetidor al teu edifici](/guides/host-a-repeater/). Respon els seus
  dubtes i inclou un acord breu per signar.

### Comprova un emplaçament a l'app {#check-site}

A partir de la versió 1.33, l'app de MeshCore té aquestes eines al menú, a
**Tools**. Funcionen sense cap ràdio connectada.

- **Line of Sight** dibuixa el terreny entre 2 punts i l'espai que el
  senyal necessita per sobre. Mantén premuts 2 punts al mapa, o toca repetidors.
- **Antenna Coverage** mostra al mapa fins on arriba una antena situada en 1 punt.
  Mantén premut un punt o toca un repetidor. Afegeix més punts per comparar emplaçaments.

En un ordinador, tria **Add Point** al menú de l'eina i escriu les coordenades.

Totes dues eines parteixen de l'antena del teu emplaçament a 5 m, així que
indica l'alçada que prevegis a la configuració de l'eina. Antenna Coverage parteix
d'una antena receptora a 1 m. Sense cap ràdio connectada, Line of Sight parteix de
915 MHz: indica a la seva configuració la freqüència del teu [preset](/guides/settings/).

Les eines calculen a partir de dades d'alçada i no proven la teva ràdio. Comprova tu mateix els arbres i els edificis nous. Després porta un companion al lloc i mira quins repetidors capta.

Una [mesura feta a Bonn](https://github.com/mclab-hbrs/lora-bonn) mostra per què.
Uns sensors en camions de les escombraries van enviar missatges LoRa a 9 receptors situats en terrats durant
230 dies. A la mateixa distància, el senyal sovint era deu vegades més fort o més feble d'un
carrer a l'altre. Un càlcul amb dades d'alçada detallades no el preveia millor
que una fórmula senzilla. La majoria de missatges arribaven des d'uns 3 km, i el
més llunyà des de 13 km, amb paràmetres de LoRaWAN en lloc dels de MeshCore.

![Line of Sight a l'app de MeshCore: el terreny entre 2 punts i l'espai que el senyal necessita per sobre](/media/guides/line-of-sight.webp)

![Antenna Coverage a l'app de MeshCore: la zona que pot abastar una antena dalt d'un turó, en un mapa](/media/guides/antenna-coverage.webp)

## Maquinari {#hardware}

- **Placa.** Tria una placa nRF52 de baix consum, com la
  [Heltec T114](/devices/), la RAK WisBlock o el SenseCAP Solar Node. Les plaques ESP32
  consumeixen més (la pàgina de dispositius les marca com a High). Per això costa
  alimentar-les amb energia solar.
- **Antena.** Fes servir una antena pensada per a 868 MHz, muntada en vertical. La
  [guia d'antenes](/guides/antenna/) explica els tipus, els connectors, el cable i
  el muntatge. El guany de l'antena compta dins del límit legal de potència. Consulta
  [Límits legals](#legal).
- **Cable.** Fes servir un cable coaxial curt, o bé cable de baixes pèrdues. A 868 MHz,
  uns quants metres de cable prim et poden fer perdre la meitat de la potència.
- **Caixa.** Una caixa estanca (IP65 o superior) amb un premsaestopes, un forat de
  ventilació o de drenatge contra la condensació, i un color clar o una protecció solar.
  Les bateries pateixen amb la calor i no es poden carregar per sota de zero graus.
- **Llamps.** Una antena en una teulada és un blanc per als llamps. Segueix les normes locals
  de presa de terra, o munta-la on un llamp no pugui arribar al cablejat de l'edifici.

**Mira muntatges complets.** La comunitat txeca recull
[muntatges de repetidors](https://meshcore.cz/en:hardware:stavby) amb les peces,
els preus i una valoració del risc d'incendi. Són exemples, i la wiki no els ha
comprovat. Les bateries es poden incendiar: munta'n un tu mateix només si
entens d'electrònica.

## Alimentació i càlcul solar {#power}

Un repetidor solar ha d'aguantar les setmanes més fosques de l'hivern. Primer activa l'estalvi d'energia: després de `powersaving on`, el repetidor dorm entre paquets. Funciona en plaques nRF52 i en plaques ESP32 amb un firmware sense pont. Després dimensiona la bateria i el panell:

1. **Mesura el consum.** Connecta el repetidor ja configurat a un mesurador de potència USB
   durant un dia. Llegeix l'energia consumida en watts hora (Wh). El trànsit de
   la teva zona fa variar aquesta xifra, així que mesura-la al lloc si pots.
2. **Afegeix una reserva.** Preveu una capacitat de bateria per a almenys 5 a 7 dies
   sense sol útil.
3. **Esbrina quant sol tens a l'hivern.** L'eina gratuïta
   [PVGIS](https://re.jrc.ec.europa.eu/pvg_tools/en/) de la UE mostra, per a qualsevol
   lloc, quanta energia produeix un panell cada mes. Agafa el mes amb
   menys sol.
4. **Dimensiona el panell.** El panell ha de compensar el consum de cada dia del pitjor
   mes, amb marge per a les pèrdues de càrrega.

Un exemple de càlcul, amb xifres suposades: un repetidor que consumeix 1 Wh al dia
necessita una bateria d'almenys 7 Wh per tenir una setmana de reserva, uns 2 Ah de
capacitat útil a 3.7 V. Si PVGIS indica que un panell d'1 W al teu emplaçament dona
0.5 Wh al dia al desembre, necessites un panell d'almenys 2 W, i amb un de 3 a 5 W
tens marge per als núvols, la neu i l'envelliment.

### Inclina el panell {#panel}

El sol d'hivern es manté baix, així que un panell col·locat pla capta poca llum. Orienta'l
al sud i inclina'l entre 60 i 70°. La neu també en rellisca abans.

Això és el que dona cada watt de panell en un dia mitjà de desembre:

| Lloc | Pla | Inclinat a 60° |
| --- | --- | --- |
| Roma | 1,34 Wh | 3,13 Wh |
| Munic | 0,71 Wh | 1,85 Wh |
| Amsterdam | 0,37 Wh | 1,08 Wh |
| Estocolm | 0,08 Wh | 0,54 Wh |
| Trondheim | 0,01 Wh | 0,08 Wh |
| Tromsø | 0 Wh | 0 Wh |

Calculat amb PVGIS 5.2 per a un panell orientat al sud, amb un 14% de pèrdues. Els arbres,
els edificis i la neu redueixen aquestes xifres. Darrera comprovació: 3 de desembre de 2026.

**A l'extrem nord**, el sol no manté un repetidor en marxa durant l'hivern. A prop de
Tromsø no dona res al desembre ni al gener, sigui quin sigui l'angle. Tria un lloc
amb corrent de la xarxa, o compta que el repetidor s'aturarà fins que torni el sol.

### Adapta el panell a la placa {#panel-voltage}

Un excés de volts pot fer malbé l'entrada solar d'una placa. Comprova el límit de la teva placa
abans de comprar un panell:

- La placa base RAK19007 admet
  [5,5 V com a màxim](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/).
- Per a la Heltec T114, Heltec recomana
  [un panell d'uns 5 V](https://heltec.org/project/mesh-node-t114/).
- La Heltec MeshSolar necessita un panell
  [de 18 a 24 V](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf).

Un panell de 12 V necessita un carregador pensat per a aquest panell, col·locat entre el panell i la bateria.

## Configura'l {#config}

**Flasheja'l.** Fes servir el [flasher](/firmware/flasher/) i tria **Repetidor** com a rol de la teva placa. Mira [Comença](/get-started/#flash) per als passos del flasheig.

**Configura'l per USB.** Mentre el repetidor encara és connectat a l'ordinador, obre la [consola sèrie](/firmware/console/) d'aquest lloc o [config.meshcore.io](https://config.meshcore.io). També pots fer servir qualsevol terminal sèrie a 115200 bauds. Les ordres més importants:

| Què | Ordre |
|---|---|
| Canvia la contrasenya d'administrador | `password <new password>` |
| Contrasenya per als convidats, que poden llegir-ne l'estat | `set guest.password <password>` |
| Contrasenya per llegir-ne també els sensors, des de la 1.19 | `set ro.password <password>` |
| Posa-li nom | `set name <name>` |
| Preset de ràdio: freqüència, amplada de banda, SF, CR (reinicia perquè s'apliqui) | `set radio <freq>,<bw>,<sf>,<cr>` |
| Límit del cicle de treball, en percentatge | `set dutycycle 10` |
| Potència d'emissió del xip de ràdio, en dBm | `set tx <dBm>` |
| Posició, perquè surti als mapes | `set lat <degrees>` i `set lon <degrees>` |
| Dades de contacte per a altres operadors | `set owner.info <text>` |
| Hores entre anuncis d'inundació, els que sent tota la malla | `set flood.advert.interval <hours>` |
| Anuncia'l ara | `advert` |
| Reinicia | `reboot` |

La contrasenya d'administrador per defecte és `password`, i qui hi entri amb aquesta contrasenya
es converteix en administrador. Canvia-la abans que el repetidor comenci a emetre.

La contrasenya de convidat és buida d'entrada. Així, qualsevol pot entrar com a convidat sense
contrasenya i consultar l'estat del repetidor i els seus veïns. Cada consulta genera
trànsit a la malla. Posa una contrasenya de convidat i dona-la a qui la
necessiti.

Des de la 1.19, un repetidor també pot tenir una contrasenya de només lectura. Qui hi entra amb aquesta contrasenya també llegeix els sensors del repetidor, i no canvia res. D'entrada és buida, i llavors ningú no la pot fer servir. Les 3 contrasenyes han de ser diferents entre si.

**Fes pocs anuncis.** Un repetidor encamina sense anuncis. Els seus anuncis només
el posen a les llistes de contactes d'altres persones. Un anunci d'inundació s'escampa com un primer
missatge: cada repetidor que el capta el torna a enviar, fins a 8 salts per defecte.
Un repetidor n'envia un cada 47 hores per defecte. Desactiva'l amb
`set flood.advert.interval 0`, tret que el teu [grup local](/community/) te'l demani.
Si el mantens, 168 hores és l'interval més llarg. Un anunci de zero salts
només arriba als nodes dins de l'abast directe i costa una sola emissió. Un repetidor nou
n'envia un cada 2 minuts fins que desis algun paràmetre. Si els vols mantenir,
configura `advert.interval` entre 60 i 240 minuts.

**Tria un nom.** Posa-li nom com ho fa el teu grup local amb els seus repetidors.
Si no tens grup, posa-hi el país, el lloc i un nom curt, com ara
`DE-63477-MUF1`. Així els altres operadors veuen on és el repetidor. Un nom
admet fins a 31 bytes, i en un anunci que també porta una posició n'hi caben 23.

**Fes servir el preset de la teva zona.** [Paràmetres recomanats](/guides/settings/) dona els valors de `set radio` per país. Amb altres valors el teu repetidor no sent la malla. Per a EU/UK (Narrow) l'ordre és `set radio 869.618,62.5,8,8`.

**Posa el rellotge en hora.** Sense un mòdul de rellotge (RTC), un repetidor perd l'hora a
cada tall de corrent i torna a començar des del maig de 2024. Mentre funciona, el
rellotge també es desvia: s'avança o s'endarrereix cada cop més. Per això, posa'l en hora
de tant en tant: connecta-t'hi en remot des de l'app i fes servir `clock sync`, o posa l'hora
per USB. Amb un mòdul RTC poques vegades caldrà fer-ho: manté l'hora durant els talls de
corrent i es desvia molt menys. El firmware detecta tot sol un mòdul DS3231, RV3028,
PCF8563 o RX8130.

**Una placa amb GPS** te les configura totes dues. Després de `gps on`, el repetidor agafa l'hora del GPS cada 30 minuts, i `gps setloc` copia la seva posició a `lat` i `lon`. El GPS consumeix energia tot el temps que està encès. Amb alimentació solar, executa `gps setloc` un cop a l'emplaçament i apaga'l amb `gps off`. Llavors el rellotge torna a necessitar `clock sync`. Des de la 1.19, `gps period 1h` desperta el GPS un cop per hora en lloc de mantenir-lo encès.

**Gestiona'l a distància.** Quan ja és a la malla, entra des de l'app de MeshCore
amb la contrasenya d'administrador. Allà en consultes l'estat i fas servir les mateixes ordres
per ràdio. Algunes ordres només funcionen per USB, com ara `set freq` i el
restabliment de fàbrica `erase`.

**Conserva'n la identitat.** Abans d'un esborrat, escriu `get prv.key` per USB i desa
en un lloc segur la clau privada que apareix. Després de l'esborrat, amb `set prv.key <key>`
i un `reboot` el repetidor recupera la identitat d'abans, i així els nodes que el coneixen
el troben amb el mateix prefix.

Tens la llista completa d'ordres a la
[referència CLI de MeshCore](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).

## Actualitza'l sense fil {#update}

Quan el repetidor ja és a dalt, l'actualitzes des de terra. Entra des de l'app de
MeshCore amb la contrasenya d'administrador, obre'n la línia d'ordres i escriu
`start ota`. A continuació tens els passos per a les plaques nRF52 i ESP32. Qualsevol altra placa respon `Error`:
actualitza-la per USB.

**Plaques nRF52**, com ara RAK, Heltec T114, Seeed XIAO i SenseCAP Solar:

1. Baixa el **ZIP** del firmware nou per a la teva placa des del
   [flasher web](https://flasher.meshcore.io).
2. Escriu `start ota`. El repetidor respon `OK` i apareix per Bluetooth
   com a `<board>_OTA`, per exemple `RAK4631_OTA`.
3. Obre l'app nRF Device Firmware Update al mòbil, tria el ZIP i
   el repetidor, i puja el fitxer. Triga uns quants minuts.

Instal·la el [bootloader OTAFIX](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX)
en una placa nRF52 abans de pujar-la. Amb el bootloader de fàbrica, una
actualització fallida només es pot reparar per USB. Amb OTAFIX, la placa torna al
mode d'actualització, i ho tornes a provar per Bluetooth. `get bootloader.ver` mostra
quin bootloader té una placa: amb OTAFIX, la resposta conté `OTAFIX`.

Després d'una actualització, `ver` mostra la versió del firmware que s'executa ara.

**Plaques ESP32**, com ara la Heltec V3 i la V4:

1. Baixa de l'eina web per flashejar el fitxer `.bin` **no fusionat** de la teva placa:
   el fitxer que no porta "merged" al nom.
2. Escriu `start ota`. El repetidor obre una xarxa WiFi anomenada `MeshCore-OTA`
   i respon amb l'adreça de la seva pàgina de càrrega.
3. Dins l'abast de la WiFi, connecta el mòbil o el portàtil a aquesta xarxa, obre
   l'adreça i puja el fitxer.

## Límits legals {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
Els presets europeus de MeshCore són a la subbanda **869.40-869.65 MHz**. A la
UE, el Regne Unit, Suïssa i Noruega, els dispositius de curt abast la poden fer servir sense
llicència, dins d'aquests límits:

- com a màxim **500 mW e.r.p.** de potència radiada;
- com a màxim un **10% de cicle de treball**: no més de 360 segons de transmissió en
  qualsevol hora, per dispositiu. Com a alternativa, un dispositiu pot fer servir listen-before-talk
  amb adaptive frequency agility, tal com es defineix a ETSI EN 300 220-2;
- tot el senyal, de 250 kHz d'amplada com a màxim, ha de quedar dins de la subbanda.

La banda és compartida: no pots causar interferències a serveis amb llicència, i altres
te'n poden causar a tu.
La ràdio ha de portar el marcatge CE (a la Gran Bretanya, CE o UKCA).
{{< /callout >}}

Fonts: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
annex 1, banda h1.7;
[Decisió 2006/771/CE de la Comissió](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123)
i les seves modificacions;
[ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf),
banda O.

### Potència: e.r.p. i la teva antena {#erp}

El límit s'aplica a la potència *radiada*, mesurada respecte a una antena dipol
simple (e.r.p.). El guany de l'antena hi suma i la pèrdua del cable hi resta. Els fabricants indiquen
el guany de l'antena en dBi, que és 2.15 dB més que el mateix guany en dBd
(relatiu a un dipol). Mantén aquesta suma a 27 dBm (500 mW) o per sota:

> potència de transmissió (dBm) + guany de l'antena (dBi) − pèrdua del cable (dB) − 2.15 ≤ 27

- Una placa que transmet 22 dBm a una antena de 5 dBi amb 1 dB de pèrdua de cable:
  22 + 5 − 1 − 2.15 = 23.85 dBm, uns 240 mW e.r.p. Dins del límit.
- Una placa amb un amplificador de 30 dBm (1 W) i una antena de 3 dBi:
  30 + 3 − 2.15 = 30.85 dBm, uns 1.2 W e.r.p. Per sobre del límit: abaixa la
  potència de transmissió.

`set tx` fixa la sortida del xip LoRa, en dBm. El xip SX1262 arriba com a màxim
a 22 dBm. El firmware no comprova el número que hi poses. Les plaques amb un
amplificador addicional, com la Heltec V4 o la Station G2, transmeten molt més del
número que hi poses. Consulta la taula del fabricant abans de posar-lo, i
comença amb un valor baix.

### Cicle de treball {#duty-cycle}

Un repetidor transmet per a tothom del voltant, i per això gasta el temps d'emissió més de pressa
que un companion. El limitador del cicle de treball de MeshCore és del 50% per defecte, per sobre
del que permet aquesta banda. Posa'l al 10% a cada repetidor:

```text
set dutycycle 10
```

### Precisió de la freqüència {#frequency}

El canal EU/UK (Narrow), 869.618 MHz amb 62.5 kHz d'amplada de banda, arriba fins
a 869.649 MHz: menys d'1 kHz per sota del límit superior de la subbanda. El senyal
ha de quedar dins de la banda a qualsevol temperatura. Per aconseguir-ho cal un
cristall compensat en temperatura (TCXO). Gairebé totes les plaques actuals en porten un. Les
plaques antigues que no en tenen, com la Heltec V2, es desvien massa per funcionar de manera fiable
a 62.5 kHz.

### Notes per països {#countries}

- **Els estats membres de la UE** han d'oferir aquesta subbanda en aquestes condicions
  (Decisió 2006/771/CE, article 3).
- **Regne Unit:** els mateixos límits, a la norma
  [IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices) d'Ofcom.
- **Suïssa i Liechtenstein:** els mateixos límits, a la norma
  [RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09) d'OFCOM.
- **Noruega:** els mateixos límits, al
  [reglament d'autoritzacions generals](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77)
  (fribruksforskriften).

Aquestes notes no són assessorament legal. Les normes canvien. Si tens dubtes, consulta
el regulador del teu país.

## Llista de comprovació per a la instal·lació {#checklist}

Abans d'instal·lar el repetidor, repassa la
[llista de comprovació del repetidor](/guides/repeater-checklist/). Hi trobaràs cada punt que cal
comprovar, amb l'ordre que el mostra.
