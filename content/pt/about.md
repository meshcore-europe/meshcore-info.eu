---
title: O que é o MeshCore?
lead: O MeshCore envia mensagens de texto por rádio, de nó em nó. Funciona sem internet e sem assinatura.
description: O MeshCore envia mensagens de texto por rádio LoRa, de nó em nó, sem internet nem assinatura. Tipos de nó, encaminhamento, encriptação e a banda de 868 MHz.
eyebrow: MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '12801d33'
  seeded: '2026-12-25'
  fields: {title: '06eda66b', lead: 'c0174569', description: '545865a8', eyebrow: '559ddc16'}
  sections: ['665d8e7c', '9e1e2d85', '0a55792c', '8bcb0f35', 'efbcc998', 'ed7ee065', '99466d49', '179c1163', 'e6b1bf13']
  blocks: ['b44e13e7', '55e4248c', 'c0324d05', 'b20e61c3', 'b7b981e6', '68ed3005', 'cabeb32d', 'b2ca68ba', '29800589', '62e5cecb', '0d0e2a8b', '0596f602', 'eec63bed', '183a79e4', '47910535', '1decc88c', '4c1e2720', 'da56063f', 'fad1588e', '52e0859f', '446e9527', 'aabff6fd', '10998bc8', 'ba7c6c43', 'a51c9c99', '431021a0', '83c03732', 'e908ca85', '8f79fbf9', 'd4b49252', '3323d83e', '857c37dc', '10d44ee6', 'bd238f09', '794792be', 'd0a691ed', '1a490368', '8bfa5fee', '053d85bc']
---

O MeshCore é software livre para pequenos rádios LoRa. O LoRa é uma técnica de rádio
que envia pequenas quantidades de dados a longas distâncias, com muito pouca energia. Um rádio com MeshCore
chama-se *nó*. Emparelhado com a app no teu telemóvel ou portátil, ou com o seu próprio
ecrã e teclado, envia texto a pessoas a quilómetros de distância. Não há torre, router nem operador pelo meio.

O software é open source e é desenvolvido em
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore) sob a licença
MIT.

## O que o MeshCore não é {#not}

És novo no mundo da rádio? Estas são as coisas que as pessoas mais vezes
esperam do MeshCore e que ele não faz.

- **Não é a internet nem um telefone.** O MeshCore envia mensagens de texto
  curtas, mais ou menos do tamanho de uma SMS no teu telemóvel. Não há voz,
  fotos, vídeo nem sites, e não consegues contactar um número de telefone normal.
- **Não é um serviço de emergência.** Nenhum serviço de emergência garante
  que está à escuta na mesh. Sabemos que a mesh pode funcionar. Se funciona
  numa emergência, ninguém sabe.
- **Não é instantâneo, nem chega a todo o lado.** Uma mensagem salta de rádio
  em rádio e pode demorar alguns segundos, ou nem chegar. Se passa ou não
  depende dos repetidores à tua volta, da altura, dos edifícios e da tua
  antena. Um rádio pequeno dentro de casa muitas vezes não chega a ninguém;
  um repetidor num telhado chega a quilómetros.
- **Não é um serviço que alguém gere por ti.** Não há fornecedor, apoio ao
  cliente nem promessa de cobertura. A mesh existe onde pessoas da comunidade
  instalaram repetidores.
