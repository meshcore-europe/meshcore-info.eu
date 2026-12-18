---
title: 'Hub and spoke: uma espinha dorsal para a mesh?'
lead: Alguns repetidores em locais altos formam uma espinha dorsal, com pequenas células de companions à volta. Vês aqui o que isso resolveria, porque é que o MeshCore não o consegue fazer hoje e o que te leva lá quase todo o caminho agora.
description: 'Hub and spoke no MeshCore: uma espinha dorsal numa frequência própria ou em 2.4 GHz, com células locais. O que resolveria, o que o impede no firmware 1.19.0 e o que funciona hoje.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '89d3fff4'
  seeded: '2026-12-18'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'c12f568f', '6410a432', '785b33a6']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', 'd36db5ec']
---

A ideia surge sempre que uma mesh local fica cheia. O MeshCore não o
consegue fazer hoje. Com regiões, menos repetidores e mais companions, tens
a maior parte do que a ideia promete, com o firmware que já usas. Esta
página segue o firmware 1.19.0 do MeshCore.

## A ideia {#idea}

O hub and spoke divide a mesh em duas camadas, como os pontos de acesso
Wi-Fi num escritório:

- **A espinha dorsal.** Alguns repetidores em locais altos passam o tráfego
  entre zonas, numa frequência própria ou em 2.4 GHz.
- **As células.** À volta de cada local da espinha dorsal há uma célula de
  cerca de 10 km com 1 a 3 repetidores. As células vizinhas usam
  frequências diferentes e assim não tiram tempo de emissão umas às outras.

Um repetidor reencaminha as mensagens de toda a gente. Um companion é o nó
a partir do qual envias mensagens, emparelhado com o teu telemóvel. Numa
célula, os companions comunicam através dos seus próprios repetidores. Só o
tráfego para destinos mais distantes passa pela espinha dorsal.

## Porque é que agrada {#why}

Todos os nós que se ouvem uns aos outros partilham um canal. Só um deles
pode emitir de cada vez. Cada repetidor emite no máximo 360 segundos por
hora: é o [duty cycle](/repeater-guide/#duty-cycle) de 10%. Numa
predefinição SF7 como Netherlands, uma mensagem curta de canal demora cerca
de 0,23 segundos. Assim, um repetidor reencaminha cerca de 1500 por hora.

Cada flood custa uma emissão por cada repetidor que o ouve. Com 5
repetidores ao alcance uns dos outros, uma mensagem sai 6 vezes. Imagina
uma cidade onde 10 000 pessoas enviam uma mensagem cada uma. A 1500 por
hora, cada repetidor precisa de mais de 6 horas de emissão.

O hub and spoke atua sobre os dois números. Cada célula recebe um canal
próprio. Uma mensagem fica na sua célula, a menos que se destine a mais longe.

## Porque é que o MeshCore não o consegue fazer hoje {#why-not}

**Um nó tem um rádio numa só frequência.** Um repetidor ouve e emite na
frequência que definires. Para passar tráfego entre uma célula e uma
espinha dorsal noutra frequência, precisas de 2 placas ligadas por uma
ponte. O MeshCore tem isso: por cabo série ou por ESP-NOW, a ligação Wi-Fi
da Espressif entre placas ESP32 (`get bridge.type`).

**Uma ponte reencaminha tudo.** A ponte passa para o outro lado o que o seu
repetidor emite. Do outro lado, esse tráfego volta a ser enviado em flood.
Sem [regiões](/guides/settings/#traffic), cada flood de cada célula chega a
todas as outras células e a espinha dorsal não poupa nada. Aqui, o trabalho
é das regiões, e não da frequência separada.

**Os companions não mudam de célula.** Um companion usa a única frequência
que defines na app. O MeshCore não tem forma de pôr um companion numa
célula, nem de o passar para a célula seguinte quando viajas. Ambas as
coisas exigiriam firmware novo em cada companion e uma app que participe.

**A banda tem espaço para 4 canais.** As predefinições europeias do
MeshCore ficam entre 869.40 e 869.65 MHz, com 250 kHz de largura. Aí cabem
4 canais de 62.5 kHz. Cada nó em cada canal tem de cumprir o duty cycle de
10%. Dois rádios na mesma caixa, em canais vizinhos, também se ensurdecem
um ao outro: enquanto um emite, o outro quase não ouve.

**Os 2.4 GHz chegam menos longe.** Na banda de 2.4 GHz, um nó pode irradiar
no máximo 100 mW e.i.r.p., com o ganho da antena incluído. Em 869 MHz, um
repetidor pode irradiar 500 mW e.r.p., numa frequência que chega mais
longe. Para cobrir 10 km, uma ligação de 2.4 GHz precisa de linha de vista
desimpedida e de uma antena parabólica em cada ponta. É uma ligação fixa
entre 2 mastros, e não uma rede que se reorganiza sozinha.

**Ninguém gere a mesh.** Qualquer pessoa pode montar um repetidor, em
qualquer telhado, com qualquer configuração. Uma espinha dorsal só funciona
se os donos dos locais altos se entenderem sobre frequências, regiões e
quem liga a quem. Isso pede um grupo local, e não uma função do firmware.

## O que funciona hoje {#today}

Com o firmware 1.19.0, estes passos dão-te a maior parte do que o hub and
spoke promete:

- **Menos repetidores, mais companions.** Onde a mesh já te chega, um
  companion à janela do sótão não acrescenta tráfego. Um repetidor no mesmo
  sítio acrescenta uma emissão a cada flood. Vê
  [precisas de um?](/repeater-guide/#need)
- **Regiões como células.** Põe cada repetidor só nas regiões que serve.
  Assim, uma mensagem para `nl-ov-zwo` fica nos repetidores desse grupo.
  É a célula, sem frequência própria.
- **Limites de saltos.** Com `set flood.max.unscoped 1` e
  `set flood.max.advert 3`, manténs perto de casa o tráfego sem região. As
  [configurações recomendadas](/guides/settings/#traffic) indicam-nos por
  zona.
- **Locais altos, combinados.** Planeia com o teu [grupo local](/community/)
  os poucos repetidores que ligam as zonas entre si: onde ficam, que regiões
  têm e com que potência emitem.
- **Evita os floods.** Em [Tornar a mesh resiliente](/guides/resilient/)
  vês como detetar um flood e que configuração o trava.

## Fontes {#sources}

- Referência de comandos do MeshCore 1.19.0:
  [ponte, regiões e limites de saltos](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- 869.40 a 869.65 MHz: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
  Anexo 1, banda h1.7. Vê os [limites legais](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  cláusula 4.3.2.2: no máximo 20 dBm (100 mW) e.i.r.p. Verificado a 15 de dezembro de 2026.
