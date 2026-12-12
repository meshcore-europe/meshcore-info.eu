---
title: As mensagens não chegam
lead: Envias uma mensagem e o outro lado nunca a recebe. Vê primeiro se é uma mensagem direta ou de canal, e depois verifica as causas desse tipo.
description: As mensagens do MeshCore não chegam? Verifica os contactos dos dois lados, as regiões nos repetidores, o nome e a chave do canal e o alcance do teu nó. Verificado com o firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b9c60bca'
  seeded: '2026-12-12'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '9557c96c', 'bf9df677']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', '5e02c996', '2aac749f', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', 'f9cb8da3', '3526eddc', '203ae516', '9f6efd17']
---

Esta página segue o firmware 1.19.0 do MeshCore. Verifica primeiro se o teu nó
vê sequer outros nós. Se não vir nenhum, começa por
[sem nós nem contactos](/support/no-nodes/).

## Uma mensagem direta não chega {#direct}

**Cada um precisa de ter o outro como contacto.** Um nó descarta a mensagem de
alguém que não conhece, sem avisar quem a enviou. Envia um anúncio em flood e
pede à outra pessoa que também envie um. Assim, cada um aparece na lista do
outro.

**Os contactos antigos funcionam, os novos nunca.** A primeira mensagem segue
em flood. Se levar uma região, o repetidor só a reencaminha se tiver essa região. Uma
mensagem sem região passa, a não ser que o repetidor as bloqueie. As mensagens
seguintes seguem uma rota aprendida, e nenhuma verificação de região as trava.
Pergunta ao teu [grupo local](/community/) que regiões têm os repetidores à tua
volta e consulta [as definições para a tua zona](/guides/settings/#traffic).

**A mensagem chega, mas a confirmação não.** A outra pessoa leu a tua mensagem
e a tua app continua à espera. O caminho de volta pode ser mais fraco do que o
de ida. Numa primeira mensagem, a app de quem a recebe envia a confirmação em
flood na sua própria região. Se as vossas regiões forem diferentes e nenhum
repetidor tiver as duas, a confirmação nunca te chega. Combina uma região com o
teu contacto, ou pergunta ao teu [grupo local](/community/) qual deves usar.

**Funcionava antes e deixou de funcionar.** Uma mensagem para um contacto
conhecido segue a rota que aprendeu. Se um repetidor dessa rota desaparecer, a
mensagem perde-se pelo caminho. Na app, repõe o caminho para esse contacto.
Assim, a mensagem seguinte vai em flood e encontra uma rota nova.

## Uma mensagem de canal não chega {#channel}

**Usam os dois o mesmo canal.** Um canal é um nome e uma chave. Num canal com hashtag,
como `#nl`, a chave resulta do nome, por isso o mesmo nome dá o mesmo canal.
Confirma como está escrito, com o `#`. Num canal privado, os dois precisam da mesma
chave. Em [Encontrar canais](/guides/channels/) vês os canais ouvidos no teu
país, com as respetivas chaves.

**Os repetidores à tua volta têm a região do canal.** Uma mensagem de canal vai
sempre em flood. Se levar uma região, um repetidor que não tenha essa região não
a reencaminha, tal como na primeira mensagem direta acima. Sem região, passa, a não
ser que o repetidor as bloqueie.

## A tua mensagem não sai {#reach}

Lês o que os outros escrevem, mas ninguém te responde. Portanto, a tua predefinição
está certa: com a errada não ouvirias nada.

**Vê se algum repetidor te ouviu.** Na app, podes ver quantas vezes o teu nó
ouviu um repetidor reencaminhar a tua mensagem. Se ouviu, um repetidor perto de ti
tem a tua mensagem, mas isso nada diz sobre quem a recebe. Uma mensagem direta
recebe uma confirmação de quem a recebe. Uma mensagem de canal nunca recebe confirmação.

**Um repetidor chega até ti, mas tu não chegas até ele.** Um repetidor num
ponto alto, com uma boa antena, chega a um nó pequeno. Mas o sinal desse nó é
demasiado fraco para se ouvir acima do ruído lá em cima. Um repetidor na tua
lista de contactos nem sempre está ao teu alcance: os repetidores reencaminham os
anúncios até 8 saltos, por omissão. Nos [mapas](/map/) vês onde estão os
repetidores. Leva o nó para a rua ou para uma janela alta, e confirma que a
antena está bem enroscada. Alguns construtores relatam antenas vendidas para
868 MHz que são feitas para 915 MHz. Vê o [guia de antenas](/guides/antenna/).
[Traça a rota](/support/reach-repeater/#ping) para ver que salto é fraco.

**As tuas mensagens não levam região.** Um companion novo não tem região
definida. Em muitas zonas, os repetidores estão configurados para descartar
mensagens sem região, logo ou após um certo número de saltos. O teu nó não
filtra por região o que recebe, por isso continuas a ler os outros. Pergunta ao
teu [grupo local](/community/) que região deves definir.

**Definiste hashes de caminho mais longos.** Os repetidores com firmware 1.13 ou
anterior descartam mensagens com um hash de caminho de 2 ou 3 bytes. Volta a
pô-lo em 1 byte nas definições experimentais da app e envia de novo.

**A app mostra 10 dBm num Heltec V4.** Está certo, por isso não o aumentes: o
amplificador da placa eleva-o para cerca de 22 dBm.

**Continuas com problemas?** Pergunta ao teu [grupo local](/community/) ou vê
os outros [problemas](/support/).
