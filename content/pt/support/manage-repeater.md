---
title: Gerir um repetidor
lead: Inicia sessão como admin na app e altera as definições do teu repetidor por rádio, sem teres de subir até ele. Alguns comandos precisam do cabo USB.
description: 'Configurar um repetidor MeshCore à distância: inicia sessão como admin na app, altera as definições pela mesh, acerta o relógio e vê o que precisa de USB. Verificado com o firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98bdd854'
  seeded: '2026-12-12'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '85de7254', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Esta página segue o firmware 1.19.0 do MeshCore. Os nomes dos menus podem
variar um pouco entre versões da app.

Primeiro configuras um repetidor novo por USB: a predefinição, o nome e as
palavras-passe. O [guia do repetidor](/repeater-guide/#config) mostra como.
Quando o repetidor já está na mesh, geres-o de qualquer sítio onde a mesh
chegue.

## Iniciar sessão como admin {#login}

1. Procura o repetidor nos teus contactos e abre-o.
2. Inicia sessão com a palavra-passe de admin. Se ele não responder, vê
   [chegar a um repetidor](/support/reach-repeater/).
3. Abre as definições dele, ou a linha de comandos para escreveres comandos.

No Android e no iOS, a app obriga-te a esperar entre pedidos, a não ser que
desbloqueies a gestão remota com uma compra na app. Nas apps para Windows e
macOS, a gestão remota já vem desbloqueada. Vê
[apps MeshCore](/apps/#cost).

## O que podes alterar {#settings}

Por rádio usas os mesmos comandos que por USB. Estes são os de que mais vais
precisar:

| O quê | Comando |
| --- | --- |
| O nome | `set name <name>` |
| A posição | `set lat <degrees>` e `set lon <degrees>` |
| O relógio, a partir da hora do teu telemóvel | `clock sync` |
| Horas entre anúncios em flood | `set flood.advert.interval <hours>` |
| Anunciá-lo agora | `advert` |
| Reiniciar | `reboot` |

**Usa os valores da tua região.** A tua região pode ter mudado alguns valores
predefinidos, como as horas entre anúncios. As
[definições recomendadas](/guides/settings/) indicam-nos por região, com os
comandos para copiar. A parte [reduzir o tráfego](/guides/settings/#traffic)
vale para todas as regiões.

**Acerta o relógio de vez em quando.** Sem módulo de relógio, o repetidor
perde a hora a cada corte de energia. Com `clock sync`, acertas a hora a
partir do teu telemóvel.

**Atualiza-o sem fios.** Com `start ota`, inicias uma atualização de firmware
nas placas que a suportam. O [guia do repetidor](/repeater-guide/#update) tem
os passos.

## O que precisa de USB {#usb}

Alguns comandos só funcionam por USB, como `set freq` e a reposição de
fábrica `erase`. Se mudares a predefinição por rádio, também podes perder a
ligação: o repetidor deixa de ouvir o teu companion. Muda a predefinição por
USB.

Encontras todos os comandos em [comandos CLI](/guides/cli/), com o que fazem e
o valor inicial de cada um.
