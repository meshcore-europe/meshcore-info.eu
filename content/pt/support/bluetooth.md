---
title: A app não encontra o teu nó ou perde a ligação
lead: 'A app MeshCore não vê o teu nó por Bluetooth, o emparelhamento falha ou a ligação cai sempre. Verifica primeiro o firmware: é a causa mais comum.'
description: A app MeshCore não encontra o teu nó por Bluetooth? Verifica o firmware que instalaste, o código de emparelhamento, o emparelhamento antigo no telemóvel e o modo de recuperação. Verificado com o firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Esta página baseia-se no firmware MeshCore 1.19.0.

## 1. Verifica se flashaste o companion Bluetooth {#firmware}

Só o firmware companion para Bluetooth comunica com a app por Bluetooth.

- **Companion USB** funciona apenas por cabo.
- **Repetidor e room server** não têm Bluetooth nenhum. Acedes a eles pela mesh
  a partir do teu companion, ou por USB na
  [consola série](/firmware/console/).

Volta a instalar o firmware com o [flasher](/firmware/flasher/) e escolhe o
companion para Bluetooth.

## 2. O código de emparelhamento {#pin}

A app pede um PIN. Numa placa com ecrã, o PIN aparece no ecrã. Sem ecrã, o
PIN predefinido é `123456`.

## 3. O emparelhamento falha sempre {#pairing}

O teu telemóvel pode ainda guardar um emparelhamento antigo, por exemplo depois
de voltares a instalar o firmware na placa. Remove o nó das definições de
Bluetooth do telemóvel, desliga e volta a ligar o Bluetooth, e emparelha de
novo.

## 4. A ligação cai sempre {#drops}

Mantém o telemóvel perto do nó. No Heltec V3, a antena Bluetooth integrada é
pequena e só tem alcance de poucos metros.

## 5. Nada resulta {#rescue}

**Algumas placas têm um botão de utilizador**, como algumas placas RAK e o
Heltec T114. Mantém-no premido nos primeiros 8 segundos depois de a placa
arrancar, e o companion abre uma consola de recuperação por USB. Na consola em
[flasher.meshcore.io](https://flasher.meshcore.io), `set pin <pin>` define um
novo PIN de Bluetooth e `erase` apaga o dispositivo.

**Começa do zero.** No flasher, apaga a memória flash e volta a instalar o
companion para Bluetooth. Isto apaga também a tua chave e os teus contactos: se
a app ainda se ligar, exporta primeiro as tuas definições e importa-as depois.

**Continuas sem solução?** Pergunta ao teu [grupo local](/community/) ou vê os
outros [problemas](/support/).
