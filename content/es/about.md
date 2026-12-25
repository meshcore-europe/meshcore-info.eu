---
title: ¿Qué es MeshCore?
lead: MeshCore envía mensajes de texto por radio, de nodo a nodo. Funciona sin internet y sin suscripción.
description: MeshCore envía mensajes de texto por radio LoRa, de nodo a nodo, sin internet ni suscripción. Tipos de nodo, enrutamiento, cifrado y la banda de 868 MHz.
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

MeshCore es software libre para radios LoRa pequeñas. LoRa es una técnica de radio
que envía pocos datos a largas distancias con muy poca energía. Una radio con MeshCore
se llama *nodo*. La emparejas con la app de tu móvil o portátil, o usas su propia
pantalla y teclado. Así envías texto a personas a kilómetros de distancia. No hay torre, router ni proveedor en medio.

El software es de código abierto y se desarrolla en
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore) bajo la
licencia MIT.

## Lo que MeshCore no es {#not}

¿Eres nuevo en la radio? Estas son las cosas que la gente suele esperar de
MeshCore y que no hace.

- **No es internet ni un teléfono.** MeshCore envía mensajes de texto cortos,
  más o menos del largo de un SMS en tu móvil. No hay voz, fotos, vídeo
  ni páginas web, y no puedes llamar a un número de teléfono normal.
- **No es un servicio de emergencias.** Ningún servicio de emergencias se
  compromete a escuchar en la malla. Sabemos que la malla puede funcionar.
  Nadie sabe si funciona en una emergencia.
- **No es instantáneo ni llega a todas partes.** Un mensaje salta de radio en
  radio y puede tardar unos segundos, o no llegar nunca. Que llegue depende de
  los repetidores que tengas cerca, de la altura, los edificios y tu antena.
  Una radio pequeña dentro de casa a menudo no llega a nadie. Un repetidor en
  un tejado llega a kilómetros.
- **No es un servicio que alguien gestione por ti.** No hay proveedor, ni
  servicio de atención, ni promesa de cobertura. La malla existe donde gente
  de la comunidad ha instalado repetidores.
