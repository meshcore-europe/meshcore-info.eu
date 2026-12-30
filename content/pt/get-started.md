---
title: Começar
lead: De um rádio novo à tua primeira mensagem na mesh. Precisas de um pequeno rádio LoRa, de um computador para lhe instalar o MeshCore e de um telemóvel ou portátil para a app.
description: Instala o MeshCore no teu rádio a partir do navegador, emparelha a app, define a predefinição de rádio e a região que a tua zona usa, e envia a tua primeira mensagem.
eyebrow: 6 passos · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Estes passos estão escritos para o firmware MeshCore 1.19.0. Na tua versão da app, os menus podem ter nomes um pouco diferentes.

Estas palavras aparecem em todos os passos:

- Uma **placa** é o pequeno aparelho LoRa que compras. O LoRa é uma técnica de rádio que envia mensagens curtas a longa distância e gasta pouca energia.
- O **firmware** é o software que corre na placa. Instalá-lo lá chama-se **flashar**.
- Um **nó** é uma placa com o MeshCore. O nó com que envias as tuas próprias mensagens chama-se **companion**.
- Um **repetidor** é um nó que reencaminha mensagens de outros.

## 1. Escolhe uma placa {#device}

A [página de dispositivos](/devices/) diz para que serve cada placa. Escolhe uma que indique companion. Emparelha-la com o telemóvel ou o portátil por Bluetooth ou USB. Também há placas com ecrã e teclado próprios, e com essas não precisas de telemóvel.

Compra a versão para 868 MHz. Com a antena que vem na caixa podes começar à vontade.

A tua placa tem o Meshtastic agora? Então troca-lo pelo MeshCore. Depois disso já não consegues falar com nós Meshtastic.

{{< callout type="warning" >}}
Monta sempre primeiro a antena e só depois liga a placa. Quando um rádio LoRa transmite sem antena, o chip pode avariar.
{{< /callout >}}

## 2. Instala-lhe o MeshCore {#flash}

1. Liga a placa ao computador com um cabo USB. Se o computador não vir a placa, experimenta outro cabo. Alguns cabos só servem para carregar.
2. Abre o [flasher](/firmware/flasher/) no Chrome, Edge ou Opera.
3. Escolhe a tua placa e depois a função **Companion, Bluetooth**. Se só a fores usar com um cabo, escolhe **Companion, USB**.
4. Numa placa nova, escolhe **Instalação limpa** e carrega em **Ligar e instalar**. Em algumas placas és tu que copias um ficheiro para a placa. O flasher mostra-te então como se faz.

Se mais tarde quiseres uma versão mais recente, escolhe **Atualizar**. Assim ficas com os teus contactos e também com a chave pela qual os outros reconhecem o teu nó. Com uma instalação limpa perdes os dois.

Se não resultar, vê [o flasher web não funciona](/support/flasher/).

## 3. Instala a aplicação {#app}

A app oficial do MeshCore existe para Android, iOS, Windows, macOS e Linux. Em [Apps MeshCore](/apps/) estão todas as versões e quanto custam. Num computador não precisas de instalar nada: abre [app.meshcore.nz](https://app.meshcore.nz) no Chrome ou Edge e liga o teu nó com um cabo USB.

Também gostamos do [KiekR](https://kiekr.app/). Com essa app envias mensagens e vês num mapa onde tens cobertura. O KiekR ainda está em beta e é só para o telemóvel. Os passos seguintes são sobre a app oficial.

## 4. Emparelha o teu nó {#pair}

Liga o teu nó, abre a app e estabelece a ligação por Bluetooth. Se a app pedir um PIN, encontra-lo no ecrã do teu nó. Se o teu nó não tiver ecrã, é `123456`.

Depois dá um nome ao teu nó. Toda a gente na malha vê esse nome, por isso é melhor não usares o teu nome completo nem a tua morada.

## 5. Define a tua predefinição e a tua região {#preset}

O teu rádio tem de usar os mesmos valores que os nós à tua volta, senão não ouves nada. É para isso que servem as **predefinições**: com 1 escolha ficam certos todos os valores. Nas definições de rádio da app, escolhe a predefinição que se usa perto de ti.

{{< presets >}}

Se o teu país não estiver na lista, escolhe **EU/UK (Narrow)**. Se a tua predefinição faltar na app, também podes escrever os valores.

Em algumas zonas também precisas de uma **região**. É um código curto para a zona aonde a tua mensagem deve chegar, como `nl` para os Países Baixos. Um companion novo ainda não tem nenhuma. Nesse caso consegues ler o que os outros escrevem, mas os repetidores que olham para a região não reencaminham as tuas mensagens.

1. Procura a tua zona nas [definições recomendadas](/guides/settings/), ou pergunta ao teu [grupo local](/community/) de que código precisas.
2. Escreve esse código na app como região por omissão. O campo está nas definições experimentais.

Se perto de ti não se usam regiões, deixa o campo vazio.

## 6. Diz olá {#hello}

1. **Mostra que estás aí.** Carrega no botão de anúncio na app e escolhe *flood*. Um *anúncio* (advert) é uma mensagem curta com o nome do teu nó. Os repetidores reencaminham-no, para que pessoas mais longe também te possam adicionar.
2. **Escreve algo em Public.** Esse canal já está na tua app. Não precisas de contactos, e toda a gente que recebe a tua mensagem pode lê-la.
3. **Dá algum tempo à tua lista de contactos.** Só vês alguém depois de receberes um anúncio do nó dessa pessoa. Os repetidores enviam um a cada 47 horas por omissão, por isso no primeiro dia a tua lista ainda pode estar vazia.
4. **Adiciona tu alguém.** Também dá sem anúncio: lê com a app o código QR do nó. Em [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) encontra-lo na página de cada nó que foi ouvido lá.
5. **Envia uma mensagem privada.** Abre um contacto e escreve a tua mensagem. A outra pessoa também tem de te ter como contacto.
6. **Adiciona um canal.** Toca nos 3 pontos no canto superior direito, escolhe *Adicionar Canal* e depois *Juntar-se a um Canal Hashtag*, e escreve o nome. Para um teste, usa `#test`. O teu [grupo local](/community/) sabe que canais há perto de ti, como `#nl`.

Gostavas de conhecer os outros ao vivo? Vê se há um [encontro](/meetings/) perto de ti.

## Quando algo não funciona {#troubleshooting}

- **A app não encontra o teu nó, ou o emparelhamento falha.** Talvez tenhas posto a versão USB na tua placa. Continua a ler em [Bluetooth e emparelhamento](/support/bluetooth/).
- **A tua lista de contactos ainda está vazia ao fim de 2 dias.** Continua a ler em [sem nós nem contactos](/support/no-nodes/).
- **Lês os outros, mas ninguém responde.** Vê primeiro se a tua região está certa. Continua a ler em [as mensagens não chegam](/support/messages/#reach).
- **Outra coisa.** Em [Ajuda](/support/) há uma página para cada problema, e o teu [grupo local](/community/) conhece a malha à tua volta.
