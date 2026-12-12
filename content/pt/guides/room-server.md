---
title: Configurar um room server
lead: Um room server é um quadro de mensagens para a tua zona. Quem estava fora de alcance entra mais tarde e recebe as publicações que perdeu.
description: 'Configura um room server MeshCore: instala o firmware, define a predefinição, o nome e as palavras-passe, coloca-o onde a mesh o alcança e entra a partir da app. Verificado com o firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'e6b089dc'
  seeded: '2026-12-12'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', 'd5a2ba81', 'a2cac539', 'd9f101ec', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '7e664843', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'ab1e7d03', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Esta página segue o firmware MeshCore 1.19.0.

Uma mensagem num canal só chega a quem está ao alcance nesse momento. Um room
server guarda as publicações. Quando entras, ele envia-te as que perdeste, até
às últimas 32. Um grupo local usa um para avisos e notas de reuniões.

## O que deves saber primeiro {#limits}

- **Guarda as publicações só em memória.** Um reinício ou um corte de energia
  apaga-as. Liga-o a uma alimentação estável.
- **Não retransmite mensagens.** Para isso, coloca um [repetidor](/repeater-guide/)
  numa placa separada.
- **Uma publicação tem no máximo 151 bytes**, um pouco menos do que uma SMS.

## 1. Instala o firmware {#flash}

Serve qualquer placa da [página de dispositivos](/devices/) que indique room server.
Abre o [flasher](/firmware/flasher/), escolhe a tua placa e seleciona
**Room server**.

O firmware MeshCore corre em placas LoRa, não num computador Raspberry Pi.
O código-fonte inclui uma versão de room server para o Raspberry Pi Pico W,
uma pequena placa com microcontrolador.

## 2. Configura-o por USB {#setup}

Deixa a placa ligada ao cabo USB. Abre a [consola série](/firmware/console/)
no Chrome ou no Edge e escreve estes comandos:

| O quê | Comando |
| --- | --- |
| A predefinição da tua zona | `set radio <freq>,<bw>,<sf>,<cr>` |
| O nome dele | `set name <name>` |
| Palavra-passe de administrador | `password <new password>` |
| Palavra-passe de entrada | `set guest.password <password>` |
| A posição dele, opcional | `set lat <lat>` e `set lon <lon>` |
| Reinicia | `reboot` |

Em [Definições recomendadas](/guides/settings/) estão os valores da predefinição de cada zona.
Sem a predefinição certa, o room server não ouve a mesh.

**Muda a palavra-passe de administrador.** No início é `password`, e quem entra
com ela passa a ser administrador. Desde a 1.19 tem de ser diferente da palavra-passe de
entrada.

**Escolhe a palavra-passe de entrada.** A maioria das builds começa com `hello`; `get
guest.password` mostra a tua. Quem a conhece pode ler e publicar. Dá-a
às pessoas que queres na sala.

**Deixa outros ler sem palavra-passe**, se quiseres: com `set allow.read.only on`
qualquer pessoa pode entrar para ler, mas não para publicar. Vem desligado, e nesse caso uma palavra-passe errada
não recebe resposta.

## 3. Coloca-o no sítio {#place}

Põe-no num sítio onde um repetidor da mesh o ouça. Ele envia um anúncio em flood
a cada 47 horas, para que outros o possam adicionar. Escreve `advert` uma vez
depois de o colocares, para ninguém ter de esperar tanto.

## 4. Entra a partir da app {#login}

1. Procura o room server nos teus contactos. Aparece depois de o anúncio dele
   te chegar.
2. Abre-o e entra com a palavra-passe de entrada.
3. As publicações que perdeste chegam uma a uma. Escreve uma publicação como
   uma mensagem num chat.

Com a palavra-passe de administrador também acedes às definições dele. Depois geres
o room server por rádio, com os mesmos comandos que usas por USB. Alguns comandos
só funcionam por USB, como `set freq` e `erase`.

Com `room.post <text>` publicas uma mensagem em nome do próprio room server,
por exemplo um aviso.

Todos os comandos, com o que fazem e o valor inicial, estão em
[Comandos CLI](/guides/cli/).
