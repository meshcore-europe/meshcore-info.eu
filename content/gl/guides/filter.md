---
title: Filtro de paquetes
lead: 'Evita que o teu repetidor reenvíe lixo: inundacións de lonxe, un bot que nunca para, unha canle ruidosa. Proba primeiro un axuste e despois actívao.'
description: 'O filtro de paquetes do firmware de repetidor DMC: que descarta, axustes listos para un repetidor normal e para un con moito tráfico, cada orde do filtro co seu valor predeterminado e como ver o que descartou.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-18'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', 'ea1c2257', '5c3bb152', '', '9662f282', '', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

Un repetidor (un nodo que reenvía mensaxes) repite todo o que escoita.
Nunha malla con moito tráfico, iso inclúe lixo. Un bot publica cada minuto. Un nodo
reenvía o seu anuncio, o saúdo que permite que outros o atopen, cada poucos minutos.
Chegan mensaxes que percorreron medio país. Cada repetición quítalles tempo de
aire a todos os que tes arredor. Co filtro de paquetes, o teu repetidor
descarta ese tráfico en lugar de reenvialo. Para saber que inunda primeiro a túa
malla, e que axuda ademais do filtro, le
[Fai a malla resistente](/guides/resilient/).

{{< callout type="warning" >}}
O filtro de paquetes forma parte do **firmware de repetidor DMC**, a versión
de repetidor de [Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore).
O MeshCore orixinal non ten filtro de paquetes. Ten `region denyf *` e
`set flood.max.unscoped`, que atopas na páxina [Ordes da CLI](/guides/cli/). Esta
guía segue a versión de desenvolvemento 1.19.0.1 do 5 de decembro de 2026 (`99e4f96`).
A versión estable 1.19.0 non ten `filter snr` nin `filter allow`. Tampouco ten
canles privadas na lista de vixilancia.
{{< /callout >}}

## Que fai o filtro {#what}

O filtro só examina os paquetes que o teu repetidor reenvía por inundación (envíoos
a todos os nodos ao seu alcance). Nunca toca o que envía o propio repetidor
nin os paquetes que seguen unha ruta coñecida cara a un nodo. Tamén pasan as mensaxes directas
e as solicitudes que van ou veñen dos teus propios contactos. Pode descartar:

- paquetes que xa pasaron por tantos repetidores (saltos) como permites, segundo o
  tipo de paquete;
- máis paquetes dun mesmo tipo por minuto dos que permites;
- un anuncio dun nodo que xa enviou outro nas últimas horas;
- inundacións que lle chegaron tan débiles que non importan;
- mensaxes nunha canle que bloqueas;
- todo o que chegou por un repetidor que bloqueas;
- mensaxes de grupo dun remitente concreto ou cunha palabra ou un patrón concretos,
  ou só parte delas;
- mensaxes de grupo danadas, ou cunha data máis atrasada ou adiantada do que
  permites.

