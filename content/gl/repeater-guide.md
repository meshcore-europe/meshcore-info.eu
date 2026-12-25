---
title: Guía de repetidores
lead: Un repetidor colocado no alto reenvía as mensaxes de todos os que ten arredor, por toda unha vila ou un val. Escolle un lugar, aliméntao co sol, configúrao e cumpre a lei.
description: 'Planifica, alimenta, configura e usa legalmente un repetidor MeshCore en Europa: elección do lugar, dimensionamento solar, axustes por CLI, límites de potencia e de ciclo de traballo en 868 MHz.'
eyebrow: 868 MHz · ata 500 mW · sen licenza
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'dc269d66'
  seeded: '2026-12-25'
  fields: {title: '4608abcd', lead: 'bc670c65', description: '9e483ce5', eyebrow: '9fd33416'}
  sections: ['a991144a', '53c838fd', 'ede40fa5', '29faa3e7', '53a826f0', 'b9991666', '6011f584', 'b6f31ccc', 'ec903c7d', '4476f476', '92beca03', '17634750', 'cadf6024', 'e9cc6834', '2e6e59ca', 'cc266810']
  blocks: ['154bfe2c', 'ed2b1adf', '432543ee', '4e140e98', '6256f960', 'd0f7543a', '9ef3580f', '945e5c87', 'f10f753e', 'd0ef4c21', '3476aef7', '1bab7bec', 'a0457619', '2b9fab3b', 'b13d1947', 'c2bad16f', '636edc86', 'c2d6bcd1', '1cea1a15', '7f12b175', '98874949', '96d1ebad', 'dbd9fa1f', '0d2b5202', 'ca7fb880', '9958aad3', '73642ab6', 'cca1bbdf', '64ef011d', '797cf601', '8265af24', 'b2b5e54d', 'e57141b3', 'fbe995bb', 'a116fdfc', 'dd084dc7', 'a3836de0', '410efb21', 'f5c0c0ac', 'e7f16724', 'd3af2600', 'efd2aa3c', '1665c889', '2b1d995b', '992bed82', 'e34f0968', '6555ea61', '62eb1543', '002619f6', '061fdd52', '40cff582', 'bdc66db0', 'b59f248c', '7184bd63', 'de5a24f9', '351f01e0', '48c7422f', '9d3c0836', '50af0550', 'dd7c556b', '240126df', 'bba068a3', '81a475b8', 'a53e42b5', '36ff1db4', 'e4ca8602', 'e4594afd', '3b24b8e9', '58330858', '68f2966e', 'd7418228', '23536e60', 'cbc5c2d1', '2ea02ba9', '92540256', '6e21f681', 'a8c12311', '3382ae7f', 'cdeafb0f', '7cf2bc81']
---

Os repetidores sosteñen a malla. Os companion, as radios desde as que envías mensaxes, non reenvían mensaxes. Por iso, sen repetidores só chegas á xente que está ao teu alcance directo. Un repetidor no lugar axeitado amplía a malla para todos os que están arredor del. Esta guía segue o firmware 1.19.0 de MeshCore.

Antes de empezar, fala co teu [grupo local](/community/). Saben onde falta cobertura, [que preset se usa na túa zona](/guides/settings/) e como se lles pon nome aos repetidores. Mira nos [mapas de cobertura](/map/) os repetidores que tes preto e saúda nas [canles](/guides/channels/) públicas ou locais.

## Precisas un? {#need}

Un repetidor reenvía cada mensaxe de inundación que escoita. Todos os repetidores ao alcance comparten o mesmo tempo de emisión. Onde a malla xa che chega, un repetidor máis engade tráfico, non cobertura. Pode bastarche un companion colocado en alto, nunha fiestra do faiado ou nun balcón.

