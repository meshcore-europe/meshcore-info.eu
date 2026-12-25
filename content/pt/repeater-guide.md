---
title: Guia do repetidor
lead: Um repetidor num ponto alto retransmite as mensagens para todos à sua volta, numa cidade ou num vale inteiro. Escolhe um local, alimenta-o com energia solar, configura-o e cumpre a lei.
description: 'Planeia, alimenta, configura e opera legalmente um repetidor MeshCore na Europa: escolha do local, dimensionamento solar, definições CLI, limites de potência e de ciclo de trabalho a 868 MHz.'
eyebrow: 868 MHz · até 500 mW · sem licença
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'dc269d66'
  seeded: '2026-12-25'
  fields: {title: '4608abcd', lead: 'bc670c65', description: '9e483ce5', eyebrow: '9fd33416'}
  sections: ['a991144a', '53c838fd', 'ede40fa5', '29faa3e7', '53a826f0', 'b9991666', '6011f584', 'b6f31ccc', 'ec903c7d', '4476f476', '92beca03', '17634750', 'cadf6024', 'e9cc6834', '2e6e59ca', 'cc266810']
  blocks: ['154bfe2c', 'ed2b1adf', '432543ee', '4e140e98', '6256f960', 'd0f7543a', '9ef3580f', '945e5c87', 'f10f753e', 'd0ef4c21', '3476aef7', '1bab7bec', 'a0457619', '2b9fab3b', 'b13d1947', 'c2bad16f', '636edc86', 'c2d6bcd1', '1cea1a15', '7f12b175', '98874949', '96d1ebad', 'dbd9fa1f', '0d2b5202', 'ca7fb880', '9958aad3', '73642ab6', 'cca1bbdf', '64ef011d', '797cf601', '8265af24', 'b2b5e54d', 'e57141b3', 'fbe995bb', 'a116fdfc', 'dd084dc7', 'a3836de0', '410efb21', 'f5c0c0ac', 'e7f16724', 'd3af2600', 'efd2aa3c', '1665c889', '2b1d995b', '992bed82', 'e34f0968', '6555ea61', '62eb1543', '002619f6', '061fdd52', '40cff582', 'bdc66db0', 'b59f248c', '7184bd63', 'de5a24f9', '351f01e0', '48c7422f', '9d3c0836', '50af0550', 'dd7c556b', '240126df', 'bba068a3', '81a475b8', 'a53e42b5', '36ff1db4', 'e4ca8602', 'e4594afd', '3b24b8e9', '58330858', '68f2966e', 'd7418228', '23536e60', 'cbc5c2d1', '2ea02ba9', '92540256', '6e21f681', 'a8c12311', '3382ae7f', 'cdeafb0f', '7cf2bc81']
---

Os repetidores sustentam a mesh. Os companions, os rádios a partir dos quais envias mensagens, não
reencaminham mensagens. Por isso, sem
repetidores só chegas às pessoas ao teu alcance direto. Um repetidor no sítio
certo alarga a mesh para todos à sua volta. Este guia baseia-se no firmware MeshCore
1.19.0.

Antes de começares, fala com o teu [grupo local](/community/). O grupo sabe onde falta cobertura, [que predefinição se usa na tua zona](/guides/settings/) e como dar nome aos repetidores. Procura repetidores perto de ti nos [mapas de cobertura](/map/) e diz olá nos [canais](/guides/channels/) públicos ou locais.

## Precisas de um? {#need}

Um repetidor reencaminha todas as mensagens flood que ouve, e todos os repetidores
ao alcance partilham o mesmo tempo de emissão. Onde a mesh já chega até ti, mais um
repetidor acrescenta tráfego, não cobertura. Um companion colocado no alto, numa
janela do sótão ou numa varanda, pode ser tudo aquilo de que precisas.