- **No todo lo que circula es privado.** Los mensajes directos van cifrados.
  Pero cualquiera puede leer Public y los canales con hashtag. El nombre de tu
  nodo y la posición que compartes los ve todo el que esté a tu alcance.
  Los [observadores](/network/) envían a mapas públicos lo que oyen. La
  [sección sobre cifrado](#encryption) explica qué sigue siendo privado.
- **No es ilimitado.** Todos en una zona comparten un solo canal de radio, y
  las normas de la [banda de 868 MHz](#band) limitan cuánto tiempo puede
  transmitir cada radio. Cada mensaje quita tiempo de emisión a los demás.
  Por eso los bots, los anuncios frecuentes y los mensajes de prueba ralentizan
  la malla para todos.
- **No es Meshtastic.** Meshtastic es otro sistema que funciona en placas
  muy parecidas. Ninguno de los dos puede comunicarse con el otro.

## La malla en un minuto {#mesh}

Una radio LoRa llega a unos pocos kilómetros en una ciudad, y mucho más lejos
desde una colina o un tejado. Para llegar más lejos, las radios se pasan los
mensajes unas a otras: eso es una *malla*. En MeshCore, unas radios llamadas
*repetidores* se encargan de reenviarlos. Un repetidor que oye un mensaje lo
vuelve a enviar. Así el mensaje puede cruzar toda una región.

La malla no es de nadie. Cada nodo y cada repetidor pertenece a alguien de la
comunidad. La malla llega hasta donde llegan sus repetidores.

## Los tipos de nodo {#roles}

Eliges qué tipo de nodo es cuando le instalas MeshCore. Tu primer nodo es un companion. Además de los 3 de abajo existe el nodo sensor, que mide cosas: mira [para qué lo usa la gente](#uses).

**Companion.** Tu propia radio. Se empareja con la app de MeshCore de tu móvil
o portátil por Bluetooth o USB; algunos tienen su propia pantalla y teclado.
En la app lees y escribes. El companion guarda tus contactos y canales, y
también los mensajes que llegaron mientras la app no estaba conectada. Un companion no reenvía mensajes de otros.

**Repetidor.** Una radio colocada en alto que reenvía los mensajes de todos.
La mayoría funcionan con energía solar. Solo necesitas uno propio donde la
malla todavía no llega. No tiene app propia. Lo configuras por USB, o inicias
sesión con una contraseña y lo gestionas por radio. En la
[guía del repetidor](/repeater-guide/) te explicamos cómo.

**Room server.** Un pequeño tablón de mensajes en la malla. Cuando inicias
sesión, recibes las publicaciones que te perdiste mientras estabas fuera de
alcance, hasta las últimas 32. Solo las guarda en memoria, así que un reinicio
o un corte de luz las borra. Los grupos locales lo usan para sus avisos.

## Cómo encuentra su camino un mensaje {#routing}

Cada nodo tiene una clave secreta y una clave pública. La clave pública es su identidad. Un
nodo se presenta con un *anuncio*: un paquete firmado con su nombre y, si tú
quieres, su posición. Alguien aparece en tus contactos cuando te ha llegado
uno de sus anuncios, o cuando escaneas su código QR. En la app tienes un botón para enviar el tuyo.

Tu primer mensaje a un contacto sale por *inundación*. Cada repetidor que
lo oye lo reenvía una vez y, de paso, añade su propio ID corto. La
respuesta trae de vuelta esa lista de IDs. A partir de ahí, tus mensajes a ese
contacto siguen la ruta registrada, y solo transmiten los repetidores de esa ruta.
Cuando la ruta se rompe, la app vuelve a enviar por inundación. Cada dirección
tiene su propia ruta, así que tus mensajes y las respuestas pueden pasar por
repetidores distintos.

El receptor confirma cada mensaje directo, y tu app lo marca entonces como llegado. A veces solo la confirmación se pierde en el camino de vuelta. La otra persona ya ha leído tu mensaje mientras tu app sigue esperando.

Los mensajes a un canal no tienen una dirección única, así que siempre van por
inundación. Nadie los confirma: no ves quién los recibe, y un nodo fuera de
alcance se los pierde para siempre. Solo un [room server](#roles) guarda las
publicaciones para más tarde.

Los repetidores recuerdan lo que han reenviado hace poco y descartan las copias
que vuelven a llegar por otro camino. Un mensaje puede cruzar hasta 64 repetidores, o 32 si el preajuste usa IDs de
2 bytes.

## Hasta dónde llega un mensaje {#reach}

Los observadores son nodos que informan de lo que oyen a [meshcore-analyzer.eu](https://meshcore-analyzer.eu/). Sus informes muestran hasta dónde llegan los mensajes en la práctica. Estas cifras son del 25 de diciembre de 2026.

Los observadores oyeron unos 590.000 paquetes distintos en 24 horas, de 38 países. Solo en el canal Public, la gente escribió de 7.500 a 9.500 mensajes al día en la semana anterior.

La mayoría de los enlaces son cortos. Más de la mitad de los enlaces entre 2 nodos miden menos de 20 km, y 9 de cada 10 miden menos de 100 km. El enlace más largo desde los Países Bajos que funciona en ambos sentidos alcanza 149 km, hasta Alemania.

La mayoría de los paquetes llegan tras unos pocos saltos. Un salto es un paso de un repetidor al siguiente. La mitad de los anuncios se oyen en 4 saltos o menos, y 9 de cada 10 en 8 o menos.

Así que llegas a tu ciudad y a tu región, y a veces al país vecino. No chateas con la otra punta de Europa, y es a propósito: las [regiones](/guides/settings/) mantienen los mensajes en lo local, lo que deja tiempo de emisión para la gente cercana.

## Cifrado y privacidad {#encryption}

Tus mensajes directos van cifrados de extremo a extremo: solo tú y la otra
persona podéis leerlos. Un repetidor solo ve para quién es un paquete a través
de una pista de 1 byte.

Los canales se cifran con una clave compartida. Quién puede leerlos depende de
quién tenga esa clave:

- **Public** viene configurado en todos los companions. Su clave está publicada,
  así que cualquiera puede leerlo.
- **Los canales hashtag**, como `#utrecht`, sacan su clave de su nombre.
  Cualquiera que conozca el nombre puede unirse, así que trátalos también como
  públicos.
- **Los canales privados** usan una clave aleatoria que compartes tú mismo,
  por ejemplo como código QR.

El nombre del remitente en un mensaje de canal es texto normal. Nadie lo comprueba, así que
cualquiera con la clave puede escribir con cualquier nombre. Un mensaje directo va firmado con
la clave del remitente, por eso ahí sabes quién lo escribió.

Los anuncios van firmados, pero no cifrados. Todos los que estén a tu alcance
ven el nombre de tu nodo y también su posición, si la compartes. Elige un
nombre que no diga más de lo que quieres.

## La banda de 868 MHz en Europa {#band}

En Europa, MeshCore usa una pequeña parte de la banda de 868 MHz que cualquiera puede usar sin licencia. Un *preajuste* es un conjunto de valores de radio ya preparado. El europeo, EU/UK (Narrow), usa 869.618 MHz con un canal de 62.5 kHz. Eso queda dentro de la subbanda 869.40-869.65 MHz, que permite hasta 500 mW e.r.p. Un dispositivo puede emitir ahí como máximo el 10% del tiempo. La [sección legal de la guía del repetidor](/repeater-guide/#legal) tiene los detalles y los límites por país.

Todos los de una zona usan el mismo preset; si no, sus radios no se oyen entre
sí. Algunos países y regiones usan una variante: tu
[grupo local](/community/) sabe cuál.

## Para qué lo usa la gente {#uses}

- Mantenerte en contacto en rutas de senderismo, en el mar y en festivales donde la red móvil
  está saturada o no existe. Esto también funciona
  [sin repetidor](/guides/without-a-repeater/).
- Un canal de reserva para la familia o los vecinos cuando fallan la luz o las redes móviles.
  El 28 de abril de 2025, España y Portugal se quedaron sin luz, en algunos sitios
  hasta 20 horas. [Cuando no hay luz durante días](/guides/power-cut/)
  explica qué preparar antes de que pase.
- Una reserva para las autoridades locales cuando fallan sus redes habituales. En
  Ámsterdam, [Waag y el ayuntamiento](https://waag.org/en/project/nodenet/)
  lo probaron de diciembre de 2025 a mayo de 2026, con 30 nodos MeshCore que
  los vecinos tenían en casa.
  En Drenthe, la [región de seguridad y 2 empresas](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/) pusieron un
  repetidor en la torre de televisión de Hoogersmilde para probarlo.
- Chat local en radios que pertenecen a la propia gente.
- Mantener en contacto a un equipo de búsqueda y rescate donde no hay red móvil.
  MeshCore SAR, una app de la comunidad que está en [Proyectos](/projects/), añade mapas y
  posiciones compartidas.
- Revisar un lugar remoto desde casa. Los repetidores y los nodos sensores informan de
  su tensión de batería y de otras lecturas cuando se lo pides.
- Vigilar un sensor. Un nodo sensor usa el firmware de MeshCore para medir
  cosas. Guarda un historial de su tensión de batería. Si inicias sesión como admin,
  te avisa cuando la batería está baja. Los avisos para otras lecturas los añades tú
  con tu propio código.
- Accionar algo a distancia, como una bomba de agua. Eso lo añades tú al firmware del sensor
  con tu propio código.
- Experimentar con radio, antenas, energía solar y software de código abierto.

Algunas autoridades están montando o probando un sistema de respaldo con MeshCore. Comprobamos
estos ejemplos en noviembre de 2026.

- El ciclón Gabrielle cortó todas las comunicaciones en Tairāwhiti, Nueva Zelanda. En
  septiembre de 2025, la gestión de emergencias de la región designó MeshCore como
  [una de al menos 6 vías de comunicación de respaldo](https://www.scoop.co.nz/stories/AK2509/S00669.htm).
  Además, estaba instalando repetidores solares como red troncal.
- El distrito alemán de Bad Kissingen
  [está montando una red de texto con MeshCore](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html)
  para autoridades, servicios de emergencia e instalaciones críticas. Los parques de
  bomberos son los primeros en conectarse.
- El ayuntamiento de Hilversum, en los Países Bajos,
  [votó 34 a 1 a favor de una prueba](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien)
  con un repetidor en la torre del ayuntamiento. El municipio
  [la evaluará en otoño de 2027](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/).
- 2 regiones de seguridad neerlandesas, que organizan la respuesta ante una crisis,
  experimentan con MeshCore:
  [Limburgo Sur](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  y [Drenthe](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Drenthe dice que aún es pronto para saber cómo o cuándo podría usarlo.
- En Dalfsen, también en los Países Bajos, unos voluntarios
  [gestionan un proyecto piloto junto a los municipios](https://noodnetoverijssel.nl/).
  Usan la radio de voz en primer lugar y MeshCore como segunda capa para texto.

Nadie sabe si la malla que tienes cerca funciona en una emergencia.
