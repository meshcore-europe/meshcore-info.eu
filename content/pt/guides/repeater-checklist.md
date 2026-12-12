---
title: Lista de verificação do repetidor
lead: Verifica o teu repetidor antes de o instalares. Cada linha diz o que verificar, o comando que o mostra e o guia que o explica.
description: 'Uma lista de verificação para um repetidor MeshCore antes de ir para um telhado ou mastro: o que verificar por USB, como o montar e o teste antes de te ires embora.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-12'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

Um repetidor num telhado é difícil de alcançar, por isso verifica-o enquanto ainda está na tua secretária. O [guia do repetidor](/repeater-guide/) explica cada passo. Os valores, como a predefinição e os limites de saltos, vêm das [definições para a tua zona](/guides/settings/). Introduz os comandos por USB, por exemplo na [consola série](/firmware/console/). Esta lista baseia-se no firmware MeshCore 1.19.0.

## Antes de começares {#start}

- [ ] Os [mapas de cobertura](/map/) ou o teu [grupo local](/community/) indicam que a
      zona precisa de um repetidor. Vê [Precisas de um?](/repeater-guide/#need)
- [ ] O proprietário do local deu autorização e tens acesso ao repetidor para
      a manutenção. Vê [Um repetidor no teu edifício](/guides/host-a-repeater/).
- [ ] A bateria e o painel estão dimensionados para o pior mês de inverno. Vê
      [Energia e dimensionamento solar](/repeater-guide/#power).

## Na tua secretária, por USB {#usb}

- [ ] A placa corre o firmware **Repeater**: `ver` mostra a versão. Vê
      [Configura-o](/repeater-guide/#config).
- [ ] Numa placa nRF52, a resposta a `get bootloader.ver` contém `OTAFIX`.
      Vê [Atualiza-o pelo ar](/repeater-guide/#update).
- [ ] `get radio` mostra a predefinição da tua zona.
- [ ] `get dutycycle` mostra 10. Vê [Duty cycle](/repeater-guide/#duty-cycle).
- [ ] O valor de `get tx` mais o ganho da tua antena não ultrapassa 500 mW e.r.p.
      Vê [Potência: e.r.p. e a tua antena](/repeater-guide/#erp).
- [ ] A palavra-passe de administrador já não é `password`.
- [ ] `get guest.password` mostra uma palavra-passe.
- [ ] `get name` mostra o nome que o teu grupo local usa para os seus repetidores.
- [ ] `get lat` e `get lon` mostram a posição do local.
- [ ] `get owner.info` mostra como os outros operadores te contactam.
- [ ] `region` mostra as regiões da tua zona. `get flood.max.advert` e
      `get flood.max.unscoped` mostram os limites de saltos da zona. Vê
      [Reduz o tráfego](/guides/settings/#traffic).
- [ ] Guardaste a chave privada de `get prv.key` num sítio seguro.
- [ ] `clock` mostra a hora atual, em UTC.
- [ ] Com energia solar, `powersaving` mostra `on`.

## No telhado {#roof}

- [ ] A antena está montada antes de ligares o repetidor.
- [ ] A antena está na vertical, no topo do mastro, afastada de metal. Vê
      [Montagem](/guides/antenna/#mounting).
- [ ] Todos os conectores exteriores estão selados e o cabo tem um laço de gotejamento.
- [ ] A caixa está fechada, com um respiradouro ou um furo de drenagem. Vê
      [Hardware](/repeater-guide/#hardware).
- [ ] Uma etiqueta na caixa diz como te contactar, com o link
      `meshcore-info.eu/found`. Explica a quem a encontrar
      [o que é a caixa](/found-a-repeater/).

## Antes de te ires embora {#leave}

- [ ] À distância, o teu companion alcança o repetidor na app.
- [ ] Enviaste `advert`, para que os nós de toda a mesh fiquem a conhecer o repetidor.
- [ ] O teu [grupo local](/community/) sabe que o repetidor está a funcionar.
