---
title: Começar
lead: De um rádio novo à tua primeira mensagem na mesh. Precisas de um pequeno rádio LoRa, de um computador para lhe instalar o MeshCore e de um telemóvel ou portátil para a app.
description: Instala o MeshCore no teu rádio a partir do navegador, emparelha a app, define a predefinição de rádio e a região que a tua zona usa, e envia a tua primeira mensagem.
eyebrow: 6 passos · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Estes passos seguem o firmware MeshCore 1.19.0. Os nomes dos menus na app podem variar um pouco entre versões.

Estas palavras aparecem em todos os passos:

- Uma **placa** é o pequeno rádio LoRa que compras. O LoRa leva mensagens curtas a longa distância com pouca energia.
- O **firmware** é o software da placa. **Flashar** é instalá-lo lá.
- Um **nó** é uma placa que corre o MeshCore. O teu passa a ser um **companion**: o nó a partir do qual escreves.
- Um **repetidor** é um nó que reencaminha mensagens de outros.

## 1. Escolhe uma placa {#device}

Escolhe na [página de dispositivos](/devices/) uma placa que indique companion. Emparelha-la com o telemóvel ou o portátil por Bluetooth ou USB. Algumas placas têm ecrã e teclado próprios, e funcionam sem telemóvel.

Compra a versão de 868 MHz. A antena que vem na caixa serve.

A tua placa corre Meshtastic agora? O MeshCore substitui-o, e os 2 não conseguem falar um com o outro.

{{< callout type="warning" >}}
Monta a antena antes de ligares o rádio. Um rádio LoRa que transmite sem
antena pode danificar o próprio chip.
{{< /callout >}}

## 2. Instala-lhe o MeshCore {#flash}

1. Liga a placa ao computador com um cabo USB de dados. Alguns cabos só carregam, e então o computador não vê a placa.
2. Abre o [flasher](/firmware/flasher/) no Chrome, Edge ou Opera.
3. Escolhe a tua placa, e **Companion, Bluetooth** como função. Escolhe **Companion, USB** se só a fores usar com um cabo.
4. Escolhe **Instalação limpa** para uma placa nova e carrega em **Ligar e instalar**. Em algumas placas copias antes um ficheiro para a placa; o flasher mostra como.

Escolhe **Atualizar** quando mais tarde instalares uma versão mais recente. Mantém os teus contactos e a tua chave, que é como os outros reconhecem o teu nó. Uma instalação nova apaga os dois.

Pára a meio? Vê [o flasher web não funciona](/support/flasher/).

## 3. Instala a aplicação {#app}

A app oficial do MeshCore corre em Android, iOS, Windows, macOS e Linux. [Apps MeshCore](/apps/) tem ligações para todas as versões e diz quanto custam. Num computador também podes usar [app.meshcore.nz](https://app.meshcore.nz) no Chrome ou Edge, com um cabo USB.

Também gostamos do [KiekR](https://kiekr.app/), uma app de mensagens para telemóvel que também mapeia a cobertura. Está em beta. Os passos seguintes seguem a app oficial.

## 4. Emparelha o teu nó {#pair}

Liga o nó, abre a aplicação e liga-te a ele por Bluetooth. Quando te pedirem
um PIN:

- num nó **com** ecrã, aparece um PIN; escreve esse;
- num nó **sem** ecrã, o PIN é `123456`.

Depois dá um nome ao teu nó. Toda a gente na mesh o pode ver, por isso deixa de fora o teu nome completo e a tua morada, a não ser que os queiras partilhar.

## 5. Define a predefinição e a região da tua zona {#preset}

**A predefinição é obrigatória.** Define a frequência e outros 3 valores de rádio. Com valores diferentes dos nós à tua volta, não ouves nada. Nas definições de rádio da app, escolhe a predefinição que a tua zona usa:

{{< presets >}}

O teu país não está na lista? Então usa **EU/UK (Narrow)**. A tua predefinição não está na app? Escreve os valores dela à mão.

**Define a região se a tua zona usar uma.** Uma região é um código curto para a zona a que uma mensagem se destina, como `nl` para os Países Baixos. Um companion novo não tem nenhuma, e em algumas zonas os repetidores descartam uma mensagem sem região. Nesse caso lês os outros, mas as tuas mensagens não passam.

1. Procura a tua zona nas [definições recomendadas](/guides/settings/), ou pergunta ao teu [grupo local](/community/) que código usar.
2. Introduz o código como região por omissão, nas definições experimentais da app.

A tua zona não usa regiões? Deixa o campo vazio.

## 6. Diz olá {#hello}

1. **Anuncia-te.** Carrega no botão de anúncio na app e escolhe *flood*. Um *anúncio* (advert) é uma mensagem curta com o nome do teu nó. Os repetidores reencaminham um anúncio flood, para que pessoas mais longe te possam adicionar.
2. **Escreve em Public.** Este canal já está na app, e não precisas de contactos para o usar. Toda a gente que recebe a tua mensagem a pode ler.
3. **Dá tempo à tua lista de contactos.** Alguém aparece lá quando o seu anúncio chega até ti. Os repetidores enviam um anúncio flood a cada 47 horas por omissão, por isso uma lista vazia no primeiro dia é normal.
4. **Adiciona alguém à mão.** Não tens de esperar por um anúncio: lê o código QR do nó dessa pessoa com a app. O [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) mostra um na página de cada nó que ouviu.
5. **Envia uma mensagem privada.** Abre um contacto e escreve. A outra pessoa também tem de te ter como contacto.
6. **Adiciona um canal.** Toca nos 3 pontos no canto superior direito da app, escolhe *Add Channel* e depois *Join a Hashtag Channel*, e escreve o nome. Usa `#test` para experimentar. O teu [grupo local](/community/) sabe que canais estão ativos perto de ti, como `#nl`.

Queres conhecer os outros pessoalmente? Vê os [encontros](/meetings/) perto de ti.

## Quando algo não funciona {#troubleshooting}

- **A app não encontra o teu nó, ou o emparelhamento falha.** A placa pode ter a versão USB. Vê [Bluetooth e emparelhamento](/support/bluetooth/).
- **A tua lista de contactos continua vazia ao fim de 2 dias.** Vê [sem nós nem contactos](/support/no-nodes/).
- **Lês os outros, e ninguém responde.** A tua região é a primeira coisa a verificar. Vê [as mensagens não chegam](/support/messages/#reach).
- **Outra coisa.** [Ajuda](/support/) tem uma página por problema, e o teu [grupo local](/community/) conhece a mesh à tua volta.