- **Nem tudo o que lá passa é privado.** As mensagens diretas são cifradas, mas qualquer
  pessoa pode ler o Public e os canais com hashtag. O nome do teu nó e a
  posição que partilhas ficam visíveis para todos ao alcance.
  Os [observadores](/network/) enviam o que ouvem para mapas públicos. A
  [secção sobre cifragem](#encryption) explica o que fica privado.
- **Não é ilimitado.** Numa zona, todos partilham um único canal de rádio, e
  as regras da [banda de 868 MHz](#band) limitam quanto tempo cada rádio pode
  emitir. Cada mensagem tira tempo de emissão a todos os outros. Por isso,
  bots, anúncios frequentes e mensagens de teste tornam a mesh mais lenta
  para todos.
- **Não é o Meshtastic.** O Meshtastic é outro sistema que corre praticamente
  nas mesmas placas. Os dois não conseguem comunicar entre si.

## A mesh num minuto {#mesh}

Um rádio LoRa chega a alguns quilómetros numa cidade, e muito mais longe a
partir de um monte ou de um telhado. Para irem mais longe, os rádios
retransmitem as mensagens uns dos outros: isso é uma *mesh*. No MeshCore, quem
retransmite são rádios chamados *repetidores*. Quando um repetidor ouve uma
mensagem, volta a enviá-la, e assim ela pode atravessar uma região inteira.

A mesh não tem dono. Cada nó e cada repetidor pertence a alguém da comunidade.
A mesh chega até onde chegam os repetidores dessas pessoas.

## Os tipos de nó {#roles}

Escolhes que tipo de nó é quando lhe instalas o MeshCore. O teu primeiro nó é um companion. Além dos 3 abaixo existe o nó sensor, que mede coisas: vê [para que é que as pessoas o usam](#uses).

**Companion.** O teu próprio rádio. Emparelha-se com a app MeshCore no teu
telemóvel ou portátil por Bluetooth ou USB. Alguns têm ecrã e teclado
próprios. É na app que lês e escreves. O companion guarda os teus contactos e
canais, e as mensagens que chegaram enquanto a app estava desligada. Um
companion não retransmite mensagens de outras pessoas.

**Repetidor.** Um rádio instalado num sítio alto que retransmite mensagens para
todos. A maioria funciona a energia solar. Só precisas de ter um teu onde a
mesh ainda não chega. Não tem app própria. Configura-lo por USB, ou entras com
uma palavra-passe e geres o repetidor por rádio. O
[guia do repetidor](/repeater-guide/) mostra como.

**Room server.** Um pequeno quadro de mensagens na mesh. Quando entras,
recebes as publicações que perdeste enquanto estavas fora de alcance, até às
últimas 32. Guarda-as só em memória, por isso um reinício ou um corte de
energia apaga-as. Um grupo local usa um para avisos.

## Como uma mensagem encontra o caminho {#routing}

Cada nó tem uma chave secreta e uma chave pública. A chave pública é a sua
identidade. Um nó apresenta-se com um *anúncio*: um pacote assinado com o seu
nome e, se quiseres, a sua posição. Alguém aparece nos teus contactos depois de
te chegar um dos anúncios dessa pessoa, ou quando lês o código QR dela. A app
tem um botão para enviares o teu.

A tua primeira mensagem para um contacto é enviada como *flood*. Cada repetidor
que a ouve retransmite-a uma vez e acrescenta-lhe o seu próprio ID curto. A
resposta traz essa lista de IDs de volta. A partir daí, as tuas mensagens para
esse contacto seguem o caminho registado, e só os repetidores desse caminho
transmitem. Quando o caminho falha, a app volta a fazer flood. Cada sentido
tem o seu próprio caminho, por isso as tuas mensagens e as respostas podem
passar por repetidores diferentes.

O destinatário confirma cada mensagem direta, e a tua app marca-a então como entregue. Às vezes só a confirmação se perde no caminho de volta. A outra pessoa já leu a tua mensagem enquanto a tua app ainda espera.

As mensagens para um canal não têm um endereço único, por isso vão sempre em flood. Ninguém as confirma: não vês quem as recebeu, e um nó fora de alcance perde-as para sempre. Só um [room server](#roles) guarda as publicações para mais tarde.

Os repetidores lembram-se do que retransmitiram há pouco e descartam as cópias que voltam a chegar por outra via. Uma mensagem pode atravessar até 64 repetidores, ou 32 quando a predefinição usa IDs de 2 bytes.

## Até onde chega uma mensagem {#reach}

Os observadores são nós que comunicam o que ouvem ao [meshcore-analyzer.eu](https://meshcore-analyzer.eu/). Os seus relatórios mostram até onde as mensagens chegam na prática. Estes números são de 25 de dezembro de 2026.

Os observadores ouviram cerca de 590 000 pacotes diferentes em 24 horas, de 38 países. Só no canal Public, as pessoas escreveram 7 500 a 9 500 mensagens por dia na semana anterior.

A maioria das ligações é curta. Mais de metade das ligações entre 2 nós tem menos de 20 km, e 9 em cada 10 têm menos de 100 km. A ligação mais longa a partir dos Países Baixos que funciona nos dois sentidos chega a 149 km, até à Alemanha.

A maioria dos pacotes chega ao fim de poucos saltos. Um salto é um passo de um repetidor para o seguinte. Metade de todos os anúncios é ouvida em 4 saltos ou menos, e 9 em cada 10 em 8 ou menos.

Por isso chegas à tua cidade e à tua região, e por vezes ao país vizinho. Não conversas com o outro lado da Europa, e isso é de propósito: as [regiões](/guides/settings/) mantêm as mensagens locais, o que deixa tempo de emissão para quem está perto.

## Encriptação e privacidade {#encryption}

As tuas mensagens diretas são encriptadas de ponta a ponta: só tu e a outra
pessoa as conseguem ler. Um repetidor só vê a quem se destina um pacote através
de uma pista de 1 byte.

Os canais são encriptados com uma chave partilhada. Quem os pode ler depende de
quem tem essa chave:

- O **Public** vem configurado em todos os companions. A chave está publicada,
  por isso qualquer pessoa o pode ler.
- Os **canais com hashtag**, como `#utrecht`, tiram a chave do próprio nome.
  Quem souber o nome pode entrar, por isso trata-os também como públicos.
- Os **canais privados** usam uma chave aleatória que tu próprio partilhas, por
  exemplo como código QR.

O nome de quem envia uma mensagem num canal é texto simples. Nada o verifica,
por isso qualquer pessoa com a chave pode escrever com qualquer nome. Uma mensagem
direta vai assinada com a chave de quem a envia, por isso aí sabes quem a escreveu.

Os anúncios são assinados mas não encriptados. O nome do teu nó, e a posição se
a partilhares, ficam visíveis para todos ao alcance. Escolhe um nome que não
diga mais do que queres.

## A banda de 868 MHz na Europa {#band}

Na Europa, o MeshCore usa uma pequena parte da banda de 868 MHz que qualquer pessoa pode usar sem licença. Uma *predefinição* é um conjunto pronto de valores de rádio. A europeia, EU/UK (Narrow), usa 869.618 MHz com um canal de 62.5 kHz. Fica dentro da sub-banda 869.40-869.65 MHz, que permite até 500 mW e.r.p. Um dispositivo pode emitir aí no máximo 10% do tempo. A [secção legal do guia do repetidor](/repeater-guide/#legal) tem os detalhes e os limites por país.

Todos numa zona usam o mesmo preset, senão os rádios não se ouvem uns aos
outros. Alguns países e regiões usam uma variante: o teu
[grupo local](/community/) sabe qual.

## Para que é usado {#uses}

- Manter o contacto em caminhadas, no mar e em festivais onde a rede móvel
  está sobrecarregada ou não existe. Isto também funciona
  [sem repetidor](/guides/without-a-repeater/).
- Um canal de reserva para a família ou os vizinhos quando a eletricidade ou as
  redes móveis falham. A 28 de abril de 2025, Espanha e Portugal ficaram sem
  eletricidade, em alguns sítios até 20 horas.
  [Quando a eletricidade falha durante dias](/guides/power-cut/) mostra o que
  deves preparar antes de isso acontecer.
- Uma reserva para as autoridades locais quando as suas redes habituais falham. Em
  Amesterdão, a [Waag e a cidade](https://waag.org/en/project/nodenet/)
  testaram isto de dezembro de 2025 a maio de 2026, com 30 nós MeshCore que
  os moradores tinham em casa.
  Em Drenthe, a [região de segurança e 2 empresas](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/)
  instalaram um repetidor na torre de TV de Hoogersmilde para o testar.
- Conversas locais em rádios que são das próprias pessoas.
- Manter uma equipa de busca e salvamento em contacto onde não há rede móvel.
  O MeshCore SAR, uma app da comunidade em [Projetos](/projects/), acrescenta
  mapas e posições partilhadas.
- Verificar um local remoto a partir de casa. Os repetidores e os nós de
  sensores enviam a tensão da bateria e outras leituras quando lhes pedes.
- Vigiar um sensor. Um nó de sensor corre o firmware do MeshCore para fazer
  medições. Guarda um histórico da tensão da bateria. Se entrares como admin,
  ele avisa-te quando a bateria fica fraca. Acrescentas alertas para outras
  leituras com o teu próprio código.
- Ligar ou desligar algo à distância, como uma bomba. Acrescentas isso ao
  firmware do sensor com o teu próprio código.
- Fazer experiências com rádio, antenas, energia solar e software open source.

Algumas autoridades estão a montar ou a testar um sistema de reserva baseado no MeshCore.
Verificámos estes exemplos em novembro de 2026.

- O ciclone Gabrielle cortou todas as comunicações em Tairāwhiti, na Nova Zelândia. Em
  setembro de 2025, a proteção civil da região apontou o MeshCore como
  [uma de pelo menos 6 formas de reserva para comunicar](https://www.scoop.co.nz/stories/AK2509/S00669.htm).
  Também estava a construir repetidores solares como espinha dorsal da rede.
- O distrito alemão de Bad Kissingen
  [está a construir uma rede de texto assente no MeshCore](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html)
  para as autoridades, os serviços de emergência e as infraestruturas críticas. Os quartéis de
  bombeiros são os primeiros a ligar-se.
- A assembleia municipal de Hilversum, nos Países Baixos,
  [aprovou um teste por 34 votos contra 1](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien),
  com um repetidor na torre da câmara municipal. O município
  [vai avaliá-lo no outono de 2027](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/).
- 2 regiões de segurança neerlandesas, que organizam a resposta a uma crise, estão
  a testar o MeshCore:
  [Limburgo do Sul](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  e [Drenthe](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Drenthe diz que ainda é cedo para saber como ou quando o poderá usar.
- Em Dalfsen, também nos Países Baixos, há voluntários que
  [levam a cabo um projeto-piloto em conjunto com os municípios](https://noodnetoverijssel.nl/).
  Usam o rádio de voz em primeiro lugar e o MeshCore como segunda camada, para texto.

Ninguém sabe se a mesh perto de ti funciona numa emergência.
