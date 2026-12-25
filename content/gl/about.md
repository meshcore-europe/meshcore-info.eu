---
title: Que é MeshCore?
lead: MeshCore envía mensaxes de texto por radio, de nodo en nodo. Funciona sen internet e sen subscrición.
description: MeshCore envía mensaxes de texto por radio LoRa, de nodo a nodo, sen internet nin subscrición. Tipos de nodo, enrutamento, cifrado e a banda de 868 MHz.
eyebrow: MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '12801d33'
  seeded: '2026-12-25'
  fields: {title: '06eda66b', lead: 'c0174569', description: '545865a8', eyebrow: '559ddc16'}
  sections: ['665d8e7c', '9e1e2d85', '0a55792c', '8bcb0f35', 'efbcc998', 'ed7ee065', '99466d49', '179c1163', 'e6b1bf13']
  blocks: ['b44e13e7', '55e4248c', 'c0324d05', 'b20e61c3', 'b7b981e6', '68ed3005', 'cabeb32d', 'b2ca68ba', '29800589', '62e5cecb', '0d0e2a8b', '0596f602', 'eec63bed', '183a79e4', '47910535', '1decc88c', '4c1e2720', 'da56063f', 'fad1588e', '52e0859f', '446e9527', 'aabff6fd', '10998bc8', 'ba7c6c43', 'a51c9c99', '431021a0', '83c03732', 'e908ca85', '8f79fbf9', 'd4b49252', '3323d83e', '857c37dc', '10d44ee6', 'bd238f09', '794792be', 'd0a691ed', '1a490368', '8bfa5fee', '053d85bc']
---

MeshCore é software libre para pequenas radios LoRa. LoRa é unha técnica de radio
que envía pequenas cantidades de datos a grandes distancias, con moi pouca enerxía. Unha radio con MeshCore
chámase *nodo*. Emparellada coa app do teu móbil ou portátil, ou coa súa propia
pantalla e teclado, envía texto a persoas a quilómetros de distancia. Non hai torre, router nin provedor polo medio.

O software é de código aberto. Desenvólvese en
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore) con licenza
MIT.

## Que non é MeshCore {#not}

Acabas de chegar ao mundo da radio? Isto é o que a xente espera máis a miúdo de MeshCore,
e que non fai.

- **Non é internet nin un teléfono.** MeshCore envía mensaxes de texto curtas,
  máis ou menos coma unha mensaxe de texto do teu móbil. Non hai voz, fotos, vídeo
  nin sitios web, e non podes contactar cun número de teléfono normal.
- **Non é un servizo de emerxencias.** Ningún servizo de emerxencias promete
  escoitar na malla. Sabemos que a malla pode funcionar. Ninguén sabe se funciona
  nunha emerxencia.
- **Non é instantáneo, nin chega a todas partes.** Unha mensaxe salta de radio en
  radio e pode tardar uns segundos, ou non chegar nunca. Que chegue ou non
  depende dos repetidores que tes arredor, da altura, dos edificios e da túa
  antena. Unha radio pequena dentro da casa a miúdo non chega a ninguén; un repetidor nun tellado
  chega a quilómetros de distancia.
- **Non é un servizo que alguén xestiona por ti.** Non hai provedor, nin
  servizo de axuda, nin promesa de cobertura. A malla existe onde a xente da
  comunidade instalou repetidores.