O filtro está **desactivado** ata que ti o activas. Configúralo con ordes. Escríbeas
por USB na [consola serie](/firmware/console/) deste sitio. Ou
envíaas desde a aplicación de MeshCore, como se explica na
[guía do repetidor](/repeater-guide/#config).

## Consegue o firmware {#firmware}

Grava **DutchMeshCore Repeater** co flasher da
[DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/). O firmware de
observador de [MQTT no teu observador](/guides/mqtt/) ten o mesmo filtro.

## Próbao primeiro {#dryrun}

En modo de proba (dry-run), o filtro conta cada paquete que descartaría, pero déixao pasar igualmente. Proba así unha configuración antes de que descarte nada:

```text
filter on
filter dryrun on
```

Mentres dry-run está activo, a liña de estado de `filter` remata en `(dry-run)`. Os
contadores indican o que descartaría. Déixao funcionar un día e despois
revísaos (consulta [Que descartou](#stats)). Cando os números che parezan correctos, aplícao de verdade:

```text
filter dryrun off
```

## Configuracións recomendadas {#configs}

### Un repetidor normal {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Pasan ata 20 mensaxes de grupo por minuto e ata 5 mensaxes directas por minuto,
e o filtro descarta as mensaxes de grupo defectuosas. A configuración normal do propio firmware
permite 20 mensaxes directas por minuto. Esta páxina usa as 5 que o firmware aconsella
desde unha inundación de mensaxes directas en xullo de 2026.

### Un repetidor con moito tráfico {#busy}

Para un repetidor nun lugar alto que escoita toda unha rexión, ou para un que sofre
unha inundación:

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

Isto reduce á metade as mensaxes de grupo e os anuncios, e deixa pasar o anuncio de cada nodo
unha vez ao día. Descarta as mensaxes que xa pasaron por 16 repetidores. Despois dun
reinicio, cada nodo consegue pasar un anuncio. A documentación do propio firmware tamén define
aquí `filter hash 2`; esta páxina omíteo (o motivo está en
[Todos os axustes](#settings)).

### Bloquea unha canle ruidosa {#channel}

```text
filter channel add #bot
```

O teu repetidor segue escoitando a canle. Xa non a reenvía a outros
repetidores nin aos companion (os nodos desde os que a xente envía mensaxes). Ata 16 canles.
O nome dunha canle comeza por `#`, ou é `Public`.

As canles comparten un hash de 1 byte, así que arredor de 1 de cada 256 canles ten o mesmo que
`#bot`. O filtro tamén comproba a chave da canle, polo que esas outras canles
seguen pasando. `filter channel add hash #bot` bloquea só polo hash, e por iso
descarta tamén as outras canles.

### Limita a un remitente {#sender}

Un bot que publica demasiado nunha canle que queres conservar:

```text
filter watch add #test
filter sender add Bob 60
```

Agora as mensaxes de Bob na canle Public e en `#test` pasan unha vez por minuto. O resto descártase. O filtro compara o nome que vai na mensaxe, así que un remitente que cambie de nome sáltao.

Unha regra que atrapa de máis, como `filter sender add *` para todos,
pode deixar fóra un remitente:

```text
filter allow add PA1XYZ Public
```

PA1XYZ pasa agora todas as regras de remitente e de texto en Public. Ata 8 excepcións.
Omite a canle para cubrir todas as canles que len as regras.

### Un remitente que cambia de nome {#changing-name}

Algún spam chega cun nome novo en cada mensaxe. Fíxate no que non cambia e escribe a regra para iso.

O nome mantén o comezo e só cambia o número, como `Spammer278`
e despois `Spammer540`. Filtra polo comezo:

```text
filter sender add Spammer*
```

O nome parece sempre o mesmo, pero está escrito con letras semellantes
doutros alfabetos. A túa aplicación mostra un nome; o filtro ve ducias. Cando
o texto non cambia, filtra por unha palabra do texto:

```text
filter text add #SpamSlogan
```

Escolle unha palabra que as mensaxes normais non usen e proba antes a regra con
`filter dryrun on`. Unha regra cunha palabra común tamén descarta mensaxes reais.

### Bloquea un repetidor anterior {#path}

Cando o lixo entra por un repetidor, bloquea o seu prefixo: a primeira
parte do seu ID, en hexadecimal (hex).

```text
filter path add a1b2
filter path list
filter stats path
```

`filter path list` mostra os prefixos que bloqueas, e `filter stats path` canto
descartou cada un. `filter path remove a1b2` volve deixalo pasar.
Un prefixo curto como `a1` tamén bloquea calquera outro repetidor cun ID que empece
por `a1`. Usa o prefixo máis longo que poidas. Ata 8 prefixos.

## Todos os axustes {#settings}

Os tipos de paquete indícanse por número. No repetidor, `filter types` mostra os mesmos
números cos nomes do firmware, como `TXT_MSG` e `GRP_TXT`:

| Número | Tipo | Número | Tipo |
| --- | --- | --- | --- |
| `00` | solicitude | `06` | datos de grupo |
| `01` | resposta | `07` | solicitude anónima |
| `02` | mensaxe directa | `08` | ruta |
| `03` | confirmación | `09` | traza |
| `04` | anuncio | `10` | multiparte |
| `05` | mensaxe de grupo | `11` | control |

| Orde | Que fai | Valor inicial |
| --- | --- | --- |
| `filter on` / `filter off` | Activa ou desactiva o filtro. | desactivado |
| `filter dryrun on` / `off` | Conta os descartes, pero deixa pasar todo igualmente. | desactivado |
| `filter hops <type> <max>` | Descarta un tipo que xa pasou por tantos repetidores, de 0 a 64. | 32 para mensaxes de grupo, 8 para o resto |
| `filter rate <type> <limit> <secs> [soft]` | Deixa pasar como máximo `limit` dun tipo cada `secs`. Con `soft`, o paso redúcese pouco a pouco de `soft` a `limit`. `0` desactiva o límite. | 20 cada 60 s para mensaxes directas e de grupo, 10 para anuncios, 5 para o resto |
| `filter advert <hours>` | Deixa pasar o anuncio de cada nodo unha vez cada tantas horas, ata 720. `filter advert clear` esquece que nodos xa pasaron. | 0 (desactivado) |
| `filter snr <dB>` / `off` | Non reenvía unha inundación recibida por debaixo desta relación sinal/ruído, de -30 a 20. | desactivado |
| `filter channel add <#name>` | Deixa de reenviar unha canle. `filter channel add hash <#name>` bloquea todas as canles co mesmo hash. | ningunha |
| `filter path add <hex>` | Descarta todo o que chegou a través dun repetidor con este prefixo, de 2 a 8 díxitos hex. | ningún |
| `filter sender add <name> [secs] [prob]` | Descarta mensaxes de grupo dun remitente, en Public e nas canles vixiadas. `Bot*` coincide con todos os nomes que comezan por Bot. | ningún |
| `filter text add <word> [secs] [prob]` | Descarta mensaxes de grupo que conteñen unha palabra, en Public e nas canles vixiadas. `^word` só coincide ao comezo, `word$` só ao final. | ningún |
| `filter allow add <sender> [channel]` | Deixa que un remitente salte todas as regras de remitente e de texto, ata 8. | ningún |
| `filter watch add <#name>` | Fai que as regras de remitente e de texto lean tamén esta canle, ata 4. Public lese sempre. `filter watch add <name> <key>` engade unha canle privada pola súa chave, en hex. | Public |
| `filter malformed on` / `off` | Descarta mensaxes de Public baleiras, danadas ou cunha data desviada máis dunha semana (a comprobación da data agarda a que o reloxo estea axustado). | desactivado |
| `filter age <minutes>` / `off` | Descarta mensaxes de grupo cunha data máis atrasada ou adiantada ca este valor, en Public e nas canles vixiadas, de 1 a 10080. | desactivado |
| `filter hash <bytes>` | Descarta paquetes cun ID de ruta máis curto ca este valor, de 1 a 3. | 1 |
| `filter reset` | Volve poñer todos os axustes no seu valor predeterminado. | |

Cada `add` ten un `remove` e un `list`, como `filter channel remove #bot`.
Nas regras de remitente e de texto, `secs` deixa pasar unha mensaxe por cada ese número de segundos.
`prob` aplica a regra só a esa porcentaxe das coincidencias, de 1 a 100. Ata 8
regras de remitente e 8 de texto. Os nomes e as palabras distinguen maiúsculas e minúsculas; un nome ten ata
15 caracteres, unha palabra ata 23.

Un nome ou unha palabra pode ser un patrón. `[0-9]` coincide cun díxito, `{2,4}` repite
entre 2 e 4 veces o que vai diante, e `a|b` coincide cun dos dous. `.{0,6}` coincide
con ata 6 caracteres calquera. Así, `Bot[0-9]{2,4}` colle Bot12, Bot123 e Bot1234.
Un patrón non pode levar espazos: o repetidor parte a orde en cada espazo.
Usa `.{1}` para un espazo, como en `buy.{1}now`.

Estes axustes descartan máis do que agardarías:

- `filter hash 2` descarta case todo o tráfico. Os nodos envían por defecto IDs de ruta
  de 1 byte.
- `filter age` fíase do reloxo do teu repetidor. Axústao con `clock sync` desde a
  aplicación, compróbao con `clock` e empeza cunha marxe ampla: `filter age 60`. Un repetidor
  ao que non chegas pode coller a hora dos anuncios que escoita, con
  `clock mesh on`.

Todos os axustes manteñen o seu valor despois dun reinicio.

## Que descartou {#stats}

`filter` mostra os totais por motivo:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

`filter stats <topic>` mostra o detalle dun axuste. Os temas son
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` e `age`. `filter stats top` mostra o primeiro byte dos ID dos nodos
que provocan máis descartes. Moitos nodos comparten ese byte.
`filter stats air` mostra o tempo de emisión que aforrou o teu repetidor ao non reenviar estes
paquetes.

Os contadores volven a 0 despois dun reinicio e despois de `clear stats`.
