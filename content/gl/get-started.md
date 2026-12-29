---
title: Primeiros pasos
lead: Dunha radio nova á túa primeira mensaxe na malla. Necesitas unha pequena radio LoRa, un ordenador para instalar MeshCore nela e un teléfono ou un portátil para a app.
description: Instala MeshCore na túa radio desde o navegador, emparella a app, configura o preset de radio e a rexión que usa a túa zona e envía a túa primeira mensaxe.
eyebrow: 6 pasos · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Estes pasos seguen o firmware 1.19.0 de MeshCore. Os nomes dos menús da app poden cambiar un pouco dunha versión a outra.

Estas palabras volven saír en cada paso:

- A **placa** é a pequena radio LoRa que compras. LoRa leva mensaxes curtas lonxe con pouca enerxía.
- O **firmware** é o software da placa. **Flashear** quere dicir instalalo alí.
- Un **nodo** é unha placa que executa MeshCore. O teu convértese nun **companion**: o nodo desde o que escribes.
- Un **repetidor** é un nodo que reenvía as mensaxes dos demais.

## 1. Escolle unha placa {#device}

Escolle unha placa da [páxina de dispositivos](/devices/) que indique companion. Emparéllala co teléfono ou co portátil por Bluetooth ou USB. Algunhas placas teñen pantalla e teclado propios e funcionan sen teléfono.

Colle a versión de 868 MHz. A antena da caixa abonda.

A túa placa leva agora Meshtastic? MeshCore substitúeo, e estes 2 non poden falar entre si.

{{< callout type="warning" >}}
Conecta a antena antes de acender a radio. Unha radio LoRa que
transmite sen antena pode danar o seu propio chip.
{{< /callout >}}

## 2. Instala MeshCore nela {#flash}

1. Conecta a placa ao ordenador cun cable USB de datos. Algúns cables só cargan, e entón o ordenador non ve a placa.
2. Abre o [flasher](/firmware/flasher/) en Chrome, Edge ou Opera.
3. Escolle a túa placa e **Compañeiro, Bluetooth** como rol. Escolle **Compañeiro, USB** se só a vas usar con cable.
4. Escolle **Instalación limpa** para unha placa nova e preme **Conecta e grava**. Nalgunhas placas, en lugar diso copias un ficheiro á placa; o flasher amosa como.

Escolle **Actualización** cando máis adiante instales unha versión máis nova. Conserva os teus contactos e a túa clave, pola que os demais recoñecen o teu nodo. Unha instalación nova borra as dúas cousas.

Párase a medio camiño? Mira [o flasher web non funciona](/support/flasher/).

## 3. Instala a app {#app}

A app oficial de MeshCore funciona en Android, iOS, Windows, macOS e Linux. [Apps de MeshCore](/apps/) ten ligazóns a cada versión e di canto custa. Nun ordenador tamén podes usar [app.meshcore.nz](https://app.meshcore.nz) en Chrome ou Edge, cun cable USB.

Tamén nos gusta [KiekR](https://kiekr.app/), unha app de mensaxes para o teléfono que ademais cartografa a cobertura. Está en beta. Os pasos seguintes seguen a app oficial.

## 4. Emparella o teu nodo {#pair}

Acende o nodo, abre a app e conéctate a el por Bluetooth. Cando
che pida un PIN:

- un nodo **con** pantalla mostra un PIN; escribe ese;
- un nodo **sen** pantalla usa `123456`.

Despois ponlle un nome ao teu nodo. Veo todo o mundo na malla, así que non poñas o nome completo nin o enderezo se non os queres compartir.

## 5. Configura o preset e a rexión da túa zona {#preset}

**O preset é obrigatorio.** Fixa a frecuencia e 3 valores de radio máis. Con valores distintos dos nodos que tes arredor non escoitas nada. Nos axustes de radio da app, escolle o preset que usa a túa zona:

{{< presets >}}

O teu país non está na lista? Entón usa **EU/UK (Narrow)**. O teu preset non está na app? Introduce os seus valores á man.

**Configura a rexión se a túa zona usa unha.** Unha rexión é un código curto para a zona á que vai dirixida unha mensaxe, como `nl` para os Países Baixos. Un companion novo non ten ningunha, e nalgunhas zonas os repetidores descartan unha mensaxe sen rexión. Entón les os demais, pero as túas mensaxes non pasan.

1. Busca a túa zona nos [axustes recomendados](/guides/settings/), ou pregunta ao teu [grupo local](/community/) que código usar.
2. Introdúceo como rexión predeterminada, nos axustes experimentais da app.

A túa zona non usa rexións? Deixa o campo baleiro.

## 6. Saúda {#hello}

1. **Dáte a coñecer.** Preme o botón de anuncio na app e escolle *flood*. Un *anuncio* (advert) é unha mensaxe curta co nome do teu nodo. Os repetidores reenvían un anuncio flood, para que tamén te poida engadir a xente de máis lonxe.
2. **Escribe en Public.** Esta canle xa está na app e non necesitas contactos para usala. Calquera que reciba a túa mensaxe pode lela.
3. **Dálle tempo á túa lista de contactos.** Alguén aparece alí cando o seu anuncio chega a ti. Por defecto os repetidores envían un anuncio flood cada 47 horas, así que unha lista baleira o primeiro día é normal.
4. **Engade a alguén á man.** Non hai que agardar por un anuncio: escanea o código QR do seu nodo coa app. [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) amosa un na páxina de cada nodo que escoitou.
5. **Envía unha mensaxe privada.** Abre un contacto e escribe. A outra persoa tamén te ten que ter como contacto.
6. **Engade unha canle.** Toca os 3 puntos de arriba á dereita na app, escolle *Add Channel* e despois *Join a Hashtag Channel*, e escribe o nome. Usa `#test` para facer probas. O teu [grupo local](/community/) sabe que canles están activas preto de ti, como `#nl`.

Queres coñecer os demais en persoa? Mira os [encontros](/meetings/) preto de ti.

## Cando algo non funciona {#troubleshooting}

- **A app non atopa o teu nodo, ou o emparellamento falla.** A placa pode ter a versión USB. Mira [Bluetooth e emparellamento](/support/bluetooth/).
- **A túa lista de contactos segue baleira despois de 2 días.** Mira [sen nodos nin contactos](/support/no-nodes/).
- **Les os demais, pero ninguén responde.** Primeiro comproba a túa rexión. Mira [as mensaxes non chegan](/support/messages/#reach).
- **Outra cousa.** [Axuda](/support/) ten unha páxina para cada problema, e o teu [grupo local](/community/) coñece a rede que tes arredor.
