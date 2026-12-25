---
title: Che cos'è MeshCore?
lead: MeshCore invia messaggi di testo via radio, da nodo a nodo. Funziona senza internet e senza abbonamento.
description: MeshCore invia messaggi di testo via radio LoRa, da nodo a nodo, senza internet né abbonamento. Tipi di nodo, instradamento, crittografia e la banda 868 MHz.
eyebrow: MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '12801d33'
  seeded: '2026-12-25'
  fields: {title: '06eda66b', lead: 'c0174569', description: '545865a8', eyebrow: '559ddc16'}
  sections: ['665d8e7c', '9e1e2d85', '0a55792c', '8bcb0f35', 'efbcc998', 'ed7ee065', '99466d49', '179c1163', 'e6b1bf13']
  blocks: ['b44e13e7', '55e4248c', 'c0324d05', 'b20e61c3', 'b7b981e6', '68ed3005', 'cabeb32d', 'b2ca68ba', '29800589', '62e5cecb', '0d0e2a8b', '0596f602', 'eec63bed', '183a79e4', '47910535', '1decc88c', '4c1e2720', 'da56063f', 'fad1588e', '52e0859f', '446e9527', 'aabff6fd', '10998bc8', 'ba7c6c43', 'a51c9c99', '431021a0', '83c03732', 'e908ca85', '8f79fbf9', 'd4b49252', '3323d83e', '857c37dc', '10d44ee6', 'bd238f09', '794792be', 'd0a691ed', '1a490368', '8bfa5fee', '053d85bc']
---

MeshCore è un software libero per piccole radio LoRa. LoRa è una tecnica radio
che invia piccole quantità di dati su lunghe distanze, con pochissima energia. Una radio con MeshCore si
chiama *nodo*. Abbinata all'app sul tuo telefono o portatile, oppure con schermo e tastiera
propri, invia testo a persone a chilometri di distanza. In mezzo non ci sono antenne, router o operatori.

Il software è open source. Lo sviluppano su
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore) con licenza
MIT.

## Che cosa non è MeshCore {#not}

Sei alle prime armi con la radio? Ecco le cose che la gente si aspetta più spesso
da MeshCore, e che MeshCore non fa.

- **Non è internet e non è un telefono.** MeshCore manda brevi messaggi di testo,
  lunghi più o meno come un SMS sul telefono. Niente voce, foto, video
  o siti web, e non puoi raggiungere un normale numero di telefono.
- **Non è un servizio di emergenza.** Nessun servizio di emergenza si impegna
  ad ascoltare la mesh. Sappiamo che la mesh può funzionare. Se funzioni anche in
  un'emergenza, nessuno lo sa.
- **Non è istantaneo, e non arriva ovunque.** Un messaggio salta da radio a
  radio e può metterci qualche secondo, oppure non arrivare affatto. Se arriva o no
  dipende dai ripetitori intorno a te, dall'altezza, dagli edifici e dalla tua
  antenna. Una piccola radio in casa spesso non raggiunge nessuno. Un ripetitore
  su un tetto arriva a chilometri.
- **Non è un servizio che qualcuno gestisce per te.** Non c'è un provider, né
  un helpdesk, né una copertura garantita. La mesh esiste dove le persone della
  community hanno installato dei ripetitori.
