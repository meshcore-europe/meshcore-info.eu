---
title: Quando ficas sem eletricidade durante dias
lead: O MeshCore não precisa de internet nem de eletricidade da rede, mas só se o configurares antes do corte. O que deves preparar já e como usar a mesh durante o corte de energia.
description: 'Prepara o MeshCore para um corte de energia longo: carrega e testa o teu companion, conhece o canal do teu grupo local, mantém o teu repetidor a funcionar com bateria ou energia solar e envia menos mensagens durante o corte.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4600a45'
  seeded: '2026-12-18'
  fields: {title: 'd0928dc1', lead: 'c2cd8f40', description: '69fbf406'}
  sections: ['1aeff80d', 'c0199dfb', '420b03c9', 'b1c1ebc7', 'ef224612']
  blocks: ['adb0f29e', 'bed6b0c8', 'c9437770', 'c958a61a', 'f25705d0', '390e3cb9', 'c181d419', 'bd673703', '1e1539fa', 'c0c80516', 'df5bb7e6', '5f9ed6c5']
---

Um companion e um repetidor com bateria continuam a passar mensagens quando
a eletricidade e a internet falham. Isso só funciona se configurares tudo
antes. Durante um corte de energia, não consegues descarregar uma app,
procurar um canal ou comprar uma placa. Esta página baseia-se no firmware
MeshCore 1.19.0.

{{< callout type="warning" >}}
O MeshCore não é um serviço de emergência. Em caso de perigo, liga para o 112.
Ninguém sabe se a mesh perto de ti transmite uma mensagem numa crise: isso
depende dos repetidores à tua volta, das baterias deles e do tráfego.
{{< /callout >}}

## Antes do corte de energia {#before}

- **Configura já o teu companion.** O companion é o nó a partir do qual
  envias mensagens, emparelhado com o teu telemóvel. A app MeshCore comunica
  com ele por Bluetooth, sem internet. Grava o firmware, faz o emparelhamento
  e escolhe hoje a [predefinição](/guides/settings/) da tua zona.
- **Guarda os teus contactos e canais.** Adiciona como contactos as pessoas
  que queres contactar e junta-te aos canais da tua zona. Durante o corte,
  não há nenhum site onde os possas procurar.
- **Combina um canal com quem vive contigo.** Escolhe um canal e uma hora
  para o consultar, por exemplo a cada hora certa. Anota isso em papel.
- **Conhece o teu grupo local.** O teu [grupo local](/community/) sabe que
  repetidores têm bateria e pode ter um canal para estas situações.
  Pergunta já.
- **Carrega e mantém carregado.** Tem uma powerbank para o telemóvel e para
  o companion, e carrega os dois todos os meses. Verifica quanto tempo o teu
  companion funciona com uma carga.
- **Testa.** Envia uma vez por mês uma mensagem a alguém a algumas ruas de
  distância. Assim sabes que funciona antes de precisares.

## O teu repetidor {#repeater}

Um repetidor reencaminha mensagens para todos. Se estiver ligado à rede
elétrica, deixa de funcionar quando a eletricidade falha. Para o manteres a
funcionar:

- **Dá-lhe uma bateria.** Prevê pelo menos 5 a 7 dias sem sol. O
  [guia do repetidor](/repeater-guide/#power) mostra como medir o consumo e
  dimensionar a bateria e o painel.
- **Ativa a poupança de energia.** Com `powersaving on`, o repetidor dorme
  entre pacotes.
- **Garante que o relógio sobrevive.** Um repetidor sem módulo de relógio
  perde a hora a cada corte de energia. Com `clock sync`, acertas a hora a
  partir do telemóvel.

## Durante o corte de energia {#during}

- **Envia menos.** Cada repetidor que ouve a tua mensagem volta a enviá-la,
  e todos partilham o tempo de emissão. Escreve mensagens curtas e não
  repitas uma mensagem que ainda não teve resposta.
- **Fica na tua região.** Envia para a [região](/guides/settings/#traffic)
  mais pequena que chega às pessoas a quem escreves.
- **Poupa as baterias.** Baixa o brilho do ecrã do telemóvel e consulta a
  mesh às horas combinadas em vez de o fazeres o dia todo.
- **Conta com falhas.** Os [mapas de cobertura](/map/) e os analisadores
  precisam de internet e por isso deixam de funcionar. Um repetidor que fica
  sem bateria sai da mesh, e as mensagens podem então seguir outro caminho
  ou não chegar.

## Do que mais precisas {#else}

O MeshCore transmite mensagens de texto curtas. Não substitui um rádio para
as notícias nem uma linha telefónica para os serviços de emergência. O
governo do teu país diz o que mais deves ter em casa, como o
[Denk vooruit](https://www.denkvooruit.nl) nos Países Baixos e o
[BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html)
na Alemanha.

As [orientações sobre a preparação da população](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness)
da Comissão Europeia, de novembro de 2026, sugerem que o plano de cada casa
indique como contactar a família e os amigos quando as redes móveis falham.
A mesh pode ser uma dessas formas, depois de a testares a partir de casa.
As orientações não mencionam nenhum rádio mesh.
