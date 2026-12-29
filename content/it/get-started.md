---
title: Primi passi
lead: Da una radio nuova al tuo primo messaggio sulla mesh. Ti servono una piccola radio LoRa, un computer per installarci MeshCore e un telefono o un portatile per l'app.
description: Installa MeshCore sulla tua radio dal browser, abbina l'app, imposta il preset radio e la regione usati nella tua zona, e invia il tuo primo messaggio.
eyebrow: 6 passaggi · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Questi passaggi seguono il firmware MeshCore 1.19.0. I nomi dei menu nell'app possono cambiare un po' da una versione all'altra.

Queste parole tornano in ogni passaggio:

- Una **scheda** è la piccola radio LoRa che compri. LoRa porta messaggi brevi a grande distanza con poca energia.
- Il **firmware** è il software sulla scheda. **Flashare** significa installarlo lì.
- Un **nodo** è una scheda su cui gira MeshCore. Il tuo diventa un **companion**: il nodo da cui scrivi.
- Un **ripetitore** è un nodo che inoltra i messaggi degli altri.

## 1. Scegli una scheda {#device}

Scegli nella [pagina dei dispositivi](/devices/) una scheda che indica companion. La abbini al telefono o al portatile via Bluetooth o USB. Alcune schede hanno schermo e tastiera propri, e funzionano senza telefono.

Prendi la versione a 868 MHz. L'antenna nella scatola va bene.

La tua scheda ora usa Meshtastic? MeshCore lo sostituisce, e i 2 non possono parlarsi.

{{< callout type="warning" >}}
Collega l'antenna prima di accendere la radio. Se una radio LoRa trasmette
senza antenna, può danneggiare il proprio chip.
{{< /callout >}}

## 2. Installaci MeshCore {#flash}

1. Collega la scheda al computer con un cavo USB dati. Alcuni cavi caricano soltanto, e allora il computer non vede la scheda.
2. Apri il [flasher](/firmware/flasher/) in Chrome, Edge o Opera.
3. Scegli la tua scheda, e **Companion, Bluetooth** come ruolo. Scegli **Companion, USB** se la userai solo con un cavo.
4. Scegli **Installazione pulita** per una scheda nuova e premi **Connetti e flasha**. Per alcune schede copi invece un file sulla scheda; il flasher mostra come.

Scegli **Aggiornamento** quando più avanti installi una versione più recente. Mantiene i tuoi contatti e la tua chiave, che è il modo in cui gli altri riconoscono il tuo nodo. Una nuova installazione cancella entrambi.

Si ferma a metà? Vedi [il flasher web non funziona](/support/flasher/).

## 3. Installa l'app {#app}

L'app ufficiale MeshCore funziona su Android, iOS, Windows, macOS e Linux. [App per MeshCore](/apps/) rimanda a ogni versione e dice quanto costa. Su un computer puoi anche usare [app.meshcore.nz](https://app.meshcore.nz) in Chrome o Edge, con un cavo USB.

Ci piace anche [KiekR](https://kiekr.app/), un'app per telefono per scrivere messaggi che mappa anche la copertura. È in beta. I passaggi successivi seguono l'app ufficiale.

## 4. Abbina il tuo nodo {#pair}

Accendi il nodo, apri l'app e collegati via Bluetooth. Quando l'app chiede
un PIN:

- un nodo **con** schermo mostra un PIN; inserisci quello;
- un nodo **senza** schermo usa `123456`.

Poi dai un nome al tuo nodo. Tutti sulla mesh possono vederlo, quindi lascia fuori nome completo e indirizzo, a meno che tu non voglia condividerli.

## 5. Imposta il preset e la regione della tua zona {#preset}

**Il preset è obbligatorio.** Imposta la frequenza e altri 3 valori radio. Con valori diversi da quelli dei nodi intorno a te, non senti nulla. Nelle impostazioni radio dell'app, scegli il preset usato nella tua zona:

{{< presets >}}

Il tuo paese non è nell'elenco? Allora usa **EU/UK (Narrow)**. Il tuo preset non è nell'app? Digita i suoi valori a mano.

**Imposta la regione se la tua zona ne usa una.** Una regione è un codice breve per la zona a cui è destinato un messaggio, come `nl` per i Paesi Bassi. Un companion nuovo non ne ha, e in alcune zone i ripetitori scartano un messaggio senza regione. Allora leggi gli altri, mentre i tuoi messaggi non passano.

1. Cerca la tua zona nelle [impostazioni consigliate](/guides/settings/), o chiedi al tuo [gruppo locale](/community/) quale codice usare.
2. Inseriscilo come regione predefinita, nelle impostazioni sperimentali dell'app.

La tua zona non usa regioni? Lascia il campo vuoto.

## 6. Saluta {#hello}

1. **Annunciati.** Premi il pulsante dell'annuncio nell'app e scegli *flood*. Un *annuncio* (advert) è un breve messaggio con il nome del tuo nodo. I ripetitori inoltrano un annuncio flood, così anche persone più lontane possono aggiungerti.
2. **Scrivi in Public.** Questo canale è già nell'app, e non ti servono contatti per usarlo. Chiunque riceve il tuo messaggio può leggerlo.
3. **Dai tempo alla tua lista dei contatti.** Qualcuno vi compare quando il suo annuncio ti raggiunge. I ripetitori inviano un annuncio flood ogni 47 ore per impostazione predefinita, quindi una lista vuota il primo giorno è normale.
4. **Aggiungi qualcuno a mano.** Non devi aspettare un annuncio: scansiona il codice QR del suo nodo con l'app. [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) ne mostra uno nella pagina di ogni nodo che ha sentito.
5. **Invia un messaggio privato.** Apri un contatto e scrivi. Anche l'altra persona deve averti come contatto.
6. **Aggiungi un canale.** Tocca i 3 puntini in alto a destra nell'app, scegli *Add Channel* e poi *Join a Hashtag Channel*, e scrivi il nome. Usa `#test` per fare prove. Il tuo [gruppo locale](/community/) sa quali canali sono attivi vicino a te, come `#nl`.

Vuoi incontrare gli altri di persona? Guarda gli [incontri](/meetings/) vicino a te.

## Quando qualcosa non funziona {#troubleshooting}

- **L'app non trova il tuo nodo, o l'abbinamento non riesce.** Forse sulla scheda c'è la versione USB. Vedi [Bluetooth e abbinamento](/support/bluetooth/).
- **La tua lista dei contatti resta vuota dopo 2 giorni.** Vedi [nessun nodo o contatto](/support/no-nodes/).
- **Leggi gli altri, e nessuno risponde.** La tua regione è la prima cosa da controllare. Vedi [i messaggi non arrivano](/support/messages/#reach).
- **Altro.** [Aiuto](/support/) ha una pagina per ogni problema, e il tuo [gruppo locale](/community/) conosce la mesh intorno a te.