- **Non tutto quello che passa sulla mesh è privato.** I messaggi diretti sono cifrati. Public e i canali
  con l'hashtag invece li può leggere chiunque. Il nome del tuo nodo e la
  posizione che condividi sono visibili a chiunque sia nel raggio di ricezione.
  Gli [observer](/network/) riportano su mappe pubbliche ciò che sentono. La
  [sezione sulla cifratura](#encryption) spiega che cosa resta privato.
- **Non è illimitato.** In una zona tutti condividono un solo canale radio, e
  le regole per la [banda 868 MHz](#band) limitano quanto a lungo ogni radio
  può trasmettere. Ogni messaggio toglie tempo di trasmissione a tutti gli altri.
  Per questo bot, annunci frequenti e messaggi di prova rallentano la mesh per tutti.
- **Non è Meshtastic.** Meshtastic è un sistema diverso che gira più o meno
  sulle stesse schede. I due sistemi non possono comunicare tra loro.

## La mesh in un minuto {#mesh}

Una radio LoRa arriva a qualche chilometro in città, e molto più lontano da una
collina o da un tetto. Per andare oltre, le radio si passano i messaggi a
vicenda: questa è una *mesh*. In MeshCore a passare i messaggi sono radio dette
*ripetitori*. Un ripetitore che riceve un messaggio lo ritrasmette. Così il
messaggio può attraversare un'intera regione.

La mesh non appartiene a nessuno. Ogni nodo e ogni ripetitore è di qualcuno
della community. La mesh arriva fin dove arrivano i loro ripetitori.

## I tipi di nodo {#roles}

Scegli che tipo di nodo è quando ci installi MeshCore. Il tuo primo nodo è un companion. Oltre ai 3 qui sotto c'è il nodo sensore, che misura cose: vedi [per cosa lo usa la gente](#uses).

**Companion.** La tua radio personale. Si abbina all'app MeshCore sul telefono o
sul portatile via Bluetooth o USB. Alcuni hanno schermo e tastiera propri. Nell'app
leggi e scrivi. Il companion conserva i tuoi contatti e canali, e i messaggi
arrivati mentre l'app non era collegata. Un companion non inoltra i messaggi degli altri.

**Ripetitore.** Una radio messa in alto che inoltra i messaggi di tutti. La
maggior parte funziona a energia solare. Te ne serve uno tuo solo dove la mesh non
arriva ancora. Non ha un'app propria. Lo configuri via USB, oppure
accedi con una password e lo gestisci via radio. La
[guida ai ripetitori](/repeater-guide/) spiega come fare.

**Room server.** Una piccola bacheca sulla mesh. Quando accedi, ricevi i post
che hai perso mentre eri fuori portata, fino agli ultimi 32. Il room server li
tiene solo in memoria, quindi un riavvio o un'interruzione di corrente li
cancella. Un gruppo locale lo usa per gli avvisi.

## Come un messaggio trova la strada {#routing}

Ogni nodo ha una chiave segreta e una chiave pubblica. La chiave pubblica è la sua identità. Un nodo
si presenta con un *annuncio*: un pacchetto firmato con il suo nome e, se vuoi,
la sua posizione. Una persona compare nei tuoi contatti dopo che ti è arrivato
uno dei suoi annunci, o quando scansioni il suo codice QR. Nell'app c'è un pulsante per inviare il tuo.

Il tuo primo messaggio a un contatto parte come *flood*. Ogni ripetitore che
lo riceve lo inoltra una volta e aggiunge il proprio ID breve lungo il tragitto. La risposta
riporta indietro quell'elenco di ID. Da quel momento i tuoi messaggi a quel contatto
seguono il percorso registrato, e trasmettono solo i ripetitori che ne fanno parte. Quando il percorso
si interrompe, l'app manda di nuovo un flood. Ogni direzione ha un percorso proprio, quindi
i tuoi messaggi e le risposte possono passare da ripetitori diversi.

Il destinatario conferma ogni messaggio diretto, e la tua app lo segna allora come arrivato. A volte si perde solo la conferma sulla via del ritorno. L'altra persona ha già letto il tuo messaggio mentre la tua app aspetta ancora.

I messaggi inviati a un canale non hanno un indirizzo preciso, quindi vanno sempre in flood. Nessuno
ne conferma la ricezione: non sai chi li ha ricevuti, e un nodo fuori portata
li perde per sempre. Solo un [room server](#roles) conserva i post per leggerli in seguito.

I ripetitori ricordano quello che hanno inoltrato di recente e scartano le copie
che arrivano di nuovo per un'altra via. Un messaggio può attraversare fino a 64 ripetitori, oppure 32 se il preset usa ID da 2
byte.

## Fin dove arriva un messaggio {#reach}

Gli observer sono nodi che riferiscono ciò che sentono a [meshcore-analyzer.eu](https://meshcore-analyzer.eu/). I loro rapporti mostrano fin dove arrivano i messaggi in pratica. Questi numeri sono del 25 dicembre 2026.

Gli observer hanno sentito circa 590.000 pacchetti diversi in 24 ore, da 38 paesi. Solo nel canale Public, la gente ha scritto da 7.500 a 9.500 messaggi al giorno nella settimana precedente.

La maggior parte dei collegamenti è corta. Più della metà dei collegamenti tra 2 nodi è più corta di 20 km, e 9 su 10 sono più corti di 100 km. Il collegamento più lungo dai Paesi Bassi che funziona in entrambe le direzioni arriva a 149 km, fino in Germania.

La maggior parte dei pacchetti arriva dopo pochi hop. Un hop è un passo da un ripetitore al successivo. Metà di tutti gli annunci viene sentita entro 4 hop, e 9 su 10 entro 8.

Quindi raggiungi la tua città e la tua regione, e a volte il paese vicino. Non chatti con l'altro capo dell'Europa, ed è voluto: le [regioni](/guides/settings/) tengono i messaggi in ambito locale, e questo lascia tempo di trasmissione a chi è nei dintorni.

## Cifratura e privacy {#encryption}

I tuoi messaggi diretti sono cifrati end-to-end: solo tu e l'altra persona potete
leggerli. Un ripetitore vede il destinatario di un pacchetto solo come un indizio
da 1 byte.

I canali sono cifrati con una chiave condivisa. Chi può leggerli dipende quindi
da chi ha quella chiave:

- **Public** è già configurato su ogni companion. La sua chiave è pubblicata,
  quindi chiunque può leggerlo.
- **I canali hashtag**, come `#utrecht`, ricavano la chiave dal loro nome.
  Chiunque conosca il nome può entrare, quindi considera pubblici anche questi.
- **I canali privati** usano una chiave casuale che condividi tu, per esempio
  con un codice QR.

Il nome del mittente in un messaggio di canale è testo semplice. Nessuno lo
verifica, quindi chiunque abbia la chiave può scrivere con un nome qualsiasi. Un
messaggio diretto è firmato con la chiave del mittente, quindi lì sai chi l'ha scritto.

Gli annunci sono firmati ma non cifrati. Il nome del tuo nodo, e la sua posizione
se la condividi, li vedono tutti nel raggio di ricezione. Scegli un nome che non
dica più di quanto vuoi.

## La banda 868 MHz in Europa {#band}

In Europa, MeshCore usa una piccola parte della banda a 868 MHz che chiunque può usare senza licenza. Un *preset* è un insieme pronto di valori radio. Quello europeo, EU/UK (Narrow), usa 869.618 MHz con un canale di 62.5 kHz. Si trova nella sottobanda 869.40-869.65 MHz, che consente fino a 500 mW e.r.p. Lì un dispositivo può trasmettere al massimo il 10% del tempo. La [sezione legale della guida al ripetitore](/repeater-guide/#legal) riporta i dettagli e i limiti per paese.

Tutti in una zona usano lo stesso preset, altrimenti le loro radio non si
sentono. Alcuni paesi e regioni usano una variante: il tuo
[gruppo locale](/community/) sa quale.

## A che cosa serve {#uses}

- Restare in contatto durante le escursioni, in mare e ai festival dove la rete mobile
  è sovraccarica o assente. Funziona anche
  [senza un ripetitore](/guides/without-a-repeater/).
- Un canale di riserva per la famiglia o i vicini quando mancano la corrente o la rete
  mobile. Il 28 aprile 2025 Spagna e Portogallo sono rimasti senza corrente, in alcune
  zone fino a 20 ore. [Quando la corrente manca per giorni](/guides/power-cut/)
  spiega che cosa preparare prima che succeda.
- Una riserva per le autorità locali quando le loro reti abituali non funzionano. Ad
  Amsterdam, [Waag e il comune](https://waag.org/en/project/nodenet/)
  l'hanno provato da dicembre 2025 a maggio 2026, con 30 nodi MeshCore che
  i residenti tenevano in casa.
  In Drenthe, la [regione di sicurezza e 2 aziende](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/) hanno messo un
  ripetitore sulla torre TV di Hoogersmilde per provarlo.
- Chat locale su radio che appartengono alle persone stesse.
- Tenere in contatto una squadra di ricerca e soccorso dove non c'è rete mobile.
  MeshCore SAR, un'app della community su [Progetti](/projects/), aggiunge mappe e
  posizioni condivise.
- Controllare da casa un sito remoto. Ripetitori e nodi sensore comunicano la
  tensione della batteria e altre misure quando glielo chiedi.
- Tenere d'occhio un sensore. Un nodo sensore esegue il firmware di MeshCore per
  le misurazioni. Conserva lo storico della tensione della batteria. Se accedi come admin,
  ti avvisa quando la batteria è scarica. Gli avvisi per altre misure li aggiungi
  con il tuo codice.
- Comandare a distanza qualcosa, per esempio una pompa. Questa funzione la aggiungi al firmware
  del sensore con il tuo codice.
- Sperimentare con radio, antenne, energia solare e software open source.

Alcune autorità stanno realizzando o testando un sistema di riserva su MeshCore. Abbiamo
verificato questi esempi a novembre 2026.

- Il ciclone Gabrielle ha interrotto tutte le comunicazioni a Tairāwhiti, in Nuova Zelanda. A
  settembre 2025 la protezione civile della regione ha indicato MeshCore come
  [uno di almeno 6 sistemi di riserva per comunicare](https://www.scoop.co.nz/stories/AK2509/S00669.htm).
  Stava anche installando ripetitori a energia solare come dorsale della rete.
- Il distretto tedesco di Bad Kissingen
  [sta realizzando una rete per messaggi di testo basata su MeshCore](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html)
  per autorità, servizi di emergenza e siti critici. Le caserme dei vigili del fuoco
  sono le prime a collegarsi.
- Il consiglio comunale di Hilversum, nei Paesi Bassi,
  [ha approvato con 34 voti a 1 una sperimentazione](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien)
  con un ripetitore sulla torre del municipio. Il comune
  [la valuterà nell'autunno 2027](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/).
- 2 regioni di sicurezza olandesi, che organizzano la risposta alle crisi, stanno
  sperimentando MeshCore:
  [Limburgo Meridionale](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  e [Drenthe](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Secondo la Drenthe è troppo presto per dire come o quando potrà usarlo.
- A Dalfsen, sempre nei Paesi Bassi, alcuni volontari
  [portano avanti un progetto pilota insieme ai comuni](https://noodnetoverijssel.nl/).
  Usano in primo luogo la radio in fonia e MeshCore come secondo livello per i messaggi di testo.

Nessuno sa se la mesh vicino a te funziona in caso di emergenza.
