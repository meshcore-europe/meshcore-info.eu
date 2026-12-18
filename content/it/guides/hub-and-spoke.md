---
title: 'Hub and spoke: una dorsale per la mesh?'
lead: Pochi ripetitori in alto fanno da dorsale, con piccole celle di companion intorno. Qui trovi cosa risolverebbe, perché oggi MeshCore non lo permette e cosa ti porta già quasi allo stesso risultato.
description: 'Hub and spoke per MeshCore: una dorsale su una frequenza propria o sui 2.4 GHz, con celle locali. Cosa risolverebbe, cosa lo blocca nel firmware 1.19.0 e cosa funziona oggi.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '89d3fff4'
  seeded: '2026-12-18'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'c12f568f', '6410a432', '785b33a6']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', 'd36db5ec']
---

L'idea torna ogni volta che una mesh locale si riempie. Oggi MeshCore
non la permette. Con le regioni, meno ripetitori e più companion ottieni
gran parte di ciò che promette, con il firmware che usi già. Questa pagina
si basa sul firmware MeshCore 1.19.0.

## L'idea {#idea}

Hub and spoke divide la mesh in due livelli, come gli access point Wi-Fi di
un ufficio:

- **La dorsale.** Pochi ripetitori in siti elevati trasmettono il traffico
  tra le zone, su una frequenza propria o sui 2.4 GHz.
- **Le celle.** Intorno a ogni sito della dorsale c'è una cella di circa
  10 km con da 1 a 3 ripetitori. Le celle vicine usano frequenze diverse,
  così non si rubano tempo di trasmissione a vicenda.

Un ripetitore ritrasmette i messaggi per tutti. Il companion è il nodo da
cui scrivi, abbinato al tuo telefono. In una cella i companion comunicano
tramite i ripetitori della cella. Solo il traffico diretto più lontano passa
per la dorsale.

## Perché piace {#why}

Tutti i nodi che si sentono a vicenda condividono un unico canale. Solo uno
alla volta può trasmettere. Ogni ripetitore trasmette al massimo 360 secondi
all'ora: è il [duty cycle](/repeater-guide/#duty-cycle) del 10%. Con un
preset SF7 come Netherlands, un breve messaggio di canale dura circa 0,23
secondi. Un ripetitore ne ritrasmette quindi circa 1.500 all'ora.

Ogni flood costa una trasmissione per ogni ripetitore che lo riceve. Con 5
ripetitori a portata l'uno dell'altro, un messaggio parte 6 volte. Immagina
una città in cui 10.000 persone mandano un messaggio ciascuna. A 1.500
all'ora, ogni ripetitore deve trasmettere per più di 6 ore.

Hub and spoke interviene su entrambi i numeri. Ogni cella ha un canale
proprio. Un messaggio resta nella sua cella, a meno che non sia diretto più
lontano.

## Perché oggi MeshCore non lo permette {#why-not}

**Un nodo ha una radio su una frequenza.** Un ripetitore ascolta e
trasmette sulla frequenza che imposti tu. Per passare il traffico tra una
cella e una dorsale su un'altra frequenza ti servono 2 schede collegate da
un bridge. MeshCore lo prevede: via cavo seriale o via ESP-NOW, il
collegamento Wi-Fi di Espressif tra schede ESP32 (`get bridge.type`).

**Un bridge inoltra tutto.** Il bridge inoltra ciò che il suo ripetitore
trasmette. Dall'altra parte il messaggio riparte in flood. Senza
[regioni](/guides/settings/#traffic), ogni flood di ogni cella raggiunge
tutte le altre celle e la dorsale non fa risparmiare nulla. Qui il lavoro
lo fanno le regioni, non la frequenza separata.

**I companion non cambiano cella.** Un companion usa l'unica frequenza che
imposti nell'app. MeshCore non ha modo di assegnare un companion a una
cella, né di spostarlo nella cella successiva quando viaggi. Per entrambe le
cose servirebbero un nuovo firmware su ogni companion e un'app che collabori.

**La banda ha spazio per 4 canali.** I preset europei di MeshCore stanno tra
869.40 e 869.65 MHz, su 250 kHz di larghezza. Ci stanno 4 canali da
62.5 kHz. Ogni nodo su ogni canale rispetta il duty cycle del 10%. Due radio
nella stessa scatola, su canali vicini, si assordano anche a vicenda: mentre
una trasmette, l'altra sente poco.

**I 2.4 GHz arrivano meno lontano.** Nella banda dei 2.4 GHz un nodo può
irradiare al massimo 100 mW e.i.r.p., guadagno d'antenna incluso. Sugli
869 MHz un ripetitore può irradiare 500 mW e.r.p., su una frequenza che
arriva più lontano. Su 10 km un collegamento a 2.4 GHz richiede piena
visibilità ottica e una parabola a entrambe le estremità. È un collegamento
fisso tra 2 tralicci, non una rete che si adatta da sola.

**Nessuno gestisce la mesh.** Chiunque può installare un ripetitore, su
qualsiasi tetto e con qualsiasi impostazione. Una dorsale funziona solo se i
proprietari dei siti elevati si accordano su frequenze, regioni e su chi si
collega con chi. Per questo serve un gruppo locale, non una funzione del
firmware.

## Cosa funziona oggi {#today}

Con il firmware 1.19.0 questi passi ti danno gran parte di ciò che promette
hub and spoke:

- **Meno ripetitori, più companion.** Dove la mesh ti raggiunge già, un
  companion alla finestra della soffitta non aggiunge traffico. Un
  ripetitore nello stesso punto aggiunge una trasmissione a ogni flood. Vedi
  [ti serve davvero?](/repeater-guide/#need)
- **Le regioni come celle.** Metti ogni ripetitore solo nelle regioni che
  serve. Un messaggio per `nl-ov-zwo` resta allora tra i ripetitori di quel
  gruppo. Questa è la cella, senza una frequenza propria.
- **Limiti di hop.** Con `set flood.max.unscoped 1` e `set flood.max.advert 3`
  tieni vicino a casa il traffico senza regione. Le
  [impostazioni consigliate](/guides/settings/#traffic) li elencano per zona.
- **Siti elevati, concordati.** Pianifica con il tuo
  [gruppo locale](/community/) i pochi ripetitori che collegano le zone:
  dove stanno, quali regioni gestiscono, con quanta potenza trasmettono.
- **Tieni fuori i flood.** In [Rendi la mesh resiliente](/guides/resilient/)
  vedi come riconoscere un flood e quale impostazione lo ferma.

## Fonti {#sources}

- Riferimento dei comandi di MeshCore 1.19.0:
  [bridge, regioni e limiti di hop](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- Da 869.40 a 869.65 MHz: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
  Annex 1, banda h1.7. Vedi i [limiti di legge](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  clausola 4.3.2.2: al massimo 20 dBm (100 mW) e.i.r.p. Verificato il 15 dicembre 2026.
