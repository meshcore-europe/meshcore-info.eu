---
title: As mensaxes non chegan
lead: Envías unha mensaxe e a outra persoa nunca a recibe. Mira primeiro se é unha mensaxe directa ou unha canle, e despois revisa as causas dese tipo.
description: As mensaxes de MeshCore non chegan? Revisa os contactos nos dous lados, as rexións nos repetidores, o nome e a chave da canle e o alcance do teu nodo. Comprobado co firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b9c60bca'
  seeded: '2026-12-13'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '9557c96c', 'bf9df677']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', '5e02c996', '2aac749f', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', 'f9cb8da3', '3526eddc', '203ae516', '9f6efd17']
---

Esta páxina segue o firmware 1.19.0 de MeshCore. Comproba primeiro que o teu
nodo ve outros nodos. Se non os ve, comeza por
[sen nodos nin contactos](/support/no-nodes/).

## Non chega unha mensaxe directa {#direct}

**Os dous necesitan ter o outro como contacto.** Un nodo descarta a mensaxe de
alguén que non coñece, e o remitente non se entera. Envía un anuncio por
inundación e pídelle á outra persoa que envíe outro. Así cada un aparece na
lista do outro.

**Os contactos antigos funcionan, os novos nunca.** A primeira mensaxe vai por
inundación. Se leva unha rexión, un repetidor só a reenvía se ten esa rexión.
Unha mensaxe sen rexión pasa, agás que o repetidor bloquee esas mensaxes. As
mensaxes seguintes van por unha ruta aprendida, e ningunha comprobación de
rexión as detén. Pregúntalle ao teu [grupo local](/community/) que rexións teñen
os repetidores da túa zona, e revisa
[a configuración para a túa zona](/guides/settings/#traffic).

**A mensaxe chega, pero a confirmación non.** A outra persoa leu a túa
mensaxe, e a túa app segue á espera. O camiño de volta pode ser máis feble ca o
de ida. Nunha primeira mensaxe, a app do receptor envía a confirmación por
inundación na súa propia rexión. Se a túa rexión e a súa son distintas e ningún
repetidor ten as dúas, a confirmación nunca che chega. Acorda unha rexión co
teu contacto, ou pregúntalle ao teu [grupo local](/community/) cal usar.

**Antes funcionaba e deixou de funcionar.** Unha mensaxe a un contacto coñecido
segue a ruta que aprendeu. Se un repetidor desa ruta desaparece, a mensaxe
pérdese polo camiño. Restablece na app a ruta a ese contacto. Así a seguinte
mensaxe vai por inundación e atopa unha ruta nova.

## Non chega unha mensaxe de canle {#channel}

**Os dous usan a mesma canle.** Unha canle é un nome e unha chave. Nunha canle
hashtag como `#nl`, a chave sae do nome, así que o mesmo nome dá a mesma canle.
Revisa como está escrito, co `#`. Nunha canle privada, os dous necesitan a
mesma chave. En [Atopar canles](/guides/channels/) ves as canles que se oen no
teu país, coas súas chaves.

**Os repetidores da túa zona teñen a rexión da canle.** Unha mensaxe de canle
vai sempre por inundación. Se leva unha rexión, un repetidor que non a ten non
a reenvía, como coa primeira mensaxe directa de arriba. Sen rexión pasa, agás
que o repetidor bloquee esas mensaxes.

## A túa mensaxe non sae {#reach}

Les o que escriben os demais, e ninguén che responde. Así que o teu preset é
correcto: co preset equivocado non oirías nada.

**Mira se un repetidor te oíu.** Na app podes ver cantas veces o teu nodo oíu
un repetidor reenviar a túa mensaxe. Se o oíu, un repetidor preto de ti ten a
túa mensaxe, e iso non di nada do receptor. Unha mensaxe directa recibe unha
confirmación do receptor. Unha mensaxe de canle nunca a recibe.

**Un repetidor chega a ti, e ti non chegas a el.** Un repetidor no alto cunha
boa antena chega a un nodo pequeno. Pero o sinal dese nodo é feble de máis para
oírse sobre o ruído de alí. Un repetidor da túa lista de contactos non sempre
está ao teu alcance: os repetidores reenvían anuncios, ata 8 saltos por
defecto. Nos [mapas](/map/) ves onde están os repetidores. Saca o nodo fóra ou
lévao a unha xanela alta, e comproba que a antena está enroscada. Hai
construtores que informan de antenas vendidas para 868 MHz que están feitas
para 915 MHz. Consulta a [guía de antenas](/guides/antenna/).
[Traza a ruta](/support/reach-repeater/#ping) para ver que salto é feble.

**As túas mensaxes non levan rexión.** Un companion novo non ten ningunha
rexión configurada. En moitas zonas configuran os repetidores para descartar as
mensaxes sen rexión, de inmediato ou despois dun número de saltos. O teu nodo
non filtra por rexión o que recibe, así que segues lendo os demais. Pregúntalle
ao teu [grupo local](/community/) que rexión configurar.

**Configuraches hashes de ruta máis longos.** Os repetidores con firmware 1.13
ou anterior descartan as mensaxes cun hash de ruta de 2 ou 3 bytes. Volve
poñelo en 1 byte na configuración experimental da app e envía de novo.

**A app mostra 10 dBm nun Heltec V4.** É correcto, así que non o subas: o
amplificador da placa convérteo en arredor de 22 dBm.

**Segues sen solución?** Pregúntalle ao teu [grupo local](/community/), ou mira
os outros [problemas](/support/).
