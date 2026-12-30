---
title: Primi passi
lead: Da una radio nuova al tuo primo messaggio sulla mesh. Ti servono una piccola radio LoRa, un computer per installarci MeshCore e un telefono o un portatile per l'app.
description: Installa MeshCore sulla tua radio dal browser, abbina l'app, imposta il preset radio e la regione usati nella tua zona, e invia il tuo primo messaggio.
eyebrow: 6 passaggi · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Questi passaggi sono scritti per il firmware MeshCore 1.19.0. Nella tua versione dell'app i menu possono avere nomi un po' diversi.

Queste parole tornano in ogni passaggio:

- Una **scheda** è il piccolo dispositivo LoRa che compri. LoRa è una tecnica radio che invia messaggi brevi a grande distanza e consuma poca energia.
- Il **firmware** è il software che gira sulla scheda. Installarlo lì si dice **flashare**.
- Un **nodo** è una scheda con MeshCore. Il nodo con cui invii i tuoi messaggi si chiama **companion**.
- Un **ripetitore** è un nodo che inoltra i messaggi degli altri.

## 1. Scegli una scheda {#device}

Nella [pagina dei dispositivi](/devices/) c'è scritto per cosa va bene ogni scheda. Scegline una che indica companion. La abbini al telefono o al portatile via Bluetooth o USB. Ci sono anche schede con schermo e tastiera propri, e con quelle non ti serve il telefono.

Prendi la versione per 868 MHz. Con l'antenna nella scatola puoi iniziare senza problemi.

Sulla tua scheda ora c'è Meshtastic? Allora lo sostituisci con MeshCore. Dopo non puoi più parlare con i nodi Meshtastic.

{{< callout type="warning" >}}
Collega sempre prima l'antenna e accendi la scheda solo dopo. Quando una radio LoRa trasmette senza antenna, il chip può rompersi.
{{< /callout >}}

## 2. Installaci MeshCore {#flash}

1. Collega la scheda al computer con un cavo USB. Se il computer non vede la scheda, prova un altro cavo. Alcuni cavi servono solo per caricare.
2. Apri il [flasher](/firmware/flasher/) in Chrome, Edge o Opera.
3. Scegli la tua scheda e poi il ruolo **Companion, Bluetooth**. Se la userai solo con un cavo, scegli **Companion, USB**.
4. Per una scheda nuova, scegli **Installazione pulita** e premi **Connetti e flasha**. Per alcune schede copi tu un file sulla scheda. Il flasher ti mostra allora come si fa.

Se più avanti vuoi una versione più recente, scegli **Aggiornamento**. Così mantieni i tuoi contatti e anche la chiave da cui gli altri riconoscono il tuo nodo. Con un'installazione pulita li perdi entrambi.

Se non funziona, guarda [il flasher web non funziona](/support/flasher/).

## 3. Installa l'app {#app}

L'app ufficiale MeshCore c'è per Android, iOS, Windows, macOS e Linux. In [App per MeshCore](/apps/) trovi tutte le versioni e quanto costano. Su un computer non devi installare nulla: apri [app.meshcore.nz](https://app.meshcore.nz) in Chrome o Edge e collega il tuo nodo con un cavo USB.

Ci piace anche [KiekR](https://kiekr.app/). Con questa app invii messaggi e vedi su una mappa dove hai copertura. KiekR è ancora in beta e solo per il telefono. I passaggi successivi riguardano l'app ufficiale.

## 4. Abbina il tuo nodo {#pair}

Accendi il tuo nodo, apri l'app e collegati via Bluetooth. Se l'app chiede un PIN, lo trovi sullo schermo del tuo nodo. Se il tuo nodo non ha uno schermo, è `123456`.

Poi dai un nome al tuo nodo. Tutti nella mesh vedono quel nome, quindi meglio non usare il tuo nome completo o il tuo indirizzo.

## 5. Imposta il tuo preset e la tua regione {#preset}

La tua radio deve usare gli stessi valori dei nodi intorno a te, altrimenti non senti nulla. A questo servono i **preset**: con 1 scelta tutti i valori sono giusti. Nelle impostazioni radio dell'app, scegli il preset che si usa vicino a te.

{{< presets >}}

Se il tuo paese non è nell'elenco, scegli **EU/UK (Narrow)**. Se il tuo preset manca nell'app, puoi anche inserire i valori da te.

In alcune zone ti serve anche una **regione**. È un codice breve per la zona in cui deve arrivare il tuo messaggio, come `nl` per i Paesi Bassi. Un companion nuovo non ne ha ancora una. Puoi allora leggere quello che scrivono gli altri, ma i ripetitori che guardano la regione non inoltrano i tuoi messaggi.

1. Cerca la tua zona nelle [impostazioni consigliate](/guides/settings/), o chiedi al tuo [gruppo locale](/community/) quale codice ti serve.
2. Inserisci quel codice nell'app come regione predefinita. Il campo si trova nelle impostazioni sperimentali.

Se vicino a te non si usano regioni, lascia il campo vuoto.

## 6. Saluta {#hello}

1. **Fai sapere che ci sei.** Premi il pulsante dell'annuncio nell'app e scegli *flood*. Un *annuncio* (advert) è un breve messaggio con il nome del tuo nodo. I ripetitori lo inoltrano, così anche persone più lontane possono aggiungerti.
2. **Scrivi qualcosa in Public.** Quel canale è già nella tua app. Non ti servono contatti, e chiunque riceve il tuo messaggio può leggerlo.
3. **Dai un po' di tempo alla tua lista dei contatti.** Vedi qualcuno solo dopo aver ricevuto un annuncio dal suo nodo. I ripetitori ne inviano uno ogni 47 ore per impostazione predefinita, quindi il primo giorno la tua lista può essere ancora vuota.
4. **Aggiungi tu qualcuno.** Si può anche senza annuncio: scansiona con l'app il codice QR del suo nodo. Su [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) lo trovi nella pagina di ogni nodo sentito lì.
5. **Invia un messaggio privato.** Apri un contatto e scrivi il tuo messaggio. Anche l'altra persona deve averti come contatto.
6. **Aggiungi un canale.** Tocca i 3 puntini in alto a destra, scegli *Aggiungi Canale* e poi *Unisciti a un canale Hashtag*, e scrivi il nome. Per una prova usa `#test`. Il tuo [gruppo locale](/community/) sa quali canali ci sono vicino a te, come `#nl`.

Ti piacerebbe incontrare gli altri di persona? Guarda se c'è un [incontro](/meetings/) vicino a te.

## Quando qualcosa non funziona {#troubleshooting}

- **L'app non trova il tuo nodo, o l'abbinamento non riesce.** Forse hai messo la versione USB sulla tua scheda. Continua a leggere in [Bluetooth e abbinamento](/support/bluetooth/).
- **La tua lista dei contatti è ancora vuota dopo 2 giorni.** Continua a leggere in [nessun nodo o contatto](/support/no-nodes/).
- **Leggi gli altri, ma nessuno risponde.** Controlla prima se la tua regione è giusta. Continua a leggere in [i messaggi non arrivano](/support/messages/#reach).
- **Altro.** In [Aiuto](/support/) c'è una pagina per ogni problema, e il tuo [gruppo locale](/community/) conosce la mesh intorno a te.
