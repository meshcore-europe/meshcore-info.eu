---
title: Cuando te quedas sin luz varios días
lead: MeshCore funciona sin internet y sin red eléctrica, pero solo si lo preparas antes del apagón. Qué dejar listo ahora y cómo usar la malla mientras no hay luz.
description: 'Prepara MeshCore para un apagón largo: carga y prueba tu companion, conoce el canal de tu grupo local, mantén tu repetidor con batería o con sol y envía menos mientras no hay luz.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4600a45'
  seeded: '2026-12-18'
  fields: {title: 'd0928dc1', lead: 'c2cd8f40', description: '69fbf406'}
  sections: ['1aeff80d', 'c0199dfb', '420b03c9', 'b1c1ebc7', 'ef224612']
  blocks: ['adb0f29e', 'bed6b0c8', 'c9437770', 'c958a61a', 'f25705d0', '390e3cb9', 'c181d419', 'bd673703', '1e1539fa', 'c0c80516', 'df5bb7e6', '5f9ed6c5']
---

Un companion y un repetidor con batería siguen reenviando mensajes cuando ya
no hay luz ni internet. Eso solo funciona si lo dejas todo preparado antes.
Durante un apagón no puedes descargar una app, buscar un canal ni comprar
una placa. Esta página se basa en el firmware 1.19.0 de MeshCore.

{{< callout type="warning" >}}
MeshCore no es un servicio de emergencias. Si estás en peligro, llama al 112.
Nadie sabe si la malla de tu zona transmitirá un mensaje en una crisis:
depende de los repetidores que tengas cerca, de sus baterías y del tráfico.
{{< /callout >}}

## Antes del apagón {#before}

- **Configura tu companion ahora.** Un companion es el nodo desde el que
  envías mensajes, emparejado con tu móvil. La app de MeshCore se comunica
  con él por Bluetooth, sin internet. Flashéalo, emparéjalo y elige hoy el
  [preajuste](/guides/settings/) de tu zona.
- **Guarda tus contactos y tus canales.** Añade como contactos a las
  personas con las que quieras hablar y únete a los canales de tu zona.
  Durante el apagón no habrá ninguna web donde buscarlos.
- **Acuerda un canal con tu familia.** Elige un canal y una hora para
  mirarlo, por ejemplo cada hora en punto. Apúntalo en papel.
- **Conoce a tu grupo local.** Tu [grupo local](/community/) sabe qué
  repetidores tienen batería y quizá tenga un canal para esto. Pregunta ya.
- **Carga y mantén la carga.** Ten una batería externa para tu móvil y tu
  companion, y carga los dos cada mes. Comprueba cuánto aguanta tu
  companion con una carga.
- **Pruébalo.** Una vez al mes, envía un mensaje a alguien que viva a unas
  cuantas calles. Así sabes que funciona antes de necesitarlo.

## Tu repetidor {#repeater}

Un repetidor reenvía los mensajes de todos. Si está conectado a la red
eléctrica, se apaga cuando se va la luz. Para que siga funcionando:

- **Ponle una batería.** Prevé al menos de 5 a 7 días sin sol. En la
  [guía del repetidor](/repeater-guide/#power) aprendes a medir el consumo
  y a dimensionar la batería y el panel.
- **Activa el ahorro de energía.** Con `powersaving on`, el repetidor
  duerme entre paquete y paquete.
- **Prepara el reloj para los cortes.** Un repetidor sin módulo de reloj
  pierde la hora en cada apagón. Con `clock sync` desde tu móvil vuelves a
  ponerla en hora.

## Mientras no hay luz {#during}

- **Envía menos.** Cada repetidor que oye tu mensaje lo vuelve a enviar, y
  todos comparten el tiempo de emisión. Escribe mensajes cortos y no
  repitas un mensaje que aún no ha recibido respuesta.
- **Quédate en tu región.** Envía a la [región](/guides/settings/#traffic)
  más pequeña que llegue a las personas a las que escribes.
- **Ahorra batería.** Baja el brillo de la pantalla del móvil y mira la
  malla a las horas acordadas, no durante todo el día.
- **Cuenta con que habrá huecos.** Los [mapas de cobertura](/map/) y los
  analizadores necesitan internet, así que dejan de funcionar. Un repetidor
  que se queda sin batería desaparece de la malla, y entonces los mensajes
  pueden tomar otra ruta o no llegar.

## Qué más necesitas {#else}

MeshCore transmite mensajes de texto cortos. No sustituye a una radio para
las noticias ni a una línea telefónica con los servicios de emergencia. Tu
gobierno te dice qué más conviene tener en casa, por ejemplo
[Denk vooruit](https://www.denkvooruit.nl) en los Países Bajos y el
[BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html)
en Alemania.

Las [directrices sobre preparación de la población](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness)
de la Comisión Europea, de noviembre de 2026, proponen que el plan de cada
hogar indique cómo contactar con familiares y amigos cuando las redes
móviles no funcionan. La malla puede ser una vía, una vez que la hayas
probado desde casa. Las directrices no mencionan ninguna radio de malla.