Mais repetidores no mesmo sítio não dividem o trabalho. Cada um que ouve uma
mensagem volta a enviá-la, depois de uma curta espera aleatória. Com 5 repetidores ao
alcance uns dos outros, uma mensagem sai 6 vezes, e cada repetidor gasta nela o seu
próprio [duty cycle](#duty-cycle). Um sexto repetidor nesse sítio não deixa passar mais
nenhuma mensagem. Só acrescenta uma sétima emissão. Os repetidores só criam espaço
onde transportam mensagens diferentes: onde não se ouvem uns aos outros, ou em
[regiões](/guides/settings/#traffic) diferentes. Em
[hub and spoke](/guides/hub-and-spoke/) explicamos porque é que uma espinha dorsal
separada, com células à volta, ainda não resolve isto.

Instala um repetidor onde falta cobertura:

- os [mapas de cobertura](/map/) não mostram nenhum repetidor perto de ti, ou só mostram repetidores que o teu companion não ouve;
- o teu grupo local diz que a zona precisa de um.

Um mapa mostra onde estão os repetidores, não se o teu companion chega até eles.
Confirma isso antes de decidires:

- **Descobre nós próximos.** Esta ferramenta da app MeshCore pede aos
  repetidores ao teu alcance direto que respondam e mostra quão bem cada um
  te ouve. O teu companion precisa do firmware 1.10.0 ou mais recente.
- **Anda pela zona.** Leva o teu companion pela área, faz ping aos
  repetidores e envia mensagens de teste. Onde elas deixam de passar,
  falta cobertura.
- **Segue uma mensagem de teste.** Envia uma mensagem num canal e procura-a
  num [analisador](/map/). O analisador mostra que repetidores a reencaminharam.

Numa zona movimentada, o teu repetidor ouve muitos outros. Nesse caso, pode bastar uma
[potência de emissão](#erp) mais baixa, e assim evitas que o teu repetidor
acrescente tráfego em zonas distantes.

## Escolhe um local {#site}

A altura vale mais do que a potência. O LoRa a 868 MHz propaga-se melhor com linha de vista desimpedida. Colinas, edifícios e árvores densas tiram muito mais alcance do que uns miliwatts a mais conseguem recuperar.

- **Procura altura.** Um telhado, um mastro, um edifício alto ou uma colina cobrem muito mais
  do que o parapeito de uma janela. Mesmo poucos metros acima dos telhados vizinhos já ajudam.
  Como exemplo, vê os [locais que a DTIS usa](https://www.dtis.io/locaties) nos
  Países Baixos: 30 repetidores, entre 10 e 208 m de altura. Em Drenthe, há um repetidor
  na [torre de TV de Hoogersmilde](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/).
- **Mantém a antena desimpedida.** Monta-a acima das beiras do telhado, longe de
  metal, caleiras e outras antenas.
- **Verifica o que se vê.** Ferramentas como o [HeyWhatsThat](https://www.heywhatsthat.com/)
  mostram o que se avista a partir de um local. A app MeshCore
  [calcula até onde chega um repetidor nesse local](#check-site).
- **Deixa espaço livre.** Um caminho de rádio precisa de espaço livre à volta da linha direta,
  e não só da própria linha. A 868 MHz, esse espaço é de cerca de 20 m à volta do
  meio de um caminho de 5 km. Num caminho de 20 km é de cerca de 40 m.
- **Pede autorização.** Obtém o consentimento do dono do telhado ou do mastro e combina
  como vais aceder ao repetidor para manutenção. Envia-lhe
  [Um repetidor no teu edifício](/guides/host-a-repeater/). O guia responde às perguntas
  do dono e tem um acordo curto para assinar.

### Verificar um local na app {#check-site}

A versão 1.33 ou posterior da app MeshCore tem estas ferramentas em **Tools**, no
menu. Funcionam sem rádio ligado.

- **Line of Sight** desenha o terreno entre 2 pontos e o espaço de que o sinal
  precisa acima dele. Mantém premidos 2 pontos no mapa, ou toca em repetidores.
- **Antenna Coverage** mostra no mapa o que uma antena em 1 ponto consegue alcançar.
  Mantém premido um ponto ou toca num repetidor. Junta mais pontos para comparar locais.

Num computador, escolhe **Add Point** no menu da ferramenta e escreve as coordenadas.

Ambas as ferramentas partem de uma antena a 5 m no teu local, por isso
indica a altura que prevês nas definições da ferramenta. A Antenna Coverage parte
de uma antena recetora a 1 m. Sem um rádio ligado, a Line of Sight parte dos
915 MHz: indica a frequência da tua [predefinição](/guides/settings/) nas definições da ferramenta.

As ferramentas calculam a partir de dados de altitude e não testam o teu rádio. Verifica tu mesmo as árvores e os edifícios novos. Depois, leva um companion ao local e vê que repetidores ele ouve.

Uma [medição em Bonn](https://github.com/mclab-hbrs/lora-bonn) mostra porquê.
Sensores em camiões do lixo enviaram mensagens LoRa a 9 recetores em telhados durante
230 dias. À mesma distância, o sinal diferia muitas vezes por um fator de dez de uma
rua para a seguinte. Um cálculo com dados detalhados de altura não o previa
melhor do que uma fórmula simples. A maioria das mensagens chegou de cerca de 3 km, a
mais distante de 13 km, com as definições do LoRaWAN e não as do MeshCore.

![Line of Sight na app MeshCore: o terreno entre 2 pontos e o espaço de que o sinal precisa acima dele](/media/guides/line-of-sight.webp)

![Antenna Coverage na app MeshCore: a área que uma antena numa colina consegue alcançar, mostrada num mapa](/media/guides/antenna-coverage.webp)

## Hardware {#hardware}

- **Placa.** Escolhe uma placa nRF52 de baixo consumo, como a
  [Heltec T114](/devices/), a RAK WisBlock ou o SenseCAP Solar Node. As placas
  ESP32 gastam mais energia (a página de dispositivos marca-as como High). Isso
  torna difícil alimentá-las com energia solar.
- **Antena.** Usa uma antena feita para 868 MHz, montada na vertical. O
  [guia de antenas](/guides/antenna/) trata de tipos, conectores, cabo e
  montagem. O ganho da antena conta para o limite legal de potência. Vê
  [Limites legais](#legal).
- **Cabo.** Usa um cabo coaxial curto, ou então cabo de baixas perdas. A 868 MHz,
  alguns metros de cabo fino podem fazer-te perder metade da potência.
- **Caixa.** Uma caixa estanque (IP65 ou melhor) com bucim, um respiro ou
  furo de drenagem contra a condensação, e cor clara ou uma proteção contra o sol.
  As baterias sofrem com o calor e não podem ser carregadas abaixo de zero.
- **Raios.** Uma antena num telhado é um alvo. Segue as regras locais de
  ligação à terra, ou monta-a onde um raio não chegue à instalação elétrica
  do edifício.

**Vê montagens completas.** A comunidade checa reúne
[montagens de repetidores](https://meshcore.cz/en:hardware:stavby) com as peças,
os preços e uma avaliação do risco de incêndio. São exemplos, e a wiki não as
verificou. As baterias podem incendiar-se: só faças uma tu mesmo se perceberes
de eletrónica.

## Energia e dimensionamento solar {#power}

Um repetidor solar tem de sobreviver às semanas mais escuras do inverno. Liga primeiro a poupança de energia: depois de `powersaving on`, o repetidor dorme entre pacotes. Funciona em placas nRF52 e em placas ESP32 cujo firmware não tenha bridge. Depois dimensiona a bateria e o painel:

1. **Mede o consumo.** Liga o repetidor já configurado a um medidor de energia USB durante um dia. Lê a energia consumida em watts-hora (Wh). O tráfego na tua zona altera o valor, por isso mede no local, se puderes.
2. **Acrescenta reserva.** Planeia a capacidade da bateria para pelo menos 5 a 7 dias sem sol útil.
3. **Vê quanto sol tens no inverno.** A [ferramenta PVGIS](https://re.jrc.ec.europa.eu/pvg_tools/en/) da UE, gratuita, mostra quanta energia um painel produz por mês em qualquer local. Usa o mês com menos sol.
4. **Dimensiona o painel.** O painel tem de repor o consumo de cada dia nesse pior mês, com margem para as perdas de carregamento.

Um exemplo prático, com valores hipotéticos: um repetidor que consome 1 Wh por dia precisa de uma bateria de pelo menos 7 Wh para uma semana de reserva, cerca de 2 Ah de capacidade útil a 3.7 V. Se o PVGIS indicar que um painel de 1 W no teu local dá 0.5 Wh por dia em dezembro, precisas de um painel de pelo menos 2 W. Com 3 a 5 W, ficas com margem para nuvens, neve e envelhecimento.

### Inclina o painel {#panel}

O sol de inverno anda baixo, por isso um painel deitado apanha pouca luz. Vira-o
para sul e inclina-o entre 60 e 70°. A neve também escorrega mais cedo.

É isto que cada watt de painel produz num dia médio de dezembro:

| Local | Na horizontal | Inclinado a 60° |
| --- | --- | --- |
| Roma | 1,34 Wh | 3,13 Wh |
| Munique | 0,71 Wh | 1,85 Wh |
| Amesterdão | 0,37 Wh | 1,08 Wh |
| Estocolmo | 0,08 Wh | 0,54 Wh |
| Trondheim | 0,01 Wh | 0,08 Wh |
| Tromsø | 0 Wh | 0 Wh |

Calculado com o PVGIS 5.2 para um painel virado a sul, com 14% de perdas. Árvores,
edifícios e neve reduzem estes valores. Última verificação: 3 de dezembro de 2026.

**No extremo norte**, o sol não chega para manter um repetidor durante o inverno. Perto
de Tromsø, não dá nada em dezembro e janeiro, seja qual for o ângulo. Escolhe um local
com eletricidade da rede, ou conta com que o repetidor pare até o sol voltar.

### Adapta o painel à placa {#panel-voltage}

Volts a mais podem danificar a entrada solar de uma placa. Verifica o limite da tua placa
antes de comprares um painel:

- A placa de base RAK19007 aceita
  [no máximo 5,5 V](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/).
- Para a Heltec T114, a Heltec aconselha
  [um painel de cerca de 5 V](https://heltec.org/project/mesh-node-t114/).
- A Heltec MeshSolar precisa de um painel de
  [18 a 24 V](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf).

Um painel de 12 V precisa de um carregador próprio, entre o painel e a bateria.

## Configura-o {#config}

**Flasha.** Usa o [flasher](/firmware/flasher/) e escolhe **Repetidor** como função da tua placa. Vê [Começar](/get-started/#flash) para os passos do flash.

**Configura por USB.** Com o repetidor ainda ligado ao computador, abre a [consola série](/firmware/console/) deste site, ou [config.meshcore.io](https://config.meshcore.io). Também podes usar qualquer terminal série a 115200 baud. Os comandos mais importantes:

| O quê | Comando |
|---|---|
| Muda a palavra-passe de administrador | `password <new password>` |
| Palavra-passe para convidados, que podem ler o estado | `set guest.password <password>` |
| Palavra-passe para ler também os sensores, desde a 1.19 | `set ro.password <password>` |
| Dá-lhe um nome | `set name <name>` |
| Predefinição de rádio: frequência, largura de banda, SF, CR (reinicia para aplicar) | `set radio <freq>,<bw>,<sf>,<cr>` |
| Limite de duty cycle, em percentagem | `set dutycycle 10` |
| Potência de emissão do chip de rádio, em dBm | `set tx <dBm>` |
| Posição, para aparecer nos mapas | `set lat <degrees>` e `set lon <degrees>` |
| Dados de contacto para outros operadores | `set owner.info <text>` |
| Horas entre anúncios flood, os que toda a mesh ouve | `set flood.advert.interval <hours>` |
| Anuncia-o agora | `advert` |
| Reinicia | `reboot` |

A palavra-passe de administrador predefinida é `password`, e quem entrar com ela fica administrador. Muda-a antes de pores o repetidor no ar.

A palavra-passe de convidado vem vazia de origem. Assim, qualquer pessoa pode entrar como convidado sem
palavra-passe e ver o estado do repetidor e os seus vizinhos. Cada pedido gera
tráfego na mesh. Define uma palavra-passe de convidado e dá-a a quem
precisa dela.

Desde a 1.19, um repetidor também pode ter uma palavra-passe só de leitura. Quem entra
com ela lê também os sensores do repetidor e não altera nada. Vem vazia de
origem, e nesse caso ninguém a pode usar. As 3 palavras-passe têm de ser diferentes
entre si.

**Poupa nos anúncios.** Um repetidor encaminha sem anúncios. Os seus anúncios só
o põem nas listas de contactos de outras pessoas. Um anúncio flood espalha-se como uma primeira
mensagem: cada repetidor que o ouve volta a enviá-lo, até 8 saltos por omissão.
Um repetidor envia um a cada 47 horas por omissão. Desliga-o com
`set flood.advert.interval 0`, a não ser que o teu [grupo local](/community/) o
peça. Se o mantiveres, o intervalo máximo é de 168 horas. Um anúncio de zero saltos
só chega aos nós ao alcance direto e custa uma transmissão. Um repetidor novo
envia um a cada 2 minutos até guardares uma definição. Para os manteres,
define `advert.interval` entre 60 e 240 minutos.

**Escolhe um nome.** Dá-lhe um nome à maneira como o teu grupo local chama aos repetidores.
Se não tens grupo, põe no nome o país, a localidade e um nome curto, como
`DE-63477-MUF1`. Assim, os outros operadores veem onde está o repetidor. Um nome
tem até 31 bytes, e num anúncio que também leva uma posição cabem 23.

**Usa a predefinição da tua zona.** [Definições recomendadas](/guides/settings/) lista os valores de `set radio` por país. Com outros valores, o teu repetidor não ouve a mesh. Para EU/UK (Narrow) o comando é `set radio 869.618,62.5,8,8`.

**Acerta o relógio.** Sem um módulo de relógio (RTC), um repetidor perde a hora
a cada falha de energia e recomeça em maio de 2024. Enquanto funciona, o relógio
também se desvia: fica cada vez mais adiantado ou atrasado. Por isso, acerta o
relógio de vez em quando: inicia sessão remotamente a partir da app e usa `clock sync`,
ou acerta a hora por USB. Com um módulo RTC, raramente precisas de o fazer: o
módulo guarda a hora durante as falhas de energia e desvia-se muito menos. O
firmware deteta sozinho um módulo DS3231, RV3028, PCF8563 ou RX8130.

**Uma placa com GPS** acerta as duas coisas por ti. Depois de `gps on`, o repetidor vai buscar
a hora ao GPS a cada 30 minutos, e `gps setloc` copia a posição dele para
`lat` e `lon`. O GPS gasta energia durante todo o tempo em que está ligado. Com energia solar, corre
`gps setloc` uma vez no local e desliga-o com `gps off`. Depois, o relógio
volta a precisar de `clock sync`. Desde a 1.19, `gps period 1h` acorda o GPS uma
vez por hora, em vez de o manter ligado.

**Gere-o à distância.** Quando o repetidor estiver na mesh, inicia sessão na app MeshCore com a palavra-passe de administrador. Aí consultas o estado dele e usas os mesmos comandos por rádio. Alguns comandos só funcionam por USB, como `set freq` e a reposição de fábrica `erase`.

**Guarda a identidade.** Antes de um erase, escreve `get prv.key` por USB e guarda num lugar seguro a chave privada que aparece. Depois do erase, `set prv.key <key>` e um `reboot` devolvem ao repetidor a identidade antiga. Assim, os nós que o conhecem encontram-no com o mesmo prefixo.

A lista completa de comandos está na [referência da CLI do MeshCore](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).

## Atualiza-o sem fios {#update}

Depois de o repetidor estar lá em cima, atualiza-lo a partir do chão. Inicia sessão na
app MeshCore com a palavra-passe de administrador, abre a linha de comandos do repetidor e escreve
`start ota`. A seguir vêm os passos para placas nRF52 e ESP32. Qualquer outra placa responde `Error`:
atualiza-a por USB.

**Placas nRF52**, como RAK, Heltec T114, Seeed XIAO e SenseCAP Solar:

1. Descarrega o **ZIP** do novo firmware para a tua placa no [instalador web](https://flasher.meshcore.io).
2. Escreve `start ota`. O repetidor responde `OK` e aparece por Bluetooth como `<board>_OTA`, por exemplo `RAK4631_OTA`.
3. Abre a app nRF Device Firmware Update no telemóvel, escolhe o ZIP e o repetidor, e envia o ficheiro. Demora alguns minutos.

Instala o [bootloader OTAFIX](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX)
numa placa nRF52 antes de a montares lá em cima. Com o bootloader de origem, uma
atualização falhada só se repara por USB. Com o OTAFIX, a placa volta ao modo de
atualização e tentas outra vez por Bluetooth. `get bootloader.ver` mostra
qual deles a placa tem: com o OTAFIX, a resposta contém `OTAFIX`.

Depois de uma atualização, `ver` mostra a versão do firmware que está agora a correr.

**Placas ESP32**, como a Heltec V3 e a V4:

1. Descarrega do instalador web o `.bin` **non-merged** para a tua placa:
   o ficheiro sem "merged" no nome.
2. Escreve `start ota`. O repetidor abre uma rede Wi-Fi chamada `MeshCore-OTA`
   e responde com o endereço da sua página de envio.
3. Ao alcance do Wi-Fi, liga o telemóvel ou o portátil a essa rede, abre o
   endereço e envia o ficheiro.

## Limites legais {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
As predefinições europeias do MeshCore ficam na sub-banda **869.40-869.65 MHz**. Na UE, no Reino Unido, na Suíça e na Noruega, os dispositivos de curto alcance podem usá-la sem licença, dentro destes limites:

- no máximo **500 mW e.r.p.** de potência radiada;
- no máximo **10% de ciclo de trabalho**: não mais de 360 segundos de transmissão em cada hora, por dispositivo. Em alternativa, um dispositivo pode usar listen-before-talk com agilidade de frequência adaptativa, tal como definido na ETSI EN 300 220-2;
- todo o sinal, com 250 kHz de largura no máximo, tem de ficar dentro da sub-banda.

A banda é partilhada: não podes perturbar serviços licenciados, e outros podem perturbar-te a ti.
O rádio tem de ter marcação CE (na Grã-Bretanha, CE ou UKCA).
{{< /callout >}}

Fontes: [Recomendação CEPT ERC 70-03](https://docdb.cept.org/document/845), Anexo 1, banda h1.7; [Decisão 2006/771/CE da Comissão](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123) e respetivas alterações; [ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf), banda O.

### Potência: e.r.p. e a tua antena {#erp}

O limite aplica-se à potência *radiada*, medida em relação a uma antena dipolo simples (e.r.p.). O ganho da antena conta e a perda no cabo desconta. Os fabricantes indicam o ganho da antena em dBi, o que dá mais 2.15 dB do que o mesmo ganho em dBd (relativo a um dipolo). Mantém esta soma igual ou inferior a 27 dBm (500 mW):

> potência de transmissão (dBm) + ganho da antena (dBi) − perda no cabo (dB) − 2.15 ≤ 27

- Uma placa que transmite 22 dBm para uma antena de 5 dBi, através de um cabo com 1 dB de perda: 22 + 5 − 1 − 2.15 = 23.85 dBm, cerca de 240 mW e.r.p. Dentro do limite.
- Uma placa com um amplificador de 30 dBm (1 W) e uma antena de 3 dBi: 30 + 3 − 2.15 = 30.85 dBm, cerca de 1.2 W e.r.p. Acima do limite: baixa a potência de transmissão.

`set tx` define a saída do chip LoRa, em dBm. O próprio chip SX1262 chega no máximo a 22 dBm. O firmware não verifica o número que introduzes. As placas com amplificador adicional, como a Heltec V4 ou a Station G2, transmitem muito mais do que o número que defines. Consulta a tabela do fabricante antes de o definires, e começa com um valor baixo.

### Ciclo de trabalho {#duty-cycle}

Um repetidor transmite para todos à sua volta, por isso gasta o tempo de emissão mais depressa do que um companion. O limitador do ciclo de trabalho do MeshCore vem predefinido em 50%, acima do que esta banda permite. Define-o para 10% em todos os repetidores:

```text
set dutycycle 10
```

### Precisão da frequência {#frequency}

O canal EU/UK (Narrow), 869.618 MHz com 62.5 kHz de largura de banda, chega até 869.649 MHz: menos de 1 kHz abaixo do limite superior da sub-banda. O sinal tem de ficar dentro da banda a qualquer temperatura. Para isso, é preciso um cristal com compensação de temperatura (TCXO). Quase todas as placas atuais têm um. As placas mais antigas sem TCXO, como a Heltec V2, desviam-se demasiado para funcionarem de forma fiável a 62.5 kHz.

### Notas por país {#countries}

- **Os Estados-Membros da UE** têm de disponibilizar esta sub-banda nestas condições (Decisão 2006/771/CE, artigo 3).
- **Reino Unido:** os mesmos limites, na [IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices) do Ofcom.
- **Suíça e Liechtenstein:** os mesmos limites, na [RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09) do OFCOM.
- **Noruega:** os mesmos limites, no [regulamento sobre autorizações gerais](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77) (fribruksforskriften).

Estas notas não são aconselhamento jurídico. As regras mudam: em caso de dúvida, confirma junto do regulador do teu país.

## Lista de verificação da instalação {#checklist}

Antes de instalares o repetidor no alto, percorre a
[lista de verificação do repetidor](/guides/repeater-checklist/). A lista indica cada ponto a
verificar, com o comando que o mostra.
