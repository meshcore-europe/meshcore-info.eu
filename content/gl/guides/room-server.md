---
title: Configurar un servidor de sala
lead: Un servidor de sala é un taboleiro de mensaxes para a túa zona. Quen estaba fóra de alcance entra máis tarde e recibe as publicacións que perdeu.
description: 'Configura un servidor de sala de MeshCore: instala o firmware, axusta o preset, o nome e os contrasinais, colócao onde chegue a malla e entra desde a app. Revisado co firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '1a336daa'
  seeded: '2026-12-25'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', '7d2b6306', 'a2cac539', '78f9240f', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '1a58570e', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'e8cd46fa', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Esta páxina segue o firmware 1.19.0 de MeshCore.

Unha mensaxe nunha canle só chega a quen está ao alcance nese momento. Un
servidor de sala garda as publicacións. Cando entras, envíache as que
perdiches, ata as últimas 32. Un grupo local úsao para avisos e actas de
reunións.

## Que debes saber antes {#limits}

- **Só garda as publicacións na memoria.** Un reinicio ou un corte de corrente bórraas. Dálle unha alimentación estable.
- **Por defecto non repite.** Para iso, pon un [repetidor](/repeater-guide/) nunha placa á parte.
- **Unha publicación admite ata 151 bytes**, un pouco menos ca unha mensaxe de texto.

## 1. Instala o firmware {#flash}

Serve calquera placa da [páxina de dispositivos](/devices/) que inclúa
servidor de sala. Abre o [instalador](/firmware/flasher/), escolle a túa placa
e selecciona **Room server**.

O firmware de MeshCore funciona en placas LoRa, non nun ordenador Raspberry
Pi. O seu código fonte ten unha versión de servidor de sala para a Raspberry
Pi Pico W, unha pequena placa con microcontrolador.

## 2. Configúrao por USB {#setup}

Deixa a placa conectada ao cable USB. Abre a [consola serie](/firmware/console/) en Chrome, Edge ou Opera e escribe estes comandos:

| Que | Comando |
| --- | --- |
| O preset da túa zona | `set radio <freq>,<bw>,<sf>,<cr>` |
| O seu nome | `set name <name>` |
| Contrasinal de administración | `password <new password>` |
| Contrasinal para unirse | `set guest.password <password>` |
| A súa posición, opcional | `set lat <lat>` e `set lon <lon>` |
| Reiniciar | `reboot` |

En [Axustes recomendados](/guides/settings/) tes os valores do preset de cada
zona. Sen o preset correcto, o servidor de sala non escoita a malla.

**Cambia o contrasinal de administración.** De inicio é `password`, e quen
entre con el pasa a ser administrador. Desde a 1.19 ten que ser distinto do
contrasinal para unirse.

**Escolle o contrasinal para unirse.** Na maioría das versións vén como `hello`; `get
guest.password` amosa o teu. Quen o coñeza pode ler e publicar. Compárteo
coas persoas que queres na sala.

**Deixa que outras persoas lean sen contrasinal**, se queres: con
`set allow.read.only on` calquera pode entrar para ler, pero non para publicar.
Vén desactivado de inicio, así que un contrasinal incorrecto non recibe resposta.

## 3. Colócao {#place}

Ponno onde o escoite un repetidor da malla. Envía un anuncio por inundación
cada 47 horas, para que outras persoas o poidan engadir. Escribe `advert` unha
vez despois de colocalo, para que ninguén teña que esperar tanto.

## 4. Entra desde a app {#login}

1. Busca o servidor de sala nos teus contactos. Aparece despois de que che
   chegue o seu anuncio.
2. Ábreo e entra co contrasinal para unirse.
3. As publicacións que perdiches chegan unha a unha. Escribe unha publicación
   como unha mensaxe nun chat.

Co contrasinal de administración tamén accedes aos seus axustes. Entón
xestionalo por radio, cos mesmos comandos ca por USB. Algúns comandos só
funcionan por USB, como `set freq` e `erase`.

Con `room.post <text>` publicas unha mensaxe como o propio servidor de sala,
por exemplo un aviso.

En [Comandos CLI](/guides/cli/) tes todos os comandos, co que fai cada un e o
seu valor inicial.
