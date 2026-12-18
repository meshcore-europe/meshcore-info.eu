---
title: O web flasher não funciona
lead: O browser não deteta a tua placa, ou a gravação para a meio. Verifica o browser, o cabo e o modo da placa.
description: O web flasher do MeshCore não funciona? Usa o Chrome, o Edge ou o Opera, um cabo de dados e a porta certa. Numa placa nRF52, usa o modo DFU. No Linux, precisas de acesso à porta série. Verificado com o firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '18c721ad'
  seeded: '2026-12-18'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

Esta página corresponde ao firmware 1.19.0 do MeshCore e ao flasher deste site.

## 1. Usa o Chrome, o Edge ou o Opera {#browser}

O [flasher](/firmware/flasher/) comunica com a placa através do suporte de porta
série do teu browser. Abre-o no Chrome, no Edge ou no Opera, num computador.

## 2. Usa um cabo de dados {#cable}

Alguns cabos USB servem só para carregar. Com um desses, a placa recebe energia,
mas o browser nunca a deteta. Experimenta outro cabo e liga-o diretamente ao
computador, sem hub.

## 3. Escolhe a porta certa {#port}

Quando o browser te pedir uma porta, desliga a placa e vê que entrada
desaparece. Essa é a tua placa.

## 4. Põe uma placa nRF52 em modo DFU {#dfu}

As placas com chip nRF52, como as RAK e o Seeed T1000-E, recebem firmware novo
em modo DFU. Em [flasher.meshcore.io](https://flasher.meshcore.io), carrega
primeiro em `Enter DFU mode` e depois grava. Também podes copiar o ficheiro UF2
do [flasher](/firmware/flasher/) para a unidade que a placa mostra em modo DFU.

## 5. No Linux, dá a ti próprio acesso à porta {#linux}

No Linux, o flasher pode falhar com `Failed to open serial port`. O teu
utilizador precisa de acesso à porta:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

As placas que se ligam através do USB do próprio chip, como a Heltec V4, aparecem
antes como `/dev/ttyACM0`. Usa esse nome no comando. Para encontrares a tua, executa
`ls /dev/ttyACM* /dev/ttyUSB*` com a placa ligada e outra vez sem ela. O
nome que desaparece é a tua placa.

Em alternativa, junta-te ao grupo `dialout` e volta a iniciar sessão.

## 6. A gravação correu bem, mas a placa não arranca {#erase}

Em [flasher.meshcore.io](https://flasher.meshcore.io), carrega em `Erase Flash`
e grava de novo. Isto apaga também a chave e os contactos do nó.

**Continuas sem solução?** Pergunta ao teu [grupo local](/community/) ou consulta
os outros [problemas](/support/).
