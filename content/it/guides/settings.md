---
title: Impostazioni consigliate
layout: settings
lead: Il preset radio della tua zona e le impostazioni che hanno cambiato i tuoi vicini. Scegli il tuo paese, imposta il preset e copia i comandi.
description: Il preset radio di MeshCore per ogni area in Europa, le sue regioni e le impostazioni di ripetitore e companion modificate dai gruppi locali, con i comandi.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Ogni area qui sotto usa un proprio preset radio, oppure cambia alcuni valori predefiniti di MeshCore. Tutto ciò che non è elencato resta al valore predefinito, quindi cambi solo ciò che la tua area ha cambiato. Un ripetitore inoltra i messaggi per tutti. Un companion è il nodo da cui invii i messaggi: è abbinato al tuo telefono o portatile tramite Bluetooth o USB, oppure ha un proprio schermo.

La [guida al ripetitore](/repeater-guide/#config) spiega come accedere alla riga
di comando del tuo ripetitore, e nella [console seriale](/firmware/console/) di questo
sito i comandi li scrivi tu. Sotto ogni area puoi anche inviare le relative
impostazioni via USB e consultare i [limiti di legge](/repeater-guide/#legal)
sugli 868 MHz.

**Hai solo un companion?** Allora ti servono 2 cose di questa pagina: il preset della tua zona, e la sua regione se ne usa una. Il resto è per chi gestisce un ripetitore.

## Limitare il traffico {#traffic}

Queste impostazioni valgono per ogni area. Ogni ripetitore inoltra ogni messaggio flood che sente. Un tuo messaggio costa una trasmissione, più una per ogni ripetitore che lo sente. Con il duty cycle del 10% un ripetitore può trasmettere per 360 secondi all'ora. Un messaggio breve su un canale dura circa 0,5 secondi con il preset EU/UK (Narrow). Con un preset SF7 come Netherlands dura 0,23 secondi. Un ripetitore può quindi inoltrarne circa 650 o 1.500 all'ora, e chi gli sta intorno si divide quel numero. Un messaggio che va più lontano del necessario ne consuma una parte.

**Invia alla regione più piccola che raggiunge le persone a cui scrivi.**
Le regioni sono annidate: un paese, una provincia, un gruppo locale. Ognuna ha
un proprio codice, come `nl`, `nl-ov` e `nl-ov-zwo`. Un messaggio per
`nl-ov-zwo` resta tra i ripetitori di quel gruppo. Un ripetitore inoltra solo
le regioni che ha configurato: avere `nl` non basta perché inoltri `nl-ov`. Metti
ogni ripetitore in tutte le regioni che serve, e solo in quelle. Il tuo
[gruppo locale](/community/) sa quali sono.

**Vicino a un confine, concorda le regioni con i tuoi vicini.** Un ripetitore
vicino a un altro paese può avere anche la regione di quel paese, ad esempio `fr` sul
lato tedesco del Reno. Così inoltra i messaggi di quella regione oltre il
confine. Prima mettiti d'accordo con il gruppo dall'altra parte.

**Limita ciò che il tuo ripetitore inoltra.** Queste impostazioni tengono vicino a casa il traffico che non ha bisogno di andare lontano:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: gli annunci, che presentano un nodo alla mesh,
  percorrono al massimo 3 hop.
- `flood.max.unscoped 1`: un messaggio senza regione attraversa al massimo un
  ripetitore.

**Guarda quanto costano gli annunci.** Nella mesh di Montreal più di 1 pacchetto
su 6 era un annuncio: 188.927 su 1.051.112 in 30 giorni, contati il 20 settembre 2026.
Ora i suoi operatori consigliano
[meno annunci e un limite di hop più basso](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/).
Quei valori valgono per Montreal. Se nella tua area hanno cambiato queste impostazioni,
trovi i valori locali nell'elenco qui sotto.

## Preset più veloce o meno traffico? {#faster}

Su una mesh affollata i pacchetti collidono e i messaggi vanno persi. Alcuni gruppi passano allora a un preset più veloce. Uno spreading factor (SF) più basso invia ogni pacchetto in meno tempo, ma ha una portata un po' minore.

La comunità olandese ha fatto queste misure dal 6 all'8 marzo 2026, con 138 coppie di nodi
di 24 operatori. Il loro
[rapporto sul test SF](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) ha rilevato:

- Sulle stesse coppie, il 33,5% delle tracce ha raggiunto l'altra estremità con SF8, il 59,6% con
  SF7 e il 51,5% con SF6.
- Secondo la stima del rapporto, SF7 ha una sensibilità di 3 dB inferiore a SF8.
- La congestione è stata la causa principale delle tracce non riuscite. Al secondo posto
  c'era lo spreading factor.

In quella mesh, i pacchetti più corti hanno compensato i 3 dB. Ora i Paesi Bassi
usano SF7, e [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) ne descrive
le impostazioni passo dopo passo.

Il Portogallo ha scelto SF7 per gli 868 MHz a ottobre 2025. Il suo
[studio](https://www.meshcore.pt/en/docs/articles/estudo868) calcola quanto
tempo impiega ogni pacchetto. L'[approfondimento](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
spiega perché un canale stretto a 869.618 MHz non si sovrappone a LoRaWAN, una rete
che usano molti sensori.

I gruppi di Amburgo e Kiel hanno provato SF7 il 14 novembre 2026, e il MeshCore
Analyzer lo ha misurato. Gli observer passati a SF7 hanno passato meno tempo in ricezione.
La quota di collegamenti che hanno tenuto è rimasta nella variabilità dei giorni normali.
I [risultati](https://meshcore-analyzer.eu/#sf7-hamburg-results) sono in tedesco.
Poi gli operatori dei ripetitori di HanseMesh hanno votato 16 a 2 per SF7. Amburgo e
dintorni
[lo usano dal 6 dicembre 2026](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Prova prima a ridurre il traffico.** Le impostazioni in
[limitare il traffico](#traffic) non ti fanno perdere portata. Passa a un nuovo preset nello
stesso momento di tutti i nodi della zona: un nodo sente solo i nodi con il suo stesso preset.
Mettiti d'accordo con il tuo [gruppo locale](/community/).
