---
title: Filtro de pacotes
lead: 'Impede que o teu repetidor reencaminhe lixo: floods de longe, um bot que nunca para, um canal ruidoso. Experimenta primeiro uma configuração e depois ativa-a.'
description: 'O filtro de pacotes do firmware de repetidor DMC: o que descarta, configurações prontas para um repetidor normal e para um repetidor movimentado, todos os comandos do filtro com o valor predefinido, e como ver o que foi descartado.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-18'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', 'ea1c2257', '5c3bb152', '', '9662f282', '', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

Um repetidor (um nó que passa as mensagens adiante) repete tudo o que ouve.
Numa mesh movimentada, isso inclui lixo. Um bot publica de minuto a minuto. Um nó reenvia
o seu anúncio, a saudação que permite aos outros encontrá-lo, de poucos em poucos minutos.
Chegam mensagens que atravessaram meio país. Cada repetição tira tempo de antena
a todos à tua volta. O filtro de pacotes permite ao teu repetidor descartar
esse tráfego em vez de o passar adiante. Para descobrires primeiro o que inunda a tua mesh,
e o que ajuda além do filtro, vê
[Tornar a mesh resiliente](/guides/resilient/).

{{< callout type="warning" >}}
O filtro de pacotes faz parte do **firmware de repetidor DMC**, a versão de repetidor
do [Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore). O MeshCore
original não tem filtro de pacotes. Tem `region denyf *` e
`set flood.max.unscoped`, na página de [comandos CLI](/guides/cli/). Este
guia segue a versão dev 1.19.0.1 de 5 de dezembro de 2026 (`99e4f96`). A
versão estável 1.19.0 não tem `filter snr`, nem `filter allow`, nem canais
privados na lista de vigilância.
{{< /callout >}}

## O que o filtro faz {#what}

O filtro só analisa os pacotes que o teu repetidor reencaminha por flood
(envio para todos os nós ao alcance). Nunca mexe no que o teu repetidor envia,
nem nos pacotes que seguem uma rota conhecida até um nó. As mensagens diretas
e os pedidos de e para os teus próprios contactos também passam. Pode
descartar:

- pacotes que já passaram por tantos repetidores (saltos) quantos permites,
  por tipo de pacote;
- mais pacotes de um tipo do que permites por minuto;
- um anúncio de um nó que já enviou um nas últimas horas;
- floods que ouviu com um sinal demasiado fraco para contar;
- mensagens num canal que bloqueias;
- tudo o que passou por um repetidor que bloqueias;
- mensagens de grupo de um remetente ou com uma palavra ou um padrão,
  ou só algumas delas;
- mensagens de grupo corrompidas, ou com uma data mais recuada ou mais
  avançada do que permites.