Máis repetidores nun mesmo lugar non reparten o traballo. Cada repetidor que escoita unha mensaxe vólvea enviar, tras unha breve espera aleatoria. Con 5 repetidores ao alcance uns dos outros, unha mensaxe emítese 6 veces. Cada repetidor gasta nela o seu propio [ciclo de traballo](#duty-cycle). Un sexto repetidor alí non deixa pasar ningunha mensaxe máis: só engade unha sétima emisión. Os repetidores só dan máis capacidade onde levan mensaxes distintas: onde non se escoitan entre eles, ou en [rexións](/guides/settings/#traffic) distintas. En [hub and spoke](/guides/hub-and-spoke/) explícase por que unha rede troncal separada con celas arredor aínda non o soluciona.

Instala un repetidor onde falte cobertura:

- os [mapas de cobertura](/map/) non mostran ningún repetidor preto de ti, ou só algúns que o teu companion non escoita;
- o teu grupo local di que a zona precisa un.

Un mapa mostra onde están os repetidores, non se o teu companion chega a eles.
Compróbao antes de decidir:

- **Descubrir nodos próximos.** Esta ferramenta da app de MeshCore pídelles aos
  repetidores ao teu alcance directo que respondan e mostra que ben te escoita cada un.
  O teu companion necesita o firmware 1.10.0 ou unha versión posterior.
- **Dá unha volta.** Leva o teu companion pola zona, fai ping aos
  repetidores e envía mensaxes de proba. Onde deixan de chegar,
  falta cobertura.
- **Segue unha mensaxe de proba.** Envía unha mensaxe nunha canle e búscaa nun
  [analizador](/map/). Mostra que repetidores a reenviaron.

Nunha zona concorrida, o teu repetidor escoita moitos outros. Daquela pode bastar unha
[potencia de emisión](#erp) máis baixa, e así o teu repetidor non engade
tráfico lonxe.

## Escolle un lugar {#site}

A altura vale máis ca a potencia. LoRa en 868 MHz viaxa mellor cunha liña de visión despexada. Os outeiros, os edificios e as árbores mestas quitan moito máis alcance do que recuperan uns poucos milivatios de máis.

- **Sobe alto.** Un tellado, un mastro, un edificio alto ou un outeiro cobren
  moito máis ca o peitoril dunha fiestra. Mesmo uns poucos metros por riba dos tellados de arredor axudan.
  Tes exemplos nos [lugares que usa DTIS](https://www.dtis.io/locaties) nos
  Países Baixos: 30 repetidores, entre 10 e 208 m de altura. En Drenthe, hai un repetidor
  na [torre de televisión de Hoogersmilde](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/).
- **Deixa a antena despexada.** Móntaa por riba dos bordos do tellado, lonxe do
  metal, dos canalóns e doutras antenas.
- **Comproba a visibilidade.** Ferramentas como [HeyWhatsThat](https://www.heywhatsthat.com/)
  mostran o que se ve desde un lugar. A app de MeshCore
  [calcula ata onde chega un repetidor alí](#check-site).
- **Deixa espazo libre.** Unha ruta de radio precisa espazo libre arredor da liña directa,
  non só a propia liña. A 868 MHz, ese espazo é duns 20 m arredor do
  punto medio dunha ruta de 5 km. Nunha de 20 km é duns 40 m.
- **Pide permiso.** Consegue a autorización do dono para o tellado ou o mastro e acordade
  como accederás ao repetidor para o mantemento. Envíalle
  [Un repetidor no teu edificio](/guides/host-a-repeater/). A guía responde ás súas
  dúbidas e inclúe un acordo breve para asinar.

### Comproba un lugar na app {#check-site}

A versión 1.33 ou posterior da app de MeshCore trae estas ferramentas no menú, en
**Tools**. Funcionan sen ter unha radio conectada.

- **Line of Sight** debuxa o terreo entre 2 puntos e o espazo que o
  sinal necesita por riba del. Mantén premidos 2 puntos no mapa ou toca repetidores.
- **Antenna Coverage** mostra no mapa ata onde chega unha antena situada en 1 punto.
  Mantén premido un punto ou toca un repetidor. Engade máis puntos para comparar emprazamentos.

Nun ordenador, escolle **Add Point** no menú da ferramenta e escribe as coordenadas.

As dúas ferramentas empezan coa antena do teu sitio a 5 m, así que indica nos axustes
da ferramenta a altura que prevés. Antenna Coverage empeza cunha antena receptora
a 1 m. Sen radio conectada, Line of Sight empeza en 915 MHz: indica nos seus
axustes a frecuencia do teu [preset](/guides/settings/).

As ferramentas calculan a partir de datos de altitude e non proban a túa radio. Revisa ti mesmo as árbores e os edificios novos. Despois leva un companion ao lugar e mira que repetidores escoita.

Unha [medición en Bonn](https://github.com/mclab-hbrs/lora-bonn) mostra por que.
Uns sensores en camións do lixo enviaron mensaxes LoRa a 9 receptores nos tellados durante
230 días. Á mesma distancia, o sinal cambiaba a miúdo nun factor de dez dunha
rúa á seguinte. Un cálculo con datos de altura detallados non o predicía
mellor ca unha fórmula sinxela. A maioría das mensaxes chegaron desde uns 3 km, a
máis afastada desde 13 km, con axustes de LoRaWAN e non cos de MeshCore.

![Line of Sight na app de MeshCore: o terreo entre 2 puntos e o espazo que o sinal precisa por riba del](/media/guides/line-of-sight.webp)

![Antenna Coverage na app de MeshCore: a zona que pode alcanzar unha antena nun outeiro, nun mapa](/media/guides/antenna-coverage.webp)

## Hardware {#hardware}

- **Placa.** Escolle unha placa nRF52 de baixo consumo, como a
  [Heltec T114](/devices/), a RAK WisBlock ou o SenseCAP Solar Node. As placas ESP32
  consomen máis (a páxina de dispositivos márcaas como High), e por iso custa
  alimentalas con enerxía solar.
- **Antena.** Usa unha antena pensada para 868 MHz, montada en vertical. A
  [guía de antenas](/guides/antenna/) explica os tipos, os conectores, o cable e
  a montaxe. A ganancia da antena computa no límite legal de potencia: consulta
  [Límites legais](#legal).
- **Cable.** Mantén curto o cable coaxial, ou usa cable de baixas perdas. A 868 MHz, uns poucos
  metros de cable fino poden facerche perder a metade da potencia.
- **Caixa.** Unha caixa estanca (IP65 ou superior) cun pasacables, un
  respiradoiro ou un burato de drenaxe contra a condensación, e unha cor clara ou un parasol.
  As baterías sofren coa calor e non se poden cargar baixo cero.
- **Raios.** Unha antena nun tellado é un branco. Segue as normas locais de
  toma de terra, ou móntaa onde un raio non poida alcanzar a instalación eléctrica
  do edificio.

**Mira montaxes completas.** A comunidade checa recolle
[montaxes de repetidores](https://meshcore.cz/en:hardware:stavby) coas súas pezas,
os prezos e unha valoración do risco de incendio. Son exemplos, e a wiki non os
revisou. As baterías poden arder: monta unha ti mesmo só se sabes de
electrónica.

## Enerxía e dimensionamento solar {#power}

Un repetidor solar ten que aguantar as semanas máis escuras do inverno. Activa primeiro o aforro de enerxía: despois de `powersaving on`, o repetidor dorme entre paquetes. Funciona nas placas nRF52 e nas placas ESP32 cuxo firmware non ten ponte. Despois dimensiona a batería e o panel:

1. **Mide o consumo.** Deixa o repetidor xa configurado funcionando un día cun medidor de potencia USB. Le a enerxía consumida en vatios hora (Wh). O tráfico da túa zona cambia a cifra, así que mide no lugar se podes.
2. **Engade reserva.** Calcula a capacidade da batería para polo menos 5 a 7 días sen sol útil.
3. **Busca o teu sol de inverno.** A [ferramenta PVGIS](https://re.jrc.ec.europa.eu/pvg_tools/en/) gratuíta da UE indica, para calquera lugar, canta enerxía produce un panel cada mes. Usa o mes con menos sol.
4. **Dimensiona o panel.** O panel ten que repoñer o consumo de cada día nese peor mes, con marxe para as perdas de carga.

Un exemplo práctico, con cifras supostas: un repetidor que consome 1 Wh ao día precisa unha batería de polo menos 7 Wh para unha semana de reserva, uns 2 Ah de capacidade útil a 3.7 V. Se PVGIS indica que un panel de 1 W dá no teu lugar 0.5 Wh ao día en decembro, precisas polo menos un panel de 2 W, e con 3 a 5 W quédache marxe para nubes, neve e envellecemento.

### Inclina o panel {#panel}

O sol de inverno vai baixo, así que un panel en horizontal capta pouco. Oriéntao ao sur e inclínao entre 60 e 70°. Así a neve tamén esvara antes.

Isto é o que dá cada vatio de panel nun día medio de decembro:

| Lugar | En horizontal | Inclinado 60° |
| --- | --- | --- |
| Roma | 1.34 Wh | 3.13 Wh |
| Múnic | 0.71 Wh | 1.85 Wh |
| Ámsterdam | 0.37 Wh | 1.08 Wh |
| Estocolmo | 0.08 Wh | 0.54 Wh |
| Trondheim | 0.01 Wh | 0.08 Wh |
| Tromsø | 0 Wh | 0 Wh |

Calculado con PVGIS 5.2 para un panel orientado ao sur, con perdas do 14 %. As árbores,
os edificios e a neve baixan estas cifras. Última comprobación: 3 de decembro de 2026.

**No extremo norte**, o sol non chega para manter un repetidor no inverno. Preto de
Tromsø non dá nada en decembro nin en xaneiro, sexa cal sexa a inclinación. Escolle un lugar
con corrente da rede, ou conta con que o repetidor pare ata que volva o sol.

### Escolle o panel segundo a placa {#panel-voltage}

Demasiados voltios poden estragar a entrada solar dunha placa. Comproba o límite da túa placa
antes de mercar un panel:

- A placa base RAK19007 admite
  [como máximo 5,5 V](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/).
- Para a Heltec T114, Heltec recomenda
  [un panel de arredor de 5 V](https://heltec.org/project/mesh-node-t114/).
- A Heltec MeshSolar precisa un panel de
  [18 a 24 V](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf).

Un panel de 12 V precisa un cargador feito para el, entre o panel e a batería.

## Configúrao {#config}

**Flashéao.** Usa o [flasher](/firmware/flasher/) e escolle **Repetidor** como rol da túa placa. Mira [Primeiros pasos](/get-started/#flash) para os pasos do flasheo.

**Configúrao por USB.** Mentres o repetidor siga conectado ao ordenador, abre a [consola serie](/firmware/console/) deste sitio ou [config.meshcore.io](https://config.meshcore.io). Tamén podes usar calquera terminal serie a 115200 baudios. Os comandos máis importantes:

| Que | Comando |
|---|---|
| Cambia o contrasinal de administración | `password <new password>` |
| Contrasinal para convidados, que poden ler o seu estado | `set guest.password <password>` |
| Contrasinal para ler tamén os seus sensores, desde a 1.19 | `set ro.password <password>` |
| Ponlle nome | `set name <name>` |
| Preset de radio: frecuencia, ancho de banda, SF, CR (reinicia para aplicalo) | `set radio <freq>,<bw>,<sf>,<cr>` |
| Límite do ciclo de traballo, en porcentaxe | `set dutycycle 10` |
| Potencia de emisión do chip de radio, en dBm | `set tx <dBm>` |
| Posición, para que apareza nos mapas | `set lat <degrees>` e `set lon <degrees>` |
| Datos de contacto para outros operadores | `set owner.info <text>` |
| Horas entre anuncios de inundación, os que escoita toda a malla | `set flood.advert.interval <hours>` |
| Anúncialo agora | `advert` |
| Reinicia | `reboot` |

O contrasinal de administración predeterminado é `password`, e quen entre con el pasa a ser administrador. Cámbiao antes de poñer o repetidor a emitir.

O contrasinal de convidado vén baleiro de inicio. Así, calquera pode entrar como convidado sen contrasinal e ler o estado do repetidor e os seus veciños. Cada petición supón tráfico na malla. Pon un contrasinal de convidado e dállo ás persoas que o precisen.

Desde a 1.19, un repetidor tamén pode ter un contrasinal de só lectura. Quen entra
con el tamén le os sensores do repetidor, e non cambia nada. Ao principio está
baleiro, e entón ninguén o pode usar. Os 3 contrasinais teñen que ser distintos entre
si.

**Envía poucos anuncios.** Un repetidor encamiña sen anuncios. Os seus anuncios só
o poñen nas listas de contactos doutras persoas. Un anuncio de inundación propágase coma unha primeira
mensaxe: cada repetidor que o escoita reenvíao, ata 8 saltos por defecto.
Un repetidor envía un cada 47 horas por defecto. Desactívao con
`set flood.advert.interval 0`, agás que o teu [grupo local](/community/) cho pida.
Se o mantés, 168 horas é o intervalo máis longo. Un anuncio de cero saltos
chega só aos nodos ao alcance directo e custa unha emisión. Un repetidor novo
envía un cada 2 minutos ata que gardes un axuste. Para mantelos,
pon `advert.interval` entre 60 e 240 minutos.

**Escolle un nome.** Ponlle nome igual que fai o teu grupo local cos seus repetidores.
Se non tes grupo, pon nel o país, o lugar e un nome curto, como
`DE-63477-MUF1`. Así os outros operadores ven onde está o repetidor. Un nome
admite ata 31 bytes, e nun anuncio que tamén leva unha posición caben 23.

**Usa o preset da túa zona.** [Axustes recomendados](/guides/settings/) dá os valores de `set radio` por país. Con outros valores o teu repetidor non escoita a malla. Para EU/UK (Narrow) o comando é `set radio 869.618,62.5,8,8`.

**Axusta o reloxo.** Sen módulo de reloxo (RTC), un repetidor perde a hora en
cada corte de luz e volve comezar desde maio de 2024. Mentres funciona, o seu reloxo
tamén se desvía: adiántase ou atrásase cada vez máis. Por iso, axusta o reloxo de cando
en vez: inicia sesión en remoto desde a app e usa `clock sync`, ou pon a hora por USB. Cun
módulo RTC case nunca fai falta: mantén a hora durante os cortes de luz e desvíase
moito menos. O firmware detecta por si só un módulo DS3231, RV3028, PCF8563 ou
RX8130.

**Unha placa con GPS** axusta as dúas cousas por ti. Despois de `gps on`, o repetidor colle a
hora do GPS cada 30 minutos, e `gps setloc` copia a súa posición en
`lat` e `lon`. O GPS consome enerxía mentres está acendido. Con enerxía solar, executa
`gps setloc` unha vez no sitio e apágao con `gps off`. Despois o reloxo
volve precisar `clock sync`. Desde a 1.19, `gps period 1h` esperta o GPS unha vez
por hora en lugar de mantelo acendido.

**Xestiónao en remoto.** Cando estea na malla, entra desde a aplicación MeshCore co contrasinal de administración. Alí les o seu estado e usas os mesmos comandos pola radio. Algúns comandos só funcionan por USB, como `set freq` e o restablecemento de fábrica `erase`.

**Conserva a súa identidade.** Antes dun borrado, escribe `get prv.key` por USB e garda nun lugar seguro a chave privada que aparece. Despois do borrado, con `set prv.key <key>` e un `reboot` o repetidor recupera a súa identidade anterior. Así, os nodos que o coñecen atópano co mesmo prefixo.

Tes a lista completa de comandos na [referencia da CLI de MeshCore](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).

## Actualízao polo aire {#update}

Cando o repetidor xa está no alto, actualízalo desde o chan. Inicia sesión desde a
app de MeshCore co contrasinal de administración, abre a liña de comandos do repetidor e escribe
`start ota`. A continuación tes os pasos para as placas nRF52 e ESP32. Calquera outra placa responde `Error`:
actualízaa por USB.

**Placas nRF52**, como RAK, Heltec T114, Seeed XIAO e SenseCAP Solar:

1. Descarga o **ZIP** do novo firmware para a túa placa desde o [instalador web](https://flasher.meshcore.io).
2. Escribe `start ota`. O repetidor responde `OK` e aparece por Bluetooth como `<board>_OTA`, por exemplo `RAK4631_OTA`.
3. Abre a aplicación nRF Device Firmware Update no teléfono, escolle o ZIP e o repetidor, e súbeo. Tarda uns poucos minutos.

Instala o [cargador de arranque OTAFIX](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX)
nunha placa nRF52 antes de colocala no alto. Co cargador de arranque de serie, unha
actualización fallida só se arranxa por USB. Con OTAFIX a placa volve ao modo
de actualización, e ti tentas de novo por Bluetooth. `get bootloader.ver` mostra
cal ten a placa: con OTAFIX a resposta inclúe `OTAFIX`.

Despois dunha actualización, `ver` mostra a versión do firmware que se executa agora.

**Placas ESP32**, como as Heltec V3 e V4:

1. Descarga do instalador web o `.bin` **non combinado** para a túa placa:
   o ficheiro que non leva "merged" no nome.
2. Escribe `start ota`. O repetidor abre unha rede Wi-Fi chamada `MeshCore-OTA`
   e responde co enderezo da súa páxina de subida.
3. Dentro do alcance da Wi-Fi, conecta o teléfono ou o portátil a esa rede, abre o
   enderezo e sube o ficheiro.

## Límites legais {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
Os presets europeos de MeshCore están na subbanda **869.40-869.65 MHz**. Na UE, no Reino Unido, en Suíza e en Noruega, os dispositivos de curto alcance poden usala sen licenza, dentro destes límites:

- como máximo **500 mW e.r.p.** de potencia radiada;
- como máximo un **10% de ciclo de traballo**: non máis de 360 segundos de transmisión en cada hora, por dispositivo. Como alternativa, un dispositivo pode usar listen-before-talk con adaptive frequency agility, segundo a definición de ETSI EN 300 220-2;
- o sinal completo, de 250 kHz de largo como máximo, ten que quedar dentro da subbanda.

A banda é compartida: non podes perturbar os servizos con licenza, e outros poden perturbarte a ti.
A radio ten que levar a marca CE (en Gran Bretaña, CE ou UKCA).
{{< /callout >}}

Fontes: [Recomendación CEPT ERC 70-03](https://docdb.cept.org/document/845), anexo 1, banda h1.7; [Decisión 2006/771/CE da Comisión](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123) e as súas modificacións; [ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf), banda O.

### Potencia: e.r.p. e a túa antena {#erp}

O límite aplícase á potencia *radiada*, medida en relación cunha antena dipolo simple (e.r.p.). A ganancia da antena suma e a perda do cable resta. Os fabricantes indican a ganancia da antena en dBi, unha cifra 2.15 dB maior ca a mesma ganancia en dBd (en relación cun dipolo). Mantén esta suma en 27 dBm (500 mW) ou menos:

> potencia de transmisión (dBm) + ganancia da antena (dBi) − perda do cable (dB) − 2.15 ≤ 27

- Unha placa que transmite 22 dBm a unha antena de 5 dBi a través dun cable con 1 dB de perda: 22 + 5 − 1 − 2.15 = 23.85 dBm, uns 240 mW e.r.p. Dentro do límite.
- Unha placa cun amplificador de 30 dBm (1 W) e unha antena de 3 dBi: 30 + 3 − 2.15 = 30.85 dBm, uns 1.2 W e.r.p. Por riba do límite: baixa a potencia de transmisión.

`set tx` fixa a saída do chip LoRa, en dBm. O propio chip SX1262 chega como máximo a 22 dBm, e o firmware non comproba a cifra que introduces. As placas cun amplificador adicional, como a Heltec V4 ou a Station G2, transmiten moito máis ca a cifra que fixas. Consulta a táboa do fabricante antes de fixala e empeza por un valor baixo.

### Ciclo de traballo {#duty-cycle}

Un repetidor transmite para todos os que ten arredor, así que esgota o seu tempo de emisión máis rápido ca un companion. O limitador do ciclo de traballo de MeshCore vén fixado por defecto no 50%, por riba do que permite esta banda. Ponno no 10% en cada repetidor:

```text
set dutycycle 10
```

### Precisión da frecuencia {#frequency}

A canle EU/UK (Narrow), 869.618 MHz con 62.5 kHz de largo de banda, chega ata 869.649 MHz: menos de 1 kHz por debaixo do límite superior da subbanda. O sinal ten que quedar dentro da banda a calquera temperatura. Para iso fai falta un cristal compensado en temperatura (TCXO). Case todas as placas actuais levan un. As placas máis antigas sen el, como a Heltec V2, derivan demasiado para funcionar de maneira fiable a 62.5 kHz.

### Notas por países {#countries}

- **Os Estados membros da UE** teñen que pór esta subbanda á disposición nestas condicións (Decisión 2006/771/CE, artigo 3).
- **Reino Unido:** os mesmos límites, en Ofcom [IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices).
- **Suíza e Liechtenstein:** os mesmos límites, en OFCOM [RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09).
- **Noruega:** os mesmos límites, no [regulamento sobre autorizacións xerais](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77) (fribruksforskriften).

Estas notas non son asesoramento legal. As normas cambian: se tes dúbidas, consulta o regulador do teu país.

## Lista de comprobación da instalación {#checklist}

Antes de montar o repetidor no seu sitio, revisa a
[lista de comprobación do repetidor](/guides/repeater-checklist/). Indica cada cousa que
tes que comprobar, co comando que a mostra.
