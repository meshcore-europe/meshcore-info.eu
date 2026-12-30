---
title: Primeiros pasos
lead: Dunha radio nova á túa primeira mensaxe na malla. Necesitas unha pequena radio LoRa, un ordenador para instalar MeshCore nela e un teléfono ou un portátil para a app.
description: Instala MeshCore na túa radio desde o navegador, emparella a app, configura o preset de radio e a rexión que usa a túa zona e envía a túa primeira mensaxe.
eyebrow: 6 pasos · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Estes pasos están escritos para o firmware MeshCore 1.19.0. Na túa versión da app, os menús poden chamarse dun xeito un pouco distinto.

Estas palabras volven saír en cada paso:

- A **placa** é o pequeno aparello LoRa que compras. LoRa é unha técnica de radio que envía mensaxes curtas a moita distancia e gasta pouca enerxía.
- O **firmware** é o software que funciona na placa. Instalalo alí chámase **flashear**.
- Un **nodo** é unha placa con MeshCore. O nodo co que envías as túas propias mensaxes chámase **companion**.
- Un **repetidor** é un nodo que reenvía as mensaxes dos demais.

## 1. Escolle unha placa {#device}

Na [páxina de dispositivos](/devices/) pon para que serve cada placa. Escolle unha que indique companion. Emparéllala co teléfono ou co portátil por Bluetooth ou USB. Tamén hai placas con pantalla e teclado propios, e con esas non necesitas teléfono.

Colle a versión para 868 MHz. Coa antena da caixa xa podes empezar.

Tes agora Meshtastic na placa? Entón cámbialo por MeshCore. Despois xa non podes falar con nodos de Meshtastic.

{{< callout type="warning" >}}
Conecta sempre primeiro a antena e acende a placa só despois. Cando unha radio LoRa transmite sen antena, o chip pode estragarse.
{{< /callout >}}

## 2. Instala MeshCore nela {#flash}

1. Conecta a placa ao ordenador cun cable USB. Se o ordenador non ve a placa, proba outro cable. Algúns cables só poden cargar.
2. Abre o [flasher](/firmware/flasher/) en Chrome, Edge ou Opera.
3. Escolle a túa placa e despois o rol **Compañeiro, Bluetooth**. Se só a vas usar con cable, escolle **Compañeiro, USB**.
4. Cunha placa nova, escolle **Instalación limpa** e preme **Conecta e grava**. Nalgunhas placas copias ti un ficheiro á placa. Entón o flasher amósache como se fai.

Se máis adiante queres unha versión máis nova, escolle **Actualización**. Así conservas os teus contactos e tamén a clave pola que os demais recoñecen o teu nodo. Cunha instalación limpa perdes as dúas cousas.

Se non funciona, mira [o flasher web non funciona](/support/flasher/).

## 3. Instala a app {#app}

A app oficial de MeshCore existe para Android, iOS, Windows, macOS e Linux. En [Apps de MeshCore](/apps/) están todas as versións e o que custan. Nun ordenador non tes que instalar nada: abre [app.meshcore.nz](https://app.meshcore.nz) en Chrome ou Edge e conecta o teu nodo cun cable USB.

Tamén nos gusta [KiekR](https://kiekr.app/). Con esa app envías mensaxes e ves nun mapa onde tes cobertura. KiekR aínda está en beta e é só para o teléfono. Os pasos seguintes tratan da app oficial.

## 4. Emparella o teu nodo {#pair}

Acende o nodo, abre a app e conéctate por Bluetooth. Se a app pide un PIN, atópalo na pantalla do nodo. Se o nodo non ten pantalla, é `123456`.

Despois ponlle un nome ao nodo. Todos na rede ven ese nome, así que mellor non uses o teu nome completo nin o teu enderezo.

## 5. Configura o teu preset e a túa rexión {#preset}

A túa radio ten que ter os mesmos valores que os nodos que tes arredor; se non, non escoitas nada. Para iso están os **presets**: con 1 elección quedan ben todos os valores. Nos axustes de radio da app, escolle o preset que se usa preto de ti.

{{< presets >}}

Se o teu país non está na lista, escolle **EU/UK (Narrow)**. Se o teu preset falta na app, tamén podes introducir os valores á man.

Nalgunhas zonas tamén necesitas unha **rexión**. É un código curto para a zona á que debe chegar a túa mensaxe, como `nl` para os Países Baixos. Un companion novo aínda non ten ningunha. Entón podes ler o que escriben os demais, pero os repetidores que miran a rexión non reenvían as túas mensaxes.

1. Busca a túa zona nos [axustes recomendados](/guides/settings/), ou pregunta ao teu [grupo local](/community/) que código necesitas.
2. Introduce ese código na app como rexión predeterminada. O campo está nos axustes experimentais.

Se preto de ti non se usan rexións, deixa o campo baleiro.

## 6. Saúda {#hello}

1. **Fai saber que estás aí.** Preme o botón de anuncio na app e escolle *flood*. Un *anuncio* (advert) é unha mensaxe curta co nome do teu nodo. Os repetidores reenvíano, para que tamén te poida engadir a xente de máis lonxe.
2. **Escribe algo en Public.** Esa canle xa está na túa app. Non necesitas contactos, e calquera que reciba a túa mensaxe pode lela.
3. **Dálle un pouco de tempo á túa lista de contactos.** Só ves a alguén cando recibiches un anuncio do seu nodo. Por defecto os repetidores envían un cada 47 horas, así que o primeiro día a lista aínda pode estar baleira.
4. **Engade ti a alguén.** Tamén se pode sen anuncio: escanea coa app o código QR do nodo. En [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) está na páxina de cada nodo que se escoitou alí.
5. **Envía unha mensaxe privada.** Abre un contacto e escribe a túa mensaxe. A outra persoa tamén te ten que ter como contacto.
6. **Engade unha canle.** Toca os 3 puntos de arriba á dereita, escolle *Add Channel* e despois *Join a Hashtag Channel*, e escribe o nome. Para unha proba, usa `#test`. O teu [grupo local](/community/) sabe que canles hai preto de ti, como `#nl`.

Queres coñecer os demais tamén en persoa? Mira se hai un [encontro](/meetings/) preto de ti.

## Cando algo non funciona {#troubleshooting}

- **A app non atopa o teu nodo, ou o emparellamento falla.** Quizais puxeches a versión USB na placa. Segue lendo en [Bluetooth e emparellamento](/support/bluetooth/).
- **A túa lista de contactos segue baleira despois de 2 días.** Segue lendo en [sen nodos nin contactos](/support/no-nodes/).
- **Les os demais, pero ninguén responde.** Mira primeiro se a túa rexión é a correcta. Segue lendo en [as mensaxes non chegan](/support/messages/#reach).
- **Outra cousa.** En [Axuda](/support/) hai unha páxina para cada problema, e o teu [grupo local](/community/) coñece a rede que tes arredor.
