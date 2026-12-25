---
title: Guía del repetidor
lead: Un repetidor colocado en alto reenvía los mensajes de todos los que tiene alrededor, en todo un pueblo o un valle. Elige un emplazamiento, aliméntalo con energía solar, configúralo y respeta la ley.
description: 'Planifica, alimenta, configura y opera legalmente un repetidor MeshCore en Europa: elección del emplazamiento, dimensionado solar, ajustes por CLI, límites de potencia y de ciclo de trabajo en 868 MHz.'
eyebrow: 868 MHz · hasta 500 mW · sin licencia
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'dc269d66'
  seeded: '2026-12-25'
  fields: {title: '4608abcd', lead: 'bc670c65', description: '9e483ce5', eyebrow: '9fd33416'}
  sections: ['a991144a', '53c838fd', 'ede40fa5', '29faa3e7', '53a826f0', 'b9991666', '6011f584', 'b6f31ccc', 'ec903c7d', '4476f476', '92beca03', '17634750', 'cadf6024', 'e9cc6834', '2e6e59ca', 'cc266810']
  blocks: ['154bfe2c', 'ed2b1adf', '432543ee', '4e140e98', '6256f960', 'd0f7543a', '9ef3580f', '945e5c87', 'f10f753e', 'd0ef4c21', '3476aef7', '1bab7bec', 'a0457619', '2b9fab3b', 'b13d1947', 'c2bad16f', '636edc86', 'c2d6bcd1', '1cea1a15', '7f12b175', '98874949', '96d1ebad', 'dbd9fa1f', '0d2b5202', 'ca7fb880', '9958aad3', '73642ab6', 'cca1bbdf', '64ef011d', '797cf601', '8265af24', 'b2b5e54d', 'e57141b3', 'fbe995bb', 'a116fdfc', 'dd084dc7', 'a3836de0', '410efb21', 'f5c0c0ac', 'e7f16724', 'd3af2600', 'efd2aa3c', '1665c889', '2b1d995b', '992bed82', 'e34f0968', '6555ea61', '62eb1543', '002619f6', '061fdd52', '40cff582', 'bdc66db0', 'b59f248c', '7184bd63', 'de5a24f9', '351f01e0', '48c7422f', '9d3c0836', '50af0550', 'dd7c556b', '240126df', 'bba068a3', '81a475b8', 'a53e42b5', '36ff1db4', 'e4ca8602', 'e4594afd', '3b24b8e9', '58330858', '68f2966e', 'd7418228', '23536e60', 'cbc5c2d1', '2ea02ba9', '92540256', '6e21f681', 'a8c12311', '3382ae7f', 'cdeafb0f', '7cf2bc81']
---

Los repetidores sostienen la malla. Los companions, las radios desde las que envías mensajes, no
reenvían mensajes, así que sin
repetidores solo llegas a las personas que tienes a alcance directo. Un repetidor bien
situado amplía la malla para todos los que tiene alrededor. Esta guía se basa en el firmware
de MeshCore 1.19.0.

Antes de empezar, habla con tu [grupo local](/community/). Saben dónde
falta cobertura, qué [preset usa tu zona](/guides/settings/) y cómo se nombran los repetidores. Consulta los
[mapas de cobertura](/map/) para ver los repetidores cercanos y saluda en los [canales](/guides/channels/)
públicos o locales.

## ¿Lo necesitas? {#need}

Un repetidor reenvía cada mensaje de inundación que oye, y todos los repetidores
dentro de alcance comparten el mismo tiempo de emisión. Donde la malla ya te llega, un
repetidor más añade tráfico, no cobertura. Un companion colocado en alto, en la
ventana de una buhardilla o en un balcón, puede bastarte.

