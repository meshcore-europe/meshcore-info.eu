---
title: Filtre de paquets
lead: 'Evita que el teu repetidor reenviï brossa: inundacions des de lluny, un bot que no para mai, un canal sorollós. Primer prova una configuració i després activa-la.'
description: 'El filtre de paquets del firmware de repetidor DMC: què descarta, configuracions a punt per a un repetidor normal i un de molt transitat, cada ordre del filtre amb el seu valor predeterminat i com veure què ha descartat.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-19'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', 'ea1c2257', '5c3bb152', '', '9662f282', '', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

Un repetidor (un node que retransmet els missatges) repeteix tot el que sent.
En una malla amb molt de trànsit, això inclou brossa. Un bot publica cada minut. Un node reenvia
el seu anunci, la salutació que permet que els altres el trobin, cada pocs minuts.
Arriben missatges que han travessat mig país. Cada repetició treu
temps d'emissió a tothom qui t'envolta. Amb el filtre de paquets, el teu repetidor descarta
aquest trànsit en lloc de retransmetre'l. Per saber primer què inunda la teva malla,
i què ajuda a més del filtre, consulta
[Fes la malla resilient](/guides/resilient/).

{{< callout type="warning" >}}
El filtre de paquets forma part del **firmware de repetidor DMC**, la versió per a repetidors
de [Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore). El MeshCore
estàndard no té filtre de paquets. Té `region denyf *` i
`set flood.max.unscoped`, a la pàgina [Ordres de la CLI](/guides/cli/). Aquesta
guia es basa en la versió de desenvolupament 1.19.0.1 del 5 de desembre de 2026 (`99e4f96`). La
versió estable 1.19.0 no té `filter snr`, ni `filter allow`, ni canals privats
a la llista de vigilància.
{{< /callout >}}

## Què fa el filtre {#what}

