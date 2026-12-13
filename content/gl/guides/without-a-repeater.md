---
title: Mensaxes en grupo sen repetidor
lead: Nunha andaina, nun barco ou nun campo de festival pode que ningún repetidor chegue ata ti. Os teus nodos seguen oíndose entre si en alcance directo, e un repetidor que leves contigo lévate máis lonxe.
description: 'Usa MeshCore en grupo onde ningún repetidor chega: envía mensaxes en alcance directo, leva o teu propio repetidor ou usa Repeat Mode en 869.495 MHz. Revisado co firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-13'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Esta páxina segue o firmware 1.19.0 de MeshCore.

## En alcance directo {#direct}

Os companions, os nodos desde os que envías mensaxes, óense entre si sen
repetidor cando están en alcance directo. Non necesitas nada máis.

- Pon a todo o mundo no mesmo preset.
- Para as mensaxes directas, cada persoa ten que ter á outra como
  contacto. Envía un anuncio; en alcance, abonda cun anuncio de cero saltos.
- Para todo o grupo, usa unha canle privada cunha chave compartida ou unha
  canle con hashtag.

As paredes, os outeiros e os corpos das persoas reducen o alcance.

## Leva un repetidor {#repeater}

Un repetidor é un nodo que reenvía as mensaxes. Levar o teu propio é a mellor
forma de chegar máis lonxe. Instala o firmware de repetidor nunha placa co
[flasher](/firmware/flasher/). Despois ponlle o teu preset, un nome e un
contrasinal de administración novo. Na [guía do repetidor](/repeater-guide/#config)
tes os pasos.

Colócao o máis alto que poidas: nun pau de tenda, nun mastro ou nun
outeiro. Aliméntao cunha batería externa ou cunha batería.

Os teus propios nodos manteñen a súa configuración normal. Volves estar na
malla en canto tes preto un dos seus repetidores.

- **Rexión.** Un repetidor novo reenvía as mensaxes sen rexión. A app dalgunha
  persoa envía cunha rexión, como rexión predeterminada ou na canle? Engade
  esa rexión ao repetidor ou bórraa na app.
- **Tempo de emisión.** Escribe `set dutycycle 10`. Un repetidor comeza co
  50%, e en Europa o límite nesta banda é do 10%.

Se o repetidor se move, rompe as rutas que aprenderon os teus nodos. Restablece
na app a ruta cara a un contacto ou usa unha canle.

Un [servidor de sala](/guides/room-server/) garda as últimas 32 publicacións
para quen estaba fóra de alcance. Por defecto non repite.

## Repeat Mode {#repeat-mode}

Con Repeat Mode activado, un companion tamén reenvía as mensaxes. Existe desde
o firmware 1.13 e só funciona en 3 frecuencias: 433.000, 869.495 e
918.000 MHz. En Europa só encaixa 869.495 MHz. 433.000 queda xusto por debaixo
da banda sen licenza, e 918 ten un límite moi estrito en boa parte de Europa.

Úsao como último recurso, polos seus límites:

- **Saes da malla.** Ningún preset europeo usa 869.495 MHz. Todo o grupo cambia
  aos mesmos 4 valores de radio, e despois volve aos de antes.
- **Usa unha largura de banda de 62.5 ou 125 kHz.** Con 250 kHz pásaste do bordo
  da banda, que vai de 869.4 a 869.65 MHz.
- **Polo menos un nodo ten Repeat Mode activado.**
- **Mantén o grupo pequeno.** O firmware non limita ata onde se reenvía unha
  mensaxe.
- **Envía pouco.** O límite legal é o 10% do tempo, e un companion non te
  detén antes do 50%.

## Proba na casa {#test}

Configúrao todo antes de saír. Afástate dos demais e mira onde deixan de chegar
as mensaxes. Carga todos os nodos e leva unha batería de reserva.

## Emerxencias {#emergencies}

Non contes con MeshCore para pedir axuda: pode que ninguén estea en alcance, e
ninguén ten por que estar escoitando. Na montaña, leva unha radiobaliza persoal
de localización (PLB). No mar, leva unha PLB e unha radio VHF.
