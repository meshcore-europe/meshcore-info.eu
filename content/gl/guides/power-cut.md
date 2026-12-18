---
title: Cando non hai luz durante días
lead: MeshCore non precisa internet nin corrente eléctrica, pero só se o configuras antes de que marche a luz. Que preparar agora e como usar a malla mentres non hai luz.
description: 'Prepara MeshCore para un corte de luz longo: carga e proba o teu companion, coñece a canle do teu grupo local, mantén o teu repetidor funcionando con batería ou co sol e envía menos mentres non haxa luz.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4600a45'
  seeded: '2026-12-18'
  fields: {title: 'd0928dc1', lead: 'c2cd8f40', description: '69fbf406'}
  sections: ['1aeff80d', 'c0199dfb', '420b03c9', 'b1c1ebc7', 'ef224612']
  blocks: ['adb0f29e', 'bed6b0c8', 'c9437770', 'c958a61a', 'f25705d0', '390e3cb9', 'c181d419', 'bd673703', '1e1539fa', 'c0c80516', 'df5bb7e6', '5f9ed6c5']
---

Un companion e un repetidor con batería seguen pasando mensaxes cando non hai
corrente nin internet. Iso só funciona se o configuras todo con antelación.
Durante un apagamento non podes descargar unha aplicación, buscar unha canle nin
mercar unha placa. Esta páxina baséase no firmware de MeshCore 1.19.0.

{{< callout type="warning" >}}
MeshCore non é un servizo de emerxencias. Se estás en perigo, chama ao 112.
Ninguén sabe se a malla da túa zona fará chegar unha mensaxe nunha crise:
depende dos repetidores que teñas arredor, das súas baterías e do tráfico.
{{< /callout >}}

## Antes de que se vaia a corrente {#before}

- **Configura o teu companion agora.** Un companion é o nodo desde o que envías mensaxes,
  emparellado co teu móbil. A app de MeshCore comunícase con el por Bluetooth, sen
  internet. Instálalle o firmware, emparéllao e configura hoxe o
  [preset](/guides/settings/) da túa zona.
- **Garda os teus contactos e canles.** Engade como contactos as persoas coas que
  queres falar e únete ás canles da túa zona. Durante o apagamento non hai
  ningunha web onde buscalos.
- **Ponte de acordo nunha canle coa xente da túa casa.** Escolle unha canle e unha hora para
  mirala, por exemplo cada hora en punto. Apúntao nun papel.
- **Coñece o teu grupo local.** O teu [grupo local](/community/) sabe que
  repetidores teñen batería, e quizais teña unha canle para isto. Pregúntalle agora.
- **Carga e mantén cargado.** Ten unha batería externa para o móbil e o
  companion, e cárgaas as dúas cada mes. Comproba canto tempo aguanta o
  companion cunha carga.
- **Próbao.** Unha vez ao mes, envía unha mensaxe a alguén que estea a poucas rúas.
  Así sabes que funciona antes de necesitalo.

## O teu repetidor {#repeater}

Un repetidor reenvía as mensaxes de todos. Se vai conectado á rede eléctrica, apágase cando
se vai a corrente. Para que siga funcionando:

- **Ponlle unha batería.** Conta con polo menos 5 a 7 días sen sol. A
  [guía do repetidor](/repeater-guide/#power) explica como medir o consumo
  e dimensionar a batería e o panel.
- **Activa o aforro de enerxía.** Con `powersaving on`, o repetidor dorme
  entre paquetes.
- **Prepara o reloxo para os cortes.** Un repetidor sen módulo de reloxo perde a
  hora en cada corte de corrente. Volves poñela con `clock sync` desde o teu móbil.

## Mentres non hai corrente {#during}

- **Envía menos.** Cada repetidor que oe a túa mensaxe envíaa outra vez, e
  todos comparten o tempo de emisión. Escribe mensaxes curtas e non repitas
  unha mensaxe que aínda non tivo resposta.
- **Quédate na túa rexión.** Envía á [rexión](/guides/settings/#traffic) máis
  pequena que chegue ás persoas ás que escribes.
- **Aforra batería.** Baixa o brillo da pantalla do móbil e consulta a malla
  ás horas acordadas, non todo o día.
- **Conta con ocos.** Os [mapas de cobertura](/map/) e os analizadores
  necesitan internet, así que deixan de funcionar. Un repetidor que queda sen
  batería sae da malla, e entón as mensaxes poden ir por outra ruta ou non chegar.

## Que máis necesitas {#else}

MeshCore leva mensaxes curtas de texto. Non substitúe unha radio para as
noticias nin unha liña de teléfono cos servizos de emerxencias. O teu goberno
indica que outras cousas debes ter na casa, como
[Denk vooruit](https://www.denkvooruit.nl) nos Países Baixos e o
[BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html)
en Alemaña.

As [directrices sobre preparación da poboación](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness)
da Comisión Europea, de novembro de 2026, suxiren que o plan de cada fogar
indique como contactas coa familia e os amigos cando as redes móbiles non
funcionan. A malla pode ser unha vía, unha vez que a probes desde a casa.
As directrices non nomean ningunha radio de malla.