El filtre només mira els paquets que el teu repetidor reenvia per inundació (els envia
a tots els nodes a l'abast). No toca mai el que envia el teu repetidor,
ni els paquets que segueixen una ruta coneguda cap a un node. Els missatges directes i les
peticions que van als teus contactes o en vénen també passen. Pot descartar:

- paquets que ja han passat per tants repetidors (salts) com permets, per
  tipus de paquet;
- més paquets d'un tipus per minut dels que permets;
- un anunci d'un node que ja n'ha enviat un en les últimes hores;
- inundacions que ha sentit massa febles per tenir-les en compte;
- missatges d'un canal que bloqueges;
- tot el que ha arribat a través d'un repetidor que bloqueges;
- missatges de grup d'un remitent o amb una paraula o un patró, o només
  una part d'aquests;
- missatges de grup trencats, o amb una data més enrere o més endavant del
  que permets.

El filtre està **desactivat** fins que l'activis. El configures amb ordres. Escriu-les
per USB a la [consola sèrie](/firmware/console/) d'aquest lloc web. També
pots enviar-les des de l'app de MeshCore, tal com explica la
[guia del repetidor](/repeater-guide/#config).

## Aconsegueix el firmware {#firmware}

Grava **DutchMeshCore Repeater** amb el flasher de la
[DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/). El firmware d'observador
de [MQTT al teu observador](/guides/mqtt/) té el mateix filtre.

## Prova'l primer {#dryrun}

En mode dry-run, el filtre compta cada paquet que descartaria, però el deixa passar igualment. Prova així una configuració abans que descarti res:

```text
filter on
filter dryrun on
```

Mentre el dry-run està activat, la línia d'estat de `filter` acaba en `(dry-run)`. Els
comptadors indiquen què hauria descartat. Deixa'l funcionar un dia i després
consulta'ls (mira [Què ha descartat](#stats)). Quan els números et semblin correctes, fes-lo
efectiu:

```text
filter dryrun off
```

## Configuracions recomanades {#configs}

### Un repetidor normal {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Passen fins a 20 missatges de grup per minut i fins a 5 missatges directes per minut.
El filtre descarta els missatges de grup malmesos. La configuració normal del mateix firmware
permet 20 missatges directes per minut. Aquesta pàgina adopta els 5 que el firmware
aconsella des d'una inundació de missatges directes el juliol de 2026.

### Un repetidor amb molt de trànsit {#busy}

Per a un repetidor situat en un lloc alt que sent tota una regió, o per a un que pateix
una inundació:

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

Aquesta configuració redueix a la meitat els missatges de grup i els anuncis, i deixa passar l'anunci de cada node
un cop al dia. Descarta els missatges que ja han passat per 16 repetidors. Després d'un
reinici, cada node pot fer passar un anunci. La documentació del mateix firmware també hi posa
`filter hash 2`. Aquesta pàgina no ho fa (el motiu és a
[Totes les opcions](#settings)).

### Bloqueja un canal sorollós {#channel}

```text
filter channel add #bot
```

El teu repetidor continua sentint el canal. Ja no el retransmet a altres
repetidors ni als companions (els nodes des dels quals la gent envia missatges). Fins a 16 canals.
El nom d'un canal comença per `#`, o és `Public`.

Els canals comparteixen un hash d'1 byte, així que 1 canal de cada 256 té el mateix que
`#bot`. El filtre també comprova la clau del canal, així que aquests altres canals
continuen passant. `filter channel add hash #bot` bloqueja només pel hash, i per tant
també descarta els altres canals.

### Frena un remitent {#sender}

Un bot que publica massa sovint en un canal que vols conservar:

```text
filter watch add #test
filter sender add Bob 60
```

Ara els missatges de Bob al canal Public i a `#test` passen un cop per minut; la resta es descarta. El filtre es basa en el nom que hi ha al missatge, així que un remitent que es canvia el nom se'l salta.

Una regla que filtra massa, com ara `filter sender add *` per a tothom,
pot fer una excepció per a un remitent:

```text
filter allow add PA1XYZ Public
```

Ara PA1XYZ supera totes les regles de remitent i de text al canal Public. Fins a 8 excepcions.
Si no indiques el canal, l'excepció cobreix tots els canals que llegeixen les regles.

### Un remitent que canvia de nom {#changing-name}

Hi ha spam que arriba amb un nom nou a cada missatge. Fixa't en què no
canvia i fes la regla a partir d'això.

El nom conserva el principi i només canvia el número, com ara `Spammer278`
i després `Spammer540`. Fes coincidir el principi:

```text
filter sender add Spammer*
```

El nom sembla el mateix cada vegada, però s'escriu amb lletres semblants
d'altres alfabets. La teva app mostra un sol nom; el filtre en veu desenes. Quan
el text no canvia, fes coincidir una paraula del text:

```text
filter text add #SpamSlogan
```

Tria una paraula que no surti als missatges normals i prova primer la regla amb
`filter dryrun on`. Una regla amb una paraula habitual descarta també missatges reals.

### Bloqueja un repetidor previ de la ruta {#path}

Quan la brossa entra per un repetidor, bloqueja'n el prefix: la primera
part del seu ID, en hexadecimal (hex).

```text
filter path add a1b2
filter path list
filter stats path
```

`filter path list` mostra els prefixos que bloqueges, i `filter stats path` quant
ha descartat cadascun. `filter path remove a1b2` el torna a deixar passar.
Un prefix curt com `a1` també bloqueja tots els altres repetidors amb un ID que comenci
per `a1`. Fes servir el prefix més llarg que puguis. Fins a 8 prefixos.

## Totes les opcions {#settings}

Els tipus de paquet s'indiquen amb un número. Al repetidor, `filter types` mostra els mateixos
números amb els noms del firmware, com ara `TXT_MSG` i `GRP_TXT`:

| Número | Tipus | Número | Tipus |
| --- | --- | --- | --- |
| `00` | petició | `06` | dades de grup |
| `01` | resposta | `07` | petició anònima |
| `02` | missatge directe | `08` | ruta |
| `03` | confirmació | `09` | traça |
| `04` | anunci | `10` | multipart |
| `05` | missatge de grup | `11` | control |

| Ordre | Què fa | Valor inicial |
| --- | --- | --- |
| `filter on` / `filter off` | Activa o desactiva el filtre. | off |
| `filter dryrun on` / `off` | Compta els descarts, però ho deixa passar tot igualment. | off |
| `filter hops <type> <max>` | Descarta un tipus que ja ha passat per tants repetidors, de 0 a 64. | 32 per als missatges de grup, 8 per a la resta |
| `filter rate <type> <limit> <secs> [soft]` | Deixa passar com a màxim `limit` paquets d'un tipus cada `secs`. Amb `soft`, en deixa passar cada cop menys entre `soft` i `limit`. `0` desactiva el límit. | 20 cada 60 s per als missatges directes i de grup, 10 per als anuncis, 5 per a la resta |
| `filter advert <hours>` | Deixa passar l'anunci de cada node un sol cop en aquest nombre d'hores, fins a 720. `filter advert clear` oblida quins nodes ja han passat. | 0 (off) |
| `filter snr <dB>` / `off` | No retransmet una inundació rebuda per sota d'aquesta relació senyal-soroll, de -30 a 20. | off |
| `filter channel add <#name>` | Deixa de retransmetre un canal. `filter channel add hash <#name>` bloqueja tots els canals amb el mateix hash. | cap |
| `filter path add <hex>` | Descarta tot el que ha arribat a través d'un repetidor amb aquest prefix, de 2 a 8 dígits hex. | cap |
| `filter sender add <name> [secs] [prob]` | Descarta els missatges de grup d'un remitent, al canal Public i als canals vigilats. `Bot*` coincideix amb tots els noms que comencen per Bot. | cap |
| `filter text add <word> [secs] [prob]` | Descarta els missatges de grup que contenen una paraula, al canal Public i als canals vigilats. `^word` només coincideix al principi, `word$` només al final. | cap |
| `filter allow add <sender> [channel]` | Exclou un remitent de totes les regles de remitent i de text, fins a 8. | cap |
| `filter watch add <#name>` | Fa que les regles de remitent i de text també llegeixin aquest canal, fins a 4. Les regles sempre llegeixen el canal Public. `filter watch add <name> <key>` afegeix un canal privat per la seva clau, en hex. | Public |
| `filter malformed on` / `off` | Descarta els missatges de Public buits, trencats o amb una data desviada més d'una setmana (la comprovació de la data espera que el rellotge estigui configurat). | off |
| `filter age <minutes>` / `off` | Descarta els missatges de grup datats més enrere o més endavant d'aquest marge, al canal Public i als canals vigilats, d'1 a 10080. | off |
| `filter hash <bytes>` | Descarta els paquets amb un ID de ruta més curt que aquest, d'1 a 3. | 1 |
| `filter reset` | Torna tots els paràmetres al valor per defecte. | |

Cada `add` té un `remove` i un `list`, com ara `filter channel remove #bot`.
A les regles de remitent i de text, `secs` deixa passar un missatge cada tants segons.
`prob` aplica la regla només a aquest percentatge de les coincidències, d'1 a 100. Pots tenir fins a 8
regles de remitent i 8 de text. Els noms i les paraules distingeixen majúscules i minúscules. Un nom té fins a
15 caràcters, i una paraula, fins a 23.

Un nom o una paraula poden ser un patró. `[0-9]` coincideix amb un dígit, `{2,4}` repeteix
el que hi ha al davant de 2 a 4 vegades, i `a|b` coincideix amb qualsevol dels dos. `.{0,6}` coincideix
amb fins a 6 caràcters qualssevol. Així, `Bot[0-9]{2,4}` captura Bot12, Bot123 i Bot1234.
Un patró no pot contenir cap espai: el repetidor divideix l'ordre a cada espai.
Fes servir `.{1}` per a un espai, com en `buy.{1}now`.

Aquests paràmetres descarten més del que potser esperes:

- `filter hash 2` descarta gairebé tot el trànsit. Per defecte, els nodes envien identificadors de ruta d'1 byte.
- `filter age` es refia del rellotge del teu repetidor. Ajusta'l amb `clock sync` des de
  l'app, comprova'l amb `clock` i comença amb un marge ampli: `filter age 60`. Un repetidor
  al qual no pots accedir pot prendre l'hora dels anuncis que sent, amb
  `clock mesh on`.

Tots els paràmetres es conserven després de reiniciar.

## Què ha descartat {#stats}

`filter` mostra els totals per motiu:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

`filter stats <topic>` mostra el detall d'un paràmetre. Els temes són
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` i `age`. `filter stats top` mostra el primer byte dels ID de node
que causen més descarts. Molts nodes comparteixen aquest byte.
`filter stats air` mostra el temps d'emissió que el teu repetidor ha estalviat perquè no ha retransmès
aquests paquets.

Els comptadors tornen a començar de 0 després d'un reinici i després de `clear stats`.