Más repetidores en un mismo sitio no se reparten el trabajo. Cada uno que oye un
mensaje lo reenvía tras una breve espera aleatoria. Con 5 repetidores que se
alcanzan entre sí, un mensaje sale 6 veces, y cada repetidor gasta en él
su propio [ciclo de trabajo](#duty-cycle). Un sexto repetidor en ese lugar no deja pasar
ningún mensaje más; solo añade una séptima transmisión. Los repetidores solo añaden
capacidad donde transportan mensajes distintos: donde no se oyen entre
sí, o en [regiones](/guides/settings/#traffic) distintas. En
[hub and spoke](/guides/hub-and-spoke/) se explica por qué una red troncal aparte con celdas alrededor
todavía no lo resuelve.

Instala un repetidor donde falte cobertura:

- los [mapas de cobertura](/map/) no muestran ningún repetidor cerca de ti, o solo algunos que tu
  companion no oye;
- tu grupo local dice que la zona lo necesita.

Un mapa muestra dónde están los repetidores, no si tu companion los alcanza.
Compruébalo antes de decidir:

- **Descubre los nodos cercanos.** Esta herramienta de la app de MeshCore pide a los
  repetidores que tienes a alcance directo que respondan, y muestra lo bien que te oye cada uno.
  Tu companion necesita el firmware 1.10.0 o posterior.
- **Da una vuelta.** Lleva tu companion por la zona, haz ping a los
  repetidores y envía mensajes de prueba. Donde dejan de llegar,
  falta cobertura.
- **Sigue un mensaje de prueba.** Envía un mensaje en un canal y búscalo en
  un [analizador](/map/). Ahí ves qué repetidores lo reenviaron.

En una zona concurrida, tu repetidor oye a muchos otros. En ese caso puede bastar una
[potencia de transmisión](#erp) más baja, y así evitas que tu repetidor
añada tráfico en zonas lejanas.

## Elige un emplazamiento {#site}

La altura gana a la potencia. LoRa en 868 MHz llega más lejos con una línea de
visión despejada. Las colinas, los edificios y los árboles densos restan mucho más alcance
del que recuperan unos pocos milivatios extra.

- **Busca altura.** Un tejado, un mástil, un edificio alto o una colina cubren mucho más
  que el alféizar de una ventana. Ya ayudan unos pocos metros por encima de los tejados vecinos.
  Tienes ejemplos en los [emplazamientos que usa DTIS](https://www.dtis.io/locaties) en
  los Países Bajos: 30 repetidores, a entre 10 y 208 m de altura. En Drenthe hay un repetidor
  en la [torre de TV de Hoogersmilde](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/).
- **Deja la antena despejada.** Colócala por encima de los bordes del tejado, lejos de
  metal, canalones y otras antenas.
- **Comprueba qué se ve.** Herramientas como [HeyWhatsThat](https://www.heywhatsthat.com/)
  muestran lo que se ve desde un lugar. La app de MeshCore
  [calcula hasta dónde llega un repetidor situado ahí](#check-site).
- **Deja espacio libre.** Una ruta de radio necesita espacio libre alrededor de la línea directa,
  no solo la propia línea. En 868 MHz ese espacio es de unos 20 m alrededor del
  centro de una ruta de 5 km. En una de 20 km es de unos 40 m.
- **Pide permiso.** Consigue el consentimiento del propietario del tejado o el mástil, y acuerda
  con él cómo accederás al repetidor para el mantenimiento. Envíale
  [Un repetidor en tu edificio](/guides/host-a-repeater/). Responde a sus
  preguntas e incluye un acuerdo breve para firmar.

### Comprueba un emplazamiento en la app {#check-site}

La app de MeshCore, a partir de la versión 1.33, incluye estas herramientas en
su menú, en **Tools**. Funcionan sin ninguna radio conectada.

- **Line of Sight** dibuja el terreno entre 2 puntos y el espacio que la
  señal necesita por encima. Mantén pulsados 2 puntos en el mapa o toca repetidores.
- **Antenna Coverage** muestra en el mapa lo que puede alcanzar una antena situada en 1 punto.
  Mantén pulsado un punto o toca un repetidor. Añade más puntos para comparar emplazamientos.

En un ordenador, elige **Add Point** en el menú de la herramienta y escribe las coordenadas.

Ambas herramientas usan por defecto una antena en tu emplazamiento a 5 m, así que indica en los ajustes de la herramienta la altura que tienes prevista. Antenna Coverage usa por defecto una antena receptora a 1 m. Si no tienes ninguna radio conectada, Line of Sight usa por defecto 915 MHz: indica en sus ajustes la frecuencia de tu [preajuste](/guides/settings/).

Las herramientas calculan a partir de datos de elevación y no prueban tu radio. Comprueba tú mismo los árboles y los edificios nuevos. Después lleva un companion al lugar y mira qué repetidores oye.

Una [medición en Bonn](https://github.com/mclab-hbrs/lora-bonn) muestra por qué.
Unos sensores en camiones de basura enviaron mensajes LoRa a 9 receptores en tejados durante
230 días. A la misma distancia, la señal cambiaba a menudo diez veces de una
calle a la siguiente. Un cálculo con datos detallados de altura no la predijo
mejor que una fórmula sencilla. La mayoría de los mensajes llegaron desde unos 3 km, el
más lejano desde 13 km, con ajustes de LoRaWAN y no con los de MeshCore.

![Line of Sight en la app de MeshCore: el terreno entre 2 puntos y el espacio que la señal necesita por encima](/media/guides/line-of-sight.webp)

![Antenna Coverage en la app de MeshCore: la zona que puede alcanzar una antena en una colina, sobre un mapa](/media/guides/antenna-coverage.webp)

## Hardware {#hardware}

- **Placa.** Elige una placa nRF52 de bajo consumo, como la
  [Heltec T114](/devices/), una RAK WisBlock o el SenseCAP Solar Node. Las placas ESP32
  consumen más (la página de dispositivos las marca como High), y eso
  dificulta alimentarlas con energía solar.
- **Antena.** Usa una antena pensada para 868 MHz, montada en vertical. La
  [guía de antenas](/guides/antenna/) explica los tipos, los conectores, el cable y
  el montaje. La ganancia de la antena cuenta dentro del límite legal de potencia. Consulta
  [Límites legales](#legal).
- **Cable.** Usa un cable coaxial corto o un cable de bajas pérdidas. En 868 MHz unos pocos
  metros de cable fino pueden hacerte perder la mitad de la potencia.
- **Caja.** Usa una caja estanca (IP65 o superior) con un prensaestopas, un
  respiradero o un orificio de drenaje contra la condensación, y un color claro o un parasol.
  Las baterías sufren con el calor y no se pueden cargar bajo cero.
- **Rayos.** Una antena en un tejado es un blanco. Sigue las normas locales de
  puesta a tierra, o móntala donde un rayo no alcance el cableado
  del edificio.

**Mira montajes completos.** La comunidad checa recoge
[montajes de repetidores](https://meshcore.cz/en:hardware:stavby) con sus piezas,
sus precios y una valoración del riesgo de incendio. Son ejemplos y la wiki no los ha
comprobado. Las baterías pueden incendiarse: monta uno tú mismo solo si sabes de
electrónica.

## Energía y dimensionado solar {#power}

Un repetidor solar debe aguantar las semanas más oscuras del invierno. Activa primero el
ahorro de energía: tras `powersaving on`, el repetidor duerme entre paquetes. Funciona
en placas nRF52 y en placas ESP32 cuyo firmware no tiene puente. Después dimensiona la
batería y el panel:

1. **Mide el consumo.** Conecta el repetidor ya configurado a un medidor de potencia USB
   durante un día. Lee la energía consumida en vatios hora (Wh). El tráfico de
   tu zona cambia la cifra, así que mide en el emplazamiento si puedes.
2. **Añade reserva.** Prevé una batería con capacidad para al menos 5 a 7 días
   sin sol útil.
3. **Averigua tu sol de invierno.** La
   [herramienta PVGIS](https://re.jrc.ec.europa.eu/pvg_tools/en/) gratuita de la UE muestra, para cualquier
   lugar, cuánta energía produce un panel cada mes. Usa el mes con
   menos sol.
4. **Dimensiona el panel.** El panel debe reponer el consumo de cada día en ese peor
   mes, con margen para las pérdidas de carga.

Un ejemplo práctico, con cifras supuestas: un repetidor que consume 1 Wh al día
necesita una batería de al menos 7 Wh para una semana de reserva, unos 2 Ah de
capacidad útil a 3.7 V. Si PVGIS indica que un panel de 1 W en tu emplazamiento da
0.5 Wh al día en diciembre, necesitas al menos un panel de 2 W. Con 3 a 5 W
tienes margen para nubes, nieve y envejecimiento.

### Inclina el panel {#panel}

El sol de invierno va bajo, así que un panel tumbado capta poca luz. Oriéntalo
al sur e inclínalo entre 60 y 70°. Así la nieve también resbala antes.

Esto es lo que da cada vatio de panel en un día medio de diciembre:

| Lugar | Horizontal | Inclinado a 60° |
| --- | --- | --- |
| Roma | 1.34 Wh | 3.13 Wh |
| Múnich | 0.71 Wh | 1.85 Wh |
| Ámsterdam | 0.37 Wh | 1.08 Wh |
| Estocolmo | 0.08 Wh | 0.54 Wh |
| Trondheim | 0.01 Wh | 0.08 Wh |
| Tromsø | 0 Wh | 0 Wh |

Calculado con PVGIS 5.2 para un panel orientado al sur, con un 14% de pérdidas. Los árboles,
los edificios y la nieve reducen estas cifras. Última comprobación: 3 de diciembre de 2026.

**En el extremo norte**, el sol no alimenta un repetidor durante todo el invierno. Cerca de
Tromsø no da nada en diciembre ni en enero, sea cual sea la inclinación. Elige un lugar
con conexión a la red eléctrica, o cuenta con que el repetidor se apague hasta que vuelva el sol.

### Elige el panel según la placa {#panel-voltage}

Un voltaje demasiado alto puede dañar la entrada solar de una placa. Comprueba el límite de tu placa
antes de comprar un panel:

- La placa base RAK19007 admite
  [como máximo 5,5 V](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/).
- Para la Heltec T114, Heltec recomienda
  [un panel de unos 5 V](https://heltec.org/project/mesh-node-t114/).
- La Heltec MeshSolar necesita un panel de
  [18 a 24 V](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf).

Un panel de 12 V necesita su propio cargador, colocado entre el panel y la batería.

## Configúralo {#config}

**Flashea.** Usa el [flasher](/firmware/flasher/) y elige **Repetidor** como rol de tu placa. Mira [Primeros pasos](/get-started/#flash) para los pasos del flasheo.

**Configura por USB.** Con el repetidor aún conectado al ordenador, abre la [consola serie](/firmware/console/) de este sitio, o [config.meshcore.io](https://config.meshcore.io). También puedes usar cualquier terminal serie a 115200 baudios. Los comandos más importantes:

| Qué | Comando |
|---|---|
| Cambia la contraseña de administrador | `password <new password>` |
| Contraseña para invitados, que pueden leer su estado | `set guest.password <password>` |
| Contraseña para leer también sus sensores, desde la 1.19 | `set ro.password <password>` |
| Ponle un nombre | `set name <name>` |
| Preajuste de radio: frecuencia, ancho de banda, SF, CR (reinicia para aplicarlo) | `set radio <freq>,<bw>,<sf>,<cr>` |
| Límite de ciclo de trabajo, en porcentaje | `set dutycycle 10` |
| Potencia de transmisión del chip de radio, en dBm | `set tx <dBm>` |
| Posición, para que aparezca en los mapas | `set lat <degrees>` y `set lon <degrees>` |
| Datos de contacto para otros operadores | `set owner.info <text>` |
| Horas entre anuncios de inundación, los que oye toda la malla | `set flood.advert.interval <hours>` |
| Anúncialo ahora | `advert` |
| Reinicia | `reboot` |

La contraseña de administrador por defecto es `password`. Quien inicie sesión con ella
pasa a ser administrador. Cámbiala antes de que el repetidor empiece a emitir.

La contraseña de invitado está vacía al principio. Así, cualquiera puede iniciar sesión como invitado sin
contraseña y leer el estado del repetidor y sus vecinos. Cada consulta supone
tráfico en la malla. Configura una contraseña de invitado y dásela a quienes la
necesiten.

Desde la 1.19, un repetidor también puede tener una contraseña de solo lectura. Quien entra
con ella lee además los sensores del repetidor, pero no cambia nada. Al principio está vacía,
y así nadie puede usarla. Las 3 contraseñas tienen que ser distintas
entre sí.

**Limita los anuncios.** Un repetidor enruta sin anuncios. Sus anuncios solo
lo añaden a las listas de contactos de otras personas. Un anuncio de inundación se propaga como un primer
mensaje: cada repetidor que lo oye lo reenvía, hasta 8 saltos por defecto.
Un repetidor envía uno cada 47 horas por defecto. Desactívalo con
`set flood.advert.interval 0`, salvo que tu [grupo local](/community/) te lo
pida. Si lo mantienes, el intervalo máximo es de 168 horas. Un anuncio de cero saltos
solo llega a los nodos dentro del alcance directo y cuesta una transmisión. Un repetidor nuevo
envía uno cada 2 minutos hasta que guardes un ajuste. Si quieres mantenerlos,
configura `advert.interval` entre 60 y 240 minutos.

**Elige un nombre.** Ponle el nombre como tu grupo local nombra sus repetidores.
Si no tienes grupo, pon en él el país, el lugar y un nombre corto, como
`DE-63477-MUF1`. Así, otros operadores ven dónde está el repetidor. Un nombre
admite hasta 31 bytes, y en un anuncio que también lleva una posición caben 23.

**Usa el preajuste de tu zona.** [Ajustes recomendados](/guides/settings/) lista los valores de `set radio` por país. Con otros valores, tu repetidor no oye la malla. Para EU/UK (Narrow) el comando es `set radio 869.618,62.5,8,8`.

**Pon en hora el reloj.** Sin un módulo de reloj (RTC), un repetidor pierde la hora
con cada corte de luz y vuelve a empezar desde mayo de 2024. Mientras funciona, su reloj
también se desvía: se adelanta o se atrasa. Así que ponlo en hora de vez en cuando: inicia
sesión en remoto desde la app y usa `clock sync`, o pon la hora por USB. Con
un módulo RTC rara vez hace falta: conserva la hora aunque se corte la luz y
se desvía mucho menos. El firmware detecta por sí solo un módulo DS3231, RV3028, PCF8563
o RX8130.

**Una placa con GPS** ajusta ambos valores por ti. Tras `gps on`, el repetidor toma la
hora del GPS cada 30 minutos, y `gps setloc` copia su posición en
`lat` y `lon`. El GPS consume energía todo el tiempo que está encendido. Con alimentación solar, ejecuta
`gps setloc` una vez en el sitio y apaga el GPS con `gps off`. Después, el reloj
vuelve a necesitar `clock sync`. Desde la 1.19, `gps period 1h` activa el GPS una vez
por hora en lugar de mantenerlo encendido.

**Gestiónalo en remoto.** Cuando ya esté en la malla, inicia sesión desde la app de MeshCore
con la contraseña de administrador. Allí ves su estado y usas los mismos comandos
por radio. Algunos comandos solo funcionan por USB, como `set freq` y el
restablecimiento de fábrica `erase`.

**Conserva su identidad.** Antes de un borrado, escribe `get prv.key` por USB y guarda
en un lugar seguro la clave privada que aparece. Después del borrado, con `set prv.key <key>`
y un `reboot` el repetidor recupera su identidad anterior. Así los nodos que lo conocen
lo encuentran con el mismo prefijo.

La lista completa de comandos está en la
[referencia de la CLI de MeshCore](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).

## Actualízalo por el aire {#update}

Cuando el repetidor ya está en lo alto, lo actualizas desde el suelo. Inicia sesión desde la
app de MeshCore con la contraseña de administrador, abre su línea de comandos y escribe
`start ota`. A continuación vienen los pasos para placas nRF52 y ESP32. Cualquier otra placa responde `Error`:
actualízala por USB.

**Placas nRF52**, como RAK, Heltec T114, Seeed XIAO y SenseCAP Solar:

1. Descarga el **ZIP** del nuevo firmware para tu placa desde el
   [flasher web](https://flasher.meshcore.io).
2. Escribe `start ota`. El repetidor responde `OK` y aparece por Bluetooth
   como `<board>_OTA`, por ejemplo `RAK4631_OTA`.
3. Abre en tu móvil la app nRF Device Firmware Update, elige el ZIP y
   el repetidor, y súbelo. Tarda unos minutos.

Instala el [bootloader OTAFIX](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX)
en una placa nRF52 antes de montarla en lo alto. Con el bootloader de serie, una
actualización fallida solo se puede reparar por USB. Con OTAFIX, la placa vuelve
al modo de actualización y lo vuelves a intentar por Bluetooth. `get bootloader.ver` muestra
qué bootloader tiene una placa: con OTAFIX, la respuesta contiene `OTAFIX`.

Tras una actualización, `ver` muestra la versión del firmware que se ejecuta ahora.

**Placas ESP32**, como la Heltec V3 y V4:

1. Descarga desde el flasher web el `.bin` **no combinado** para tu placa:
   el archivo sin "merged" en el nombre.
2. Escribe `start ota`. El repetidor abre una red Wi-Fi llamada `MeshCore-OTA`
   y responde con la dirección de su página de subida.
3. Al alcance de la Wi-Fi, conecta tu móvil o tu portátil a esa red, abre la
   dirección y sube el archivo.

## Límites legales {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
Los presets europeos de MeshCore están en la subbanda **869.40-869.65 MHz**. En la
UE, el Reino Unido, Suiza y Noruega está abierta sin licencia a los dispositivos de corto
alcance, dentro de estos límites:

- como máximo **500 mW e.r.p.** de potencia radiada;
- como máximo un **10% de ciclo de trabajo**: no más de 360 segundos de transmisión en
  cualquier hora, por dispositivo. Como alternativa, un dispositivo puede usar listen-before-talk
  con agilidad de frecuencia adaptativa, tal como la define ETSI EN 300 220-2;
- toda la señal, de 250 kHz de ancho como máximo, debe quedar dentro de la subbanda.

La banda es compartida: no debes interferir con servicios con licencia, y otros pueden
interferir contigo.
La radio debe llevar el marcado CE (en Gran Bretaña, CE o UKCA).
{{< /callout >}}

Fuentes: [Recomendación CEPT ERC 70-03](https://docdb.cept.org/document/845),
Anexo 1, banda h1.7;
[Decisión de la Comisión 2006/771/CE](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123)
y sus modificaciones;
[ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf),
banda O.

### Potencia: e.r.p. y tu antena {#erp}

El límite se aplica a la potencia *radiada*, medida respecto a una antena dipolo
simple (e.r.p.). La ganancia de la antena suma; la pérdida del cable resta. Los fabricantes indican
la ganancia de la antena en dBi, que son 2.15 dB más que la misma ganancia en dBd
(respecto a un dipolo). Mantén esta suma en 27 dBm (500 mW) o por debajo:

> potencia de transmisión (dBm) + ganancia de la antena (dBi) − pérdida del cable (dB) − 2.15 ≤ 27

- Una placa que transmite 22 dBm a una antena de 5 dBi con 1 dB de pérdida de cable:
  22 + 5 − 1 − 2.15 = 23.85 dBm, unos 240 mW e.r.p. Dentro del límite.
- Una placa con un amplificador de 30 dBm (1 W) y una antena de 3 dBi:
  30 + 3 − 2.15 = 30.85 dBm, unos 1.2 W e.r.p. Por encima del límite; baja la
  potencia de transmisión.

`set tx` fija la salida del chip LoRa, en dBm. El propio chip SX1262
llega como máximo a 22 dBm. El firmware no comprueba el número que introduces. Las placas con un
amplificador adicional, como la Heltec V4 o la Station G2, transmiten mucho más que
el número que fijas. Consulta la tabla del fabricante antes de ajustarlo y
empieza con un valor bajo.

### Ciclo de trabajo {#duty-cycle}

Un repetidor transmite para todos los que lo rodean, así que agota su tiempo de emisión antes
que un companion. El limitador de ciclo de trabajo de MeshCore viene al 50% por defecto, por encima
de lo que permite esta banda. Ajústalo al 10% en cada repetidor:

```text
set dutycycle 10
```

### Precisión de frecuencia {#frequency}

El canal EU/UK (Narrow), 869.618 MHz con 62.5 kHz de ancho de banda, llega hasta
869.649 MHz: menos de 1 kHz por debajo del límite superior de la subbanda. La señal
debe quedar dentro de la banda a cualquier temperatura. Para eso hace falta un
cristal compensado en temperatura (TCXO). Casi todas las placas actuales lo llevan.
Las placas antiguas sin él, como la Heltec V2, derivan demasiado para funcionar de forma fiable
a 62.5 kHz.

### Notas por país {#countries}

- **Los Estados miembros de la UE** deben poner esta subbanda a disposición en estas condiciones
  (Decisión 2006/771/CE, artículo 3).
- **Reino Unido:** los mismos límites, en la
  [IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices) de Ofcom.
- **Suiza y Liechtenstein:** los mismos límites, en la
  [RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09) de OFCOM.
- **Noruega:** los mismos límites, en el
  [reglamento sobre autorizaciones generales](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77)
  (fribruksforskriften).

Estas notas no son asesoramiento legal. Las normas cambian; si tienes dudas, consulta
a tu regulador nacional.

## Lista de comprobación para la instalación {#checklist}

Antes de montar el repetidor en lo alto, repasa la
[lista de comprobación del repetidor](/guides/repeater-checklist/). Indica cada punto que
debes revisar, con el comando que lo muestra.
