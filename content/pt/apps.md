---
title: Apps MeshCore
lead: Encontra a app MeshCore para o teu telemóvel ou computador. A app oficial funciona em Android, iOS, Windows, macOS e Linux, e no browser.
description: Que app MeshCore funciona no teu telemóvel ou computador. A app oficial para Android, iOS, Windows, macOS, Linux e a web, quanto custa, e outras apps como a KiekR. Verificado com a app 1.52.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-12'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

Esta página baseia-se na app oficial MeshCore 1.52.0, verificada a 2 de dezembro
de 2026, e no firmware MeshCore 1.19.0.

A app comunica com o teu próprio rádio, o *companion*: o nó a partir do qual
envias mensagens. Sem companion, a app não tem por onde enviar nada. Escolhe na
[página de dispositivos](/devices/) uma placa que indique companion.

## A app oficial {#official}

É o Liam Cottle quem faz a app oficial MeshCore. A mesma app funciona em todas
as plataformas. Em [meshcore.io](https://meshcore.io) encontras ligações para
todas as versões.

| Plataforma | Onde a obter |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android), ou o APK na [página de transferências](https://files.liamcottle.net/MeshCore/) |
| iPhone e iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 ou posterior |
| Windows, macOS, Linux | [A página de transferências](https://files.liamcottle.net/MeshCore/) |
| Browser | [app.meshcore.nz](https://app.meshcore.nz) no Chrome ou no Edge, sem nada para instalar |

O telemóvel liga-se ao teu companion por Bluetooth. A app web liga-se por um
cabo USB. Instala o firmware de companion correspondente: o
[flasher](/firmware/flasher/) tem um para Bluetooth e outro para USB.
Em [Começar](/get-started/) vais de uma placa nova até à tua primeira mensagem.

## Quanto custa {#cost}

A app é gratuita, e não tens de comprar nada para enviar mensagens. Em Android
e iOS, uma compra dentro da app elimina o tempo de espera quando geres um
repetidor ou room server pelo rádio. Nas versões para Windows e macOS, esta
função vem desbloqueada sem custos.

A app oficial não é open source. O firmware é, sob a licença MIT.

## Outras apps {#others}

Outros criadores fazem estas apps. Cada uma tem a sua própria página,
com as transferências e o suporte. Todas comunicam com um companion MeshCore.

### Para enviar mensagens {#messaging}

- A [KiekR](https://kiekr.app/) é uma app de telemóvel para mensagens. Também
  cria mapas de cobertura e pode enviar o que ouve para analisadores. Está em
  beta: Android no Google Play, iPhone através do TestFlight.
- A [MeshCore Open](https://github.com/zjs81/meshcore-open) é uma app open
  source para Android, iOS, Windows, macOS e Linux. A versão web só funciona
  por USB.
- A [MeshCore One](https://github.com/Avi0n/MeshCoreOne) é uma app nativa para
  iPhone, iPad e Mac.
- A [mesh-client](https://github.com/Colorado-Mesh/mesh-client) é uma app de
  computador para macOS, Linux e Windows. Também comunica com rádios
  Meshtastic e Reticulum.
- A [mc-webui](https://github.com/MarekWo/mc-webui) acrescenta uma interface
  web ao meshcore-cli, para enviares mensagens a partir do browser.

### Para uma tarefa específica {#tasks}

- A [Mesh-Hunter](https://mesh-hunter.eu/) regista cada pacote que o teu
  companion ouve, com a tua posição GPS. Vais a pé ou de carro até à
  origem do tráfego indesejado.
- A [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  cria mapas de cobertura em Android enquanto andas a pé ou de carro.
- A [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) é uma app offline
  para equipas de busca e salvamento, com mensagens, voz, imagens, mapas e
  localizações partilhadas.
- Com o [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) envias e
  lês mensagens na linha de comandos, por Bluetooth, USB ou TCP.
- A [integração com o Home Assistant](https://github.com/meshcore-dev/meshcore-ha)
  liga o teu companion ao Home Assistant, por USB, Bluetooth ou TCP.

Em [Projetos](/projects/) encontras mais ferramentas baseadas no MeshCore.

## Algo não funciona? {#help}

A app não encontra o teu nó, ou o emparelhamento falha: consulta
[a app não encontra nem mantém o teu nó](/support/bluetooth/).