O filtro está **desligado** até o ativares. Configuras o filtro com comandos.
Escreve-os por USB na [consola série](/firmware/console/) deste site. Ou
envia-os a partir da app MeshCore, como no
[guia do repetidor](/repeater-guide/#config).

## Obter o firmware {#firmware}

Instala o **DutchMeshCore Repeater** com o flasher da
[DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/). O firmware de
observer de [MQTT no teu observer](/guides/mqtt/) tem o mesmo filtro.

## Experimenta primeiro {#dryrun}

Em dry-run, o filtro conta cada pacote que descartaria, mas deixa-o passar
na mesma. Testa assim uma definição antes de ela descartar alguma coisa:

```text
filter on
filter dryrun on
```

Com o dry-run ativo, a linha de estado de `filter` termina em `(dry-run)`. As
contagens mostram o que o filtro teria descartado. Deixa-o a correr durante
um dia e depois analisa-as (consulta [O que foi descartado](#stats)). Quando
os números te parecerem certos, aplica o filtro a sério:

```text
filter dryrun off
```

## Configurações recomendadas {#configs}

### Um repetidor normal {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Passam até 20 mensagens de grupo por minuto e até 5 mensagens diretas por
minuto. As mensagens de grupo danificadas são descartadas. A configuração
normal do próprio firmware permite 20 mensagens diretas por minuto. Esta
página usa as 5 que o firmware recomenda desde um flood de mensagens diretas
em julho de 2026.

### Um repetidor movimentado {#busy}

Para um repetidor num local alto que ouve uma região inteira, ou um repetidor
inundado:

```text
filter on
filter malformed on
filter rate 05 10 60
filter rate 02 5 60
filter rate 04 5 60
filter advert 24
filter hops 05 16
filter hops 02 16
filter hops 04 8
```

Esta configuração reduz para metade as mensagens de grupo e os anúncios, e
deixa passar o anúncio de cada nó uma vez por dia. Descarta mensagens que já
passaram por 16 repetidores. Depois de um reinício, cada nó consegue passar
um anúncio. A documentação do próprio firmware também define aqui
`filter hash 2`. Esta página deixa-o de fora (consulta
[Todas as configurações](#settings) para saberes porquê).

### Bloquear um canal ruidoso {#channel}

```text
filter channel add #bot
```

O teu repetidor continua a ouvir o canal. Mas já não o reencaminha para outros
repetidores e companions (os nós de onde as pessoas enviam mensagens).
Até 16 canais. O nome de um canal começa por `#`, ou é `Public`.

Os canais partilham um hash de 1 byte, por isso cerca de 1 canal em cada 256 tem o mesmo que
`#bot`. O filtro também verifica a chave do canal, por isso esses outros canais
continuam a passar. `filter channel add hash #bot` bloqueia só pelo hash e, por isso,
também descarta os outros canais.

### Abrandar um remetente {#sender}

Um bot que publica com demasiada frequência num canal que queres manter:

```text
filter watch add #test
filter sender add Bob 60
```

As mensagens do Bob no canal Public e em `#test` passam agora uma vez por minuto. O resto é descartado. O filtro verifica o nome que vem na mensagem, por isso um remetente que mude de nome escapa ao filtro.

Uma regra que apanha demasiado, como `filter sender add *` para todos,
pode abrir uma exceção para um remetente:

```text
filter allow add PA1XYZ Public
```

O PA1XYZ passa agora por todas as regras de remetente e de texto no canal Public. Até 8 exceções.
Omite o canal para abranger todos os canais que as regras analisam.

### Um remetente que muda de nome {#changing-name}

Há spam que chega com um nome novo em cada mensagem. Repara no que se mantém
igual e escreve a regra com base nisso.

O nome mantém o início e só muda o número, como `Spammer278`
e depois `Spammer540`. Faz corresponder o início:

```text
filter sender add Spammer*
```

O nome parece sempre o mesmo, mas está escrito com letras semelhantes
de outros alfabetos. A tua app mostra um nome; o filtro vê dezenas. Quando
o texto não muda, filtra por uma palavra do texto:

```text
filter text add #SpamSlogan
```

Escolhe uma palavra que as mensagens normais não usam e testa primeiro a regra
com `filter dryrun on`. Uma regra com uma palavra comum também descarta mensagens reais.

### Bloquear um repetidor a montante {#path}

Quando o lixo entra por um repetidor, bloqueia o prefixo dele: a primeira
parte do ID dele, em hexadecimal (hex).

```text
filter path add a1b2
filter path list
filter stats path
```

`filter path list` mostra os prefixos que bloqueias, e `filter stats path`
mostra quanto cada um descartou. `filter path remove a1b2` volta a deixá-lo
passar. Um prefixo curto como `a1` bloqueia também todos os outros
repetidores cujo ID começa por `a1`. Usa o prefixo mais longo que puderes.
Até 8 prefixos.

## Todas as configurações {#settings}

Os tipos de pacote identificam-se por número. No repetidor, `filter types`
mostra os mesmos números com os nomes do firmware, como `TXT_MSG` e `GRP_TXT`:

| Número | Tipo | Número | Tipo |
| --- | --- | --- | --- |
| `00` | pedido | `06` | dados de grupo |
| `01` | resposta | `07` | pedido anónimo |
| `02` | mensagem direta | `08` | caminho |
| `03` | confirmação | `09` | trace |
| `04` | anúncio | `10` | multipart |
| `05` | mensagem de grupo | `11` | controlo |

| Comando | O que faz | Valor inicial |
| --- | --- | --- |
| `filter on` / `filter off` | Liga ou desliga o filtro. | desligado |
| `filter dryrun on` / `off` | Conta os descartes, mas deixa passar tudo na mesma. | desligado |
| `filter hops <type> <max>` | Descarta um tipo que já passou por este número de repetidores, de 0 a 64. | 32 para mensagens de grupo, 8 para os restantes |
| `filter rate <type> <limit> <secs> [soft]` | Deixa passar no máximo `limit` pacotes de um tipo por `secs`. Com `soft`, a passagem diminui aos poucos de `soft` até `limit`. `0` desliga o limite. | 20 por 60 s para mensagens diretas e de grupo, 10 para anúncios, 5 para os restantes |
| `filter advert <hours>` | Deixa passar o anúncio de cada nó uma vez em cada intervalo deste número de horas, até 720. `filter advert clear` esquece os nós que já passaram. | 0 (desligado) |
| `filter snr <dB>` / `off` | Não reencaminha um flood ouvido abaixo desta relação sinal-ruído, de -30 a 20. | desligado |
| `filter channel add <#name>` | Deixa de reencaminhar um canal. `filter channel add hash <#name>` bloqueia todos os canais com o mesmo hash. | nenhum |
| `filter path add <hex>` | Descarta tudo o que passou por um repetidor com este prefixo, de 2 a 8 dígitos hex. | nenhum |
| `filter sender add <name> [secs] [prob]` | Descarta mensagens de grupo de um remetente, no canal Public e nos canais vigiados. `Bot*` apanha todos os nomes que começam por Bot. | nenhum |
| `filter text add <word> [secs] [prob]` | Descarta mensagens de grupo que contêm uma palavra, no canal Public e nos canais vigiados. `^word` só apanha no início, `word$` só no fim. | nenhum |
| `filter allow add <sender> [channel]` | Isenta um remetente de todas as regras de remetente e de texto, até 8. | nenhum |
| `filter watch add <#name>` | Faz as regras de remetente e de texto lerem também este canal, até 4. O canal Public é sempre lido. `filter watch add <name> <key>` acrescenta um canal privado pela chave, em hex. | Public |
| `filter malformed on` / `off` | Descarta mensagens do canal Public vazias, danificadas ou com uma data desfasada mais de uma semana (a verificação da data espera até o relógio estar acertado). | desligado |
| `filter age <minutes>` / `off` | Descarta mensagens de grupo com uma data mais recuada ou mais avançada do que isto, no canal Public e nos canais vigiados, de 1 a 10080. | desligado |
| `filter hash <bytes>` | Descarta pacotes com um ID de caminho mais curto do que isto, de 1 a 3. | 1 |
| `filter reset` | Repõe todas as definições nos valores predefinidos. | |

Cada `add` tem um `remove` e um `list`, como `filter channel remove #bot`.
Nas regras de remetente e de texto, `secs` deixa passar uma mensagem a cada
esse número de segundos. `prob` aplica a regra só a essa percentagem das
correspondências, de 1 a 100. Até 8 regras de remetente e 8 regras de texto.
Os nomes e as palavras distinguem maiúsculas de minúsculas. Um nome tem até
15 caracteres, e uma palavra até 23.

Um nome ou uma palavra pode ser um padrão. `[0-9]` apanha um dígito, `{2,4}` repete
2 a 4 vezes o que vem antes, e `a|b` apanha um ou outro. `.{0,6}` apanha
até 6 caracteres quaisquer. Assim, `Bot[0-9]{2,4}` apanha Bot12, Bot123 e Bot1234.
Um padrão não pode ter espaços: o repetidor parte o comando a cada espaço.
Usa `.{1}` em vez de um espaço, como em `buy.{1}now`.

Estas definições descartam mais do que talvez esperes:

- `filter hash 2` descarta quase todo o tráfego. Por omissão, os nós enviam IDs de caminho de 1 byte.
- `filter age` confia no relógio do teu repetidor. Acerta-o com `clock sync` a partir da app, verifica-o com `clock` e começa com uma margem larga: `filter age 60`. Um repetidor a que não consegues chegar pode tirar a hora dos anúncios que ouve, com `clock mesh on`.

Todas as definições se mantêm depois de um reinício.

## O que foi descartado {#stats}

`filter` mostra os totais por motivo:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

`filter stats <topic>` mostra o detalhe de uma definição. Os tópicos são
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` e `age`. `filter stats top` mostra o primeiro byte dos IDs
dos nós que causam mais descartes. Muitos nós partilham esse byte.
`filter stats air` mostra o tempo no ar que o teu repetidor poupou por não
reencaminhar estes pacotes.

Os contadores voltam a 0 depois de um reinício e depois de `clear stats`.