- **Non todo o que circula nela é privado.** As mensaxes directas van cifradas, pero
  calquera pode ler Public e as canles con cancelo, e o nome do teu nodo
  e a posición que compartes vénos todos os que estean ao alcance.
  Os [observadores](/network/) envían a mapas públicos o que escoitan. A
  [sección de cifrado](#encryption) explica o que segue sendo privado.
- **Non é ilimitado.** Toda a xente dunha zona comparte unha soa canle de radio, e
  as normas da [banda de 868 MHz](#band) limitan canto tempo pode emitir cada radio.
  Cada mensaxe quítalles tempo de emisión a todos os demais, así que os bots, os anuncios frecuentes
  e as mensaxes de proba fan a malla máis lenta para todos.
- **Non é Meshtastic.** Meshtastic é un sistema diferente que funciona en
  case as mesmas placas. Os dous non se poden comunicar entre si.

## A malla nun minuto {#mesh}

Unha radio LoRa chega a uns poucos quilómetros nunha cidade, e moito máis lonxe desde un
outeiro ou un tellado. Para chegar máis lonxe, as radios reenvían as mensaxes unhas das outras: iso
é unha *malla*. En MeshCore, desa tarefa encárganse unhas radios chamadas *repetidores*. Cando un
repetidor escoita unha mensaxe, envíaa de novo, e así a mensaxe pode cruzar toda unha rexión.

A malla non ten dono. Cada nodo e cada repetidor pertence a alguén da
comunidade. A malla chega ata onde chegan os seus repetidores.

## Os tipos de nodo {#roles}

Escolles que tipo de nodo vai ser cando instalas MeshCore nel. O teu primeiro nodo é un companion. Ademais dos 3 de abaixo hai tamén un nodo sensor, que mide cousas: mira [para que o usa a xente](#uses).

**Compañeiro.** A túa propia radio. Conéctala á aplicación MeshCore do teu móbil ou
portátil por Bluetooth ou USB; algunhas teñen pantalla e teclado propios. Na aplicación
les e escribes. O compañeiro garda os teus contactos e canles,
e as mensaxes que chegaron mentres a aplicación non estaba conectada. Un compañeiro non reenvía mensaxes doutras persoas.

**Repetidor.** Unha radio colocada en alto que reenvía as mensaxes de todo o mundo. A maioría
funciona con enerxía solar. Só necesitas o teu propio onde a malla aínda non
chega. Non ten aplicación propia. Configúralo por USB, ou
inicias sesión cun contrasinal e xestiónalo por radio. A
[guía de repetidores](/repeater-guide/) explica como facelo.

**Servidor de sala.** Un pequeno taboleiro de mensaxes na malla. Cando inicias sesión, recibes
as publicacións que perdiches mentres estabas fóra de alcance, ata as últimas 32. O servidor só as garda
na memoria, así que un reinicio ou un corte de luz bórraas. Os grupos locais usan
un para os avisos.

## Como atopa o camiño unha mensaxe {#routing}

Cada nodo ten unha clave secreta e unha clave pública. A clave pública é a súa identidade. Un nodo
preséntase cun *anuncio*: un paquete asinado co seu nome e, se queres,
a súa posición. Unha persoa aparece nos teus contactos despois de que che chegue un dos seus
anuncios, ou cando escaneas o seu código QR. A aplicación ten un botón para enviar o teu.

A túa primeira mensaxe a un contacto sae por *inundación*. Cada repetidor que
a oe reenvíaa unha vez, e engade o seu ID curto polo camiño. A resposta
trae esa lista de IDs de volta. A partir de aí, as túas mensaxes a ese contacto
seguen a ruta gardada, e só emiten os repetidores que hai nela. Cando a ruta
se rompe, a aplicación volve enviar por inundación. Cada sentido ten a súa propia ruta, así que
as túas mensaxes e as respostas poden pasar por repetidores distintos.

O destinatario confirma cada mensaxe directa, e a túa app márcaa entón como entregada. Ás veces só se perde a confirmación no camiño de volta. A outra persoa xa leu a túa mensaxe mentres a túa app aínda agarda.

As mensaxes a unha canle non teñen un único destinatario, así que sempre saen por inundación. Ninguén as confirma: non ves quen a recibiu, e un nodo fóra de alcance pérdea para sempre. Só un [servidor de sala](#roles) garda as publicacións para máis tarde.

Os repetidores lembran o que reenviaron hai pouco e descartan as copias que volven chegar por outra ruta. Unha mensaxe pode cruzar ata 64 repetidores, ou 32 se o preset usa IDs de 2 bytes.

## Ata onde chega unha mensaxe {#reach}

Os observadores son nodos que informan do que escoitan a [meshcore-analyzer.eu](https://meshcore-analyzer.eu/). Os seus informes amosan ata onde chegan as mensaxes na práctica. Estas cifras son do 25 de decembro de 2026.

Os observadores escoitaron uns 590.000 paquetes distintos en 24 horas, de 38 países. Só na canle Public, a xente escribiu entre 7.500 e 9.500 mensaxes ao día durante a semana anterior.

A maioría dos enlaces son curtos. Máis da metade dos enlaces entre 2 nodos miden menos de 20 km, e 9 de cada 10 miden menos de 100 km. O enlace máis longo desde os Países Baixos que funciona nos dous sentidos chega a 149 km, ata Alemaña.

A maioría dos paquetes chegan despois duns poucos saltos. Un salto é un paso dun repetidor ao seguinte. A metade de todos os anuncios escóitanse dentro de 4 saltos, e 9 de cada 10 dentro de 8.

Así chegas á túa cidade e á túa rexión, e ás veces ao país do lado. Non falas co outro extremo de Europa, e iso é á mantenta: as [rexións](/guides/settings/) manteñen as mensaxes locais, o que deixa tempo de emisión para a xente de preto.

## Cifrado e privacidade {#encryption}

As túas mensaxes directas van cifradas de extremo a extremo: só ti e a outra persoa
podedes lelas. Un repetidor só sabe para quen é un paquete por unha pista de 1 byte.

As canles cífranse cunha clave compartida, así que quen pode lelas depende de quen
teña esa clave:

- **Public** vén configurada en todos os compañeiros. A súa clave está publicada, así que calquera
  pode lela.
- **As canles con hashtag**, como `#utrecht`, obteñen a clave do seu nome.
  Calquera que coñeza o nome pode entrar, así que trátaas tamén como públicas.
- **As canles privadas** usan unha clave aleatoria que compartes ti, por exemplo
  cun código QR.

O nome de quen envía unha mensaxe nunha canle vai en texto plano. Ninguén o comproba, así que calquera que teña a chave pode escribir con calquera nome. Quen envía unha mensaxe directa asínaa coa súa chave, así que nese caso sabes quen a escribiu.

Os anuncios van asinados, pero non cifrados. Todo o mundo ao teu alcance ve o nome do teu nodo e,
se a compartes, a súa posición. Escolle un nome que non diga máis do
que queres.

## A banda de 868 MHz en Europa {#band}

En Europa, MeshCore usa unha pequena parte da banda de 868 MHz, que calquera pode usar sen licenza. Un *preset* é un conxunto de valores de radio xa preparado. O europeo, EU/UK (Narrow), usa 869.618 MHz cunha canle de 62.5 kHz. Está na subbanda 869.40-869.65 MHz, que permite ata 500 mW e.r.p. Alí un dispositivo pode transmitir como máximo o 10% do tempo. A [parte legal da guía de repetidores](/repeater-guide/#legal) dá os detalles e os límites por país.

Todas as persoas dunha zona usan a mesma predefinición porque, se non, as súas radios non se poden escoitar
entre si. Algúns países e rexións usan unha variante: o teu
[grupo local](/community/) sabe cal.

## Para que o usa a xente {#uses}

- Manter o contacto en camiñadas, no mar e en festivais onde a rede móbil
  está saturada ou non existe. Isto tamén funciona
  [sen repetidor](/guides/without-a-repeater/).
- Unha canle de reserva para a familia ou a veciñanza cando falla a luz ou a rede
  móbil. O 28 de abril de 2025, España e Portugal quedaron sen luz, nalgúns sitios
  ata 20 horas. [Cando non hai luz durante días](/guides/power-cut/)
  mostra o que tes que preparar antes de que pase.
- Unha reserva para as autoridades locais cando fallan as súas redes habituais. En
  Ámsterdam, [Waag e o concello](https://waag.org/en/project/nodenet/)
  probárono de decembro de 2025 a maio de 2026, con 30 nodos MeshCore que
  a veciñanza tiña na casa.
  En Drenthe, a [rexión de seguridade e 2 empresas](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/) puxeron un
  repetidor na torre de televisión de Hoogersmilde para probalo.
- Chat local en radios que son da propia xente.
- Manter en contacto un equipo de busca e salvamento onde non hai rede móbil.
  MeshCore SAR, unha app da comunidade que está en [Proxectos](/projects/), engade mapas e
  posicións compartidas.
- Comprobar un lugar afastado desde a casa. Os repetidores e os nodos sensores informan
  da tensión da batería e doutras medidas cando llelas pides.
- Vixiar un sensor. Un nodo sensor leva o firmware de MeshCore para medir
  cousas. Garda un historial da tensión da súa batería. Se inicias sesión como admin,
  avísate cando a batería está baixa. Os avisos para outras medidas engádelos ti
  co teu propio código.
- Acender ou apagar algo lonxe, como unha bomba. Iso engádelo ti ao firmware
  do sensor co teu propio código.
- Experimentar con radio, antenas, enerxía solar e software de código aberto.

Algunhas autoridades están a construír ou a probar un sistema de reserva baseado en MeshCore. Revisamos
estes exemplos en novembro de 2026.

- O ciclón Gabrielle cortou todas as comunicacións en Tairāwhiti, Nova Zelandia. En
  setembro de 2025, a xestión de emerxencias da rexión incluíu MeshCore entre
  [polo menos 6 vías de reserva para comunicarse](https://www.scoop.co.nz/stories/AK2509/S00669.htm).
  Ademais, estaba a montar repetidores solares como columna vertebral.
- O distrito alemán de Bad Kissingen
  [está a construír unha rede de texto con MeshCore](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html)
  para as autoridades, os servizos de emerxencia e as instalacións críticas. Os parques de bombeiros
  son os primeiros en conectarse.
- O pleno de Hilversum, nos Países Baixos,
  [aprobou unha proba por 34 votos a 1](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien)
  cun repetidor na torre do concello. O concello
  [avaliaraa no outono de 2027](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/).
- 2 rexións de seguridade neerlandesas, que organizan a resposta ás crises, están
  a experimentar con MeshCore:
  [Limburgo do Sur](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  e [Drenthe](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Drenthe considera que é cedo de máis para saber como ou cando podería usalo.
- En Dalfsen, tamén nos Países Baixos, un grupo de voluntarios
  [leva a cabo un piloto cos concellos](https://noodnetoverijssel.nl/).
  Usan a radio de voz en primeiro lugar e MeshCore como segunda capa para o texto.

Ninguén sabe se a malla preto de ti funciona nunha emerxencia.
