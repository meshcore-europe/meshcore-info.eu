---
title: Guida al ripetitore
lead: Un ripetitore messo in alto inoltra i messaggi per tutti quelli intorno, su un'intera città o valle. Scegli un posto, alimentalo con il sole, configuralo e resta nei limiti di legge.
description: 'Pianifica, alimenta, configura e usa a norma di legge un ripetitore MeshCore in Europa: scelta del sito, dimensionamento solare, impostazioni CLI, limiti di potenza e duty cycle a 868 MHz.'
eyebrow: 868 MHz · fino a 500 mW · senza licenza
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'dc269d66'
  seeded: '2026-12-25'
  fields: {title: '4608abcd', lead: 'bc670c65', description: '9e483ce5', eyebrow: '9fd33416'}
  sections: ['a991144a', '53c838fd', 'ede40fa5', '29faa3e7', '53a826f0', 'b9991666', '6011f584', 'b6f31ccc', 'ec903c7d', '4476f476', '92beca03', '17634750', 'cadf6024', 'e9cc6834', '2e6e59ca', 'cc266810']
  blocks: ['154bfe2c', 'ed2b1adf', '432543ee', '4e140e98', '6256f960', 'd0f7543a', '9ef3580f', '945e5c87', 'f10f753e', 'd0ef4c21', '3476aef7', '1bab7bec', 'a0457619', '2b9fab3b', 'b13d1947', 'c2bad16f', '636edc86', 'c2d6bcd1', '1cea1a15', '7f12b175', '98874949', '96d1ebad', 'dbd9fa1f', '0d2b5202', 'ca7fb880', '9958aad3', '73642ab6', 'cca1bbdf', '64ef011d', '797cf601', '8265af24', 'b2b5e54d', 'e57141b3', 'fbe995bb', 'a116fdfc', 'dd084dc7', 'a3836de0', '410efb21', 'f5c0c0ac', 'e7f16724', 'd3af2600', 'efd2aa3c', '1665c889', '2b1d995b', '992bed82', 'e34f0968', '6555ea61', '62eb1543', '002619f6', '061fdd52', '40cff582', 'bdc66db0', 'b59f248c', '7184bd63', 'de5a24f9', '351f01e0', '48c7422f', '9d3c0836', '50af0550', 'dd7c556b', '240126df', 'bba068a3', '81a475b8', 'a53e42b5', '36ff1db4', 'e4ca8602', 'e4594afd', '3b24b8e9', '58330858', '68f2966e', 'd7418228', '23536e60', 'cbc5c2d1', '2ea02ba9', '92540256', '6e21f681', 'a8c12311', '3382ae7f', 'cdeafb0f', '7cf2bc81']
---

I ripetitori reggono la mesh. I companion, le radio da cui scrivi, non ritrasmettono i messaggi, quindi senza ripetitori raggiungi solo chi è nella tua portata diretta. Un ripetitore nel posto giusto amplia la mesh per tutti quelli che ha intorno. Questa guida si basa sul firmware MeshCore 1.19.0.

Prima di iniziare, parla con il tuo [gruppo locale](/community/). Sanno dove manca copertura, quale [preset usa la tua zona](/guides/settings/) e che nome dare ai ripetitori. Guarda le [mappe di copertura](/map/) per trovare i ripetitori vicini e saluta sui [canali](/guides/channels/) pubblici o locali.

## Ti serve davvero? {#need}

Un ripetitore ritrasmette ogni messaggio flood che riceve, e tutti i ripetitori a portata si dividono lo stesso tempo di trasmissione. Dove la mesh ti raggiunge già, un ripetitore in più aggiunge traffico, non copertura. Un companion messo in alto, alla finestra della soffitta o sul balcone, può bastarti.

Più ripetitori nello stesso posto non si dividono il lavoro. Ogni ripetitore che sente un messaggio lo ritrasmette, dopo una breve attesa casuale. Con 5 ripetitori a portata l'uno dell'altro, un messaggio parte 6 volte, e ogni ripetitore ci spende il proprio [duty cycle](#duty-cycle). Lì un sesto ripetitore non fa passare nessun messaggio in più: aggiunge solo una settima trasmissione. I ripetitori aggiungono capacità solo dove portano messaggi diversi: dove non si sentono tra loro, o in [regioni](/guides/settings/#traffic) diverse. Perché una dorsale separata con celle intorno non risolve ancora il problema lo trovi in [hub and spoke](/guides/hub-and-spoke/).

Installa un ripetitore dove manca copertura:

- le [mappe di copertura](/map/) non mostrano ripetitori vicino a te, o solo ripetitori che il tuo companion non sente;
- il tuo gruppo locale dice che la zona ne ha bisogno.

Una mappa mostra dove sono i ripetitori, non se il tuo companion li raggiunge.
Verificalo prima di decidere:

- **Scopri i nodi vicini.** Questa funzione dell'app MeshCore chiede ai
  ripetitori a portata diretta di rispondere e mostra quanto bene ognuno
  ti sente. Sul tuo companion serve il firmware 1.10.0 o successivo.
- **Fai un giro.** Porta il tuo companion in giro per la zona, fai il ping
  ai ripetitori e invia messaggi di prova. Dove i messaggi non passano più,
  manca la copertura.
- **Segui un messaggio di prova.** Invia un messaggio su un canale e
  cercalo su un [analizzatore](/map/). Lì vedi quali ripetitori l'hanno
  ritrasmesso.

In una zona trafficata il tuo ripetitore ne sente molti altri. In quel caso può bastare una
[potenza di trasmissione](#erp) più bassa, che evita al tuo ripetitore di aggiungere
traffico in zone lontane.

## Scegli il sito {#site}

L'altezza conta più della potenza. A 868 MHz il segnale LoRa viaggia meglio in vista ottica libera. Colline, edifici e alberi fitti tolgono molta più portata di quanta ne recuperino pochi milliwatt in più.

- **Sali in alto.** Un tetto, un traliccio, un edificio alto o una collina
  coprono molto più di un davanzale. Anche pochi metri sopra i tetti circostanti
  aiutano. Per qualche esempio, guarda i [siti che usa DTIS](https://www.dtis.io/locaties)
  nei Paesi Bassi: 30 ripetitori, da 10 a 208 m di altezza. In Drenthe, un
  ripetitore si trova sulla [torre TV di Hoogersmilde](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/).
- **Tieni l'antenna libera.** Montala sopra i bordi del tetto, lontano da
  metallo, grondaie e altre antenne.
- **Controlla la visuale.** Strumenti come [HeyWhatsThat](https://www.heywhatsthat.com/)
  mostrano cosa si vede da un punto. L'app MeshCore
  [calcola fin dove arriva un ripetitore in quel punto](#check-site).
- **Lascia spazio libero.** Un percorso radio ha bisogno di spazio libero intorno
  alla linea diretta, non solo della linea stessa. A 868 MHz quello spazio è di circa
  20 m intorno al centro di un percorso di 5 km. Su 20 km è di circa 40 m.
- **Chiedi il permesso.** Ottieni il consenso del proprietario per il tetto o il
  traliccio e accordati su come raggiungerai il ripetitore per la manutenzione.
  Mandagli [Un ripetitore sul tuo edificio](/guides/host-a-repeater/). Risponde
  alle sue domande e contiene un breve accordo da firmare.

### Controlla un sito nell'app {#check-site}

Dalla versione 1.33, l'app MeshCore ha questi strumenti nel menu, alla voce
**Tools**. Funzionano senza una radio collegata.

- **Line of Sight** disegna il terreno tra 2 punti e, sopra di esso, lo spazio che serve al
  segnale. Tieni premuti 2 punti sulla mappa o tocca i ripetitori.
- **Antenna Coverage** mostra sulla mappa fin dove arriva un'antenna posta in 1 punto.
  Tieni premuto un punto o tocca un ripetitore. Aggiungi altri punti per confrontare i siti.

Dal computer, scegli **Add Point** nel menu dello strumento e inserisci le coordinate.

Entrambi gli strumenti partono con l'antenna della tua postazione a 5 m, quindi
inserisci nelle impostazioni dello strumento l'altezza che prevedi. Antenna Coverage
parte con un'antenna ricevente a 1 m. Senza una radio collegata, Line of Sight parte
da 915 MHz: nelle sue impostazioni inserisci la frequenza del tuo [preset](/guides/settings/).

Gli strumenti calcolano in base ai dati di altitudine e non testano la tua radio. Controlla tu alberi ed edifici nuovi, poi porta un companion sul posto e guarda quali ripetitori sente.

Una [misurazione a Bonn](https://github.com/mclab-hbrs/lora-bonn) mostra il perché.
Per 230 giorni, alcuni sensori sui camion dei rifiuti hanno inviato messaggi LoRa a 9
ricevitori sui tetti. Alla stessa distanza, il segnale variava spesso di dieci volte
da una strada all'altra. Un calcolo con dati altimetrici dettagliati non lo
prevedeva meglio di una formula semplice. La maggior parte dei messaggi arrivava
da circa 3 km, quello più lontano da 13 km, con le impostazioni di LoRaWAN anziché quelle di MeshCore.

![Line of Sight nell'app MeshCore: il terreno tra 2 punti e lo spazio che serve al segnale sopra di esso](/media/guides/line-of-sight.webp)

![Antenna Coverage nell'app MeshCore: su una mappa, l'area che un'antenna su una collina può raggiungere](/media/guides/antenna-coverage.webp)

## Hardware {#hardware}

- **Scheda.** Scegli una scheda nRF52 a basso consumo, come la
  [Heltec T114](/devices/), RAK WisBlock o il SenseCAP Solar Node. Le schede
  ESP32 consumano di più (la pagina dei dispositivi le indica come High), e
  questo rende difficile l'alimentazione solare.
- **Antenna.** Usa un'antenna pensata per 868 MHz, montata in verticale. La
  [guida alle antenne](/guides/antenna/) tratta tipi, connettori, cavo e
  montaggio. Il guadagno dell'antenna conta ai fini del limite legale di potenza:
  vedi [Limiti legali](#legal).
- **Cavo.** Tieni corto il cavo coassiale, o usa un cavo a bassa perdita. A
  868 MHz pochi metri di cavo sottile possono farti perdere metà della potenza.
- **Contenitore.** Una scatola resistente alle intemperie (IP65 o superiore)
  con un pressacavo, un foro di sfiato o di scarico contro la condensa e un
  colore chiaro o un parasole. Le batterie soffrono il caldo e non si possono
  caricare sotto lo zero.
- **Fulmini.** Un'antenna sul tetto è un bersaglio. Segui le norme locali per
  la messa a terra, o montala dove un fulmine non possa raggiungere l'impianto
  elettrico dell'edificio.

**Guarda alcuni montaggi completi.** La comunità ceca elenca
[montaggi di ripetitori](https://meshcore.cz/en:hardware:stavby) con componenti,
prezzi e una valutazione del rischio di incendio. Sono esempi e la wiki non li
ha verificati. Le batterie possono prendere fuoco: costruiscine uno tu solo
se conosci l'elettronica.

## Alimentazione e dimensionamento solare {#power}

Un ripetitore solare deve superare le settimane più buie dell'inverno. Prima attiva
il risparmio energetico: dopo `powersaving on` il ripetitore dorme tra un pacchetto
e l'altro. Funziona sulle schede nRF52 e sulle schede ESP32 il cui firmware non ha
un bridge. Poi dimensiona la batteria e il pannello:

1. **Misura il consumo.** Collega il ripetitore configurato a un misuratore di potenza USB per un giorno. Leggi l'energia consumata in wattora (Wh). Il traffico della tua zona cambia il valore, quindi se puoi misura sul posto.
2. **Aggiungi una riserva.** Prevedi una batteria che basti per almeno 5-7 giorni senza sole utile.
3. **Trova il tuo sole invernale.** Lo [strumento PVGIS](https://re.jrc.ec.europa.eu/pvg_tools/en/) gratuito dell'UE mostra, per qualsiasi luogo, quanta energia produce un pannello ogni mese. Usa il mese con meno sole.
4. **Dimensiona il pannello.** Il pannello deve reintegrare il consumo di ogni giorno in quel mese peggiore, con un margine per le perdite di carica.

Un esempio pratico, con numeri ipotetici: un ripetitore che consuma 1 Wh al giorno richiede una batteria di almeno 7 Wh per una settimana di riserva, circa 2 Ah di capacità utile a 3.7 V. Se PVGIS dice che un pannello da 1 W nel tuo sito dà 0.5 Wh al giorno a dicembre, ti serve un pannello di almeno 2 W. Con 3-5 W hai margine per nuvole, neve e invecchiamento.

### Inclina il pannello {#panel}

Il sole d'inverno resta basso, quindi un pannello posato in piano ne raccoglie poco. Orientalo a sud e inclinalo tra 60 e 70°. Anche la neve scivola via prima.

Ecco quanto rende ogni watt di pannello in una giornata media di dicembre:

| Luogo | In piano | Inclinato a 60° |
| --- | --- | --- |
| Roma | 1,34 Wh | 3,13 Wh |
| Monaco di Baviera | 0,71 Wh | 1,85 Wh |
| Amsterdam | 0,37 Wh | 1,08 Wh |
| Stoccolma | 0,08 Wh | 0,54 Wh |
| Trondheim | 0,01 Wh | 0,08 Wh |
| Tromsø | 0 Wh | 0 Wh |

Calcolato con PVGIS 5.2 per un pannello orientato a sud, con perdite del 14%. Alberi,
edifici e neve abbassano questi valori. Ultima verifica: 3 dicembre 2026.

**All'estremo nord**, il sole non basta a tenere acceso un ripetitore per tutto l'inverno. Vicino
a Tromsø a dicembre e gennaio non dà nulla, con qualsiasi inclinazione. Scegli un posto
con l'alimentazione di rete, o metti in conto che il ripetitore si fermi finché il sole non torna.

### Abbina il pannello alla scheda {#panel-voltage}

Una tensione troppo alta può danneggiare l'ingresso solare di una scheda. Controlla il limite della tua scheda
prima di comprare un pannello:

- La scheda base RAK19007 accetta
  [al massimo 5,5 V](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/).
- Per la Heltec T114, Heltec consiglia
  [un pannello di circa 5 V](https://heltec.org/project/mesh-node-t114/).
- La Heltec MeshSolar richiede un pannello da
  [18 a 24 V](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf).

Un pannello da 12 V richiede un caricatore apposito, tra il pannello e la batteria.

## Configuralo {#config}

**Flasha.** Usa il [flasher](/firmware/flasher/) e scegli **Ripetitore** come ruolo della tua scheda. Vedi [Primi passi](/get-started/#flash) per i passaggi del flash.

**Configura via USB.** Con il ripetitore ancora collegato al computer, apri la [console seriale](/firmware/console/) di questo sito, o [config.meshcore.io](https://config.meshcore.io). Puoi anche usare qualsiasi terminale seriale a 115200 baud. I comandi più importanti:

| Cosa | Comando |
|---|---|
| Cambia la password di amministratore | `password <new password>` |
| Password per gli ospiti, che possono leggerne lo stato | `set guest.password <password>` |
| Password per leggere anche i sensori, dalla 1.19 | `set ro.password <password>` |
| Dagli un nome | `set name <name>` |
| Preset radio: frequenza, larghezza di banda, SF, CR (riavvia per applicarlo) | `set radio <freq>,<bw>,<sf>,<cr>` |
| Limite di duty cycle, in percentuale | `set dutycycle 10` |
| Potenza di trasmissione del chip radio, in dBm | `set tx <dBm>` |
| Posizione, così compare sulle mappe | `set lat <degrees>` e `set lon <degrees>` |
| Recapiti per gli altri gestori | `set owner.info <text>` |
| Ore tra gli annunci flood, quelli che sente tutta la mesh | `set flood.advert.interval <hours>` |
| Annuncialo subito | `advert` |
| Riavvia | `reboot` |

La password di amministratore predefinita è `password`, e chiunque accede con questa diventa amministratore. Cambiala prima che il ripetitore vada in onda.

All'inizio la password per gli ospiti è vuota. Così chiunque può accedere come ospite senza
password e leggere lo stato del ripetitore e i suoi vicini. Ogni richiesta è
traffico sulla mesh. Imposta una password per gli ospiti e dalla a chi ne
ha bisogno.

Dalla 1.19 un ripetitore può avere anche una password di sola lettura. Chi accede con questa password legge anche i sensori del ripetitore, ma non modifica nulla. All'inizio è vuota, e in quel caso nessuno può usarla. Le 3 password devono essere diverse tra loro.

**Limita gli annunci.** Un ripetitore instrada anche senza annunci. I suoi annunci
servono solo a metterlo nelle liste dei contatti degli altri. Un annuncio flood si
diffonde come un primo messaggio: ogni ripetitore che lo sente lo ritrasmette, fino
a 8 hop per impostazione predefinita. Di base un ripetitore ne invia uno ogni 47 ore.
Disattivalo con `set flood.advert.interval 0`, a meno che il tuo
[gruppo locale](/community/) non lo chieda. Se lo tieni, l'intervallo più lungo è di
168 ore. Un annuncio zero-hop raggiunge solo i nodi a portata diretta e costa una sola
trasmissione. Un ripetitore nuovo ne invia uno ogni 2 minuti, finché non salvi
un'impostazione. Se vuoi tenerli, imposta `advert.interval` tra 60 e 240 minuti.

**Scegli un nome.** Chiamalo come il tuo gruppo locale chiama i suoi ripetitori.
Se non hai un gruppo, mettici il paese, il luogo e un nome breve, per esempio
`DE-63477-MUF1`. Così gli altri gestori vedono dove si trova il ripetitore. Un nome
può avere fino a 31 byte, e in un annuncio che contiene anche una posizione ne entrano 23.

**Usa il preset della tua zona.** [Impostazioni consigliate](/guides/settings/) elenca i valori di `set radio` per paese. Con altri valori, il tuo ripetitore non sente la mesh. Per EU/UK (Narrow) il comando è `set radio 869.618,62.5,8,8`.

**Regola l'orologio.** Senza un modulo orologio (RTC), un ripetitore perde l'ora
a ogni interruzione di corrente e riparte da maggio 2024. Inoltre, mentre è acceso,
il suo orologio si sfasa: va sempre più avanti o più indietro. Quindi regola l'orologio
ogni tanto: accedi da remoto dall'app e usa `clock sync`, oppure imposta l'ora via USB.
Con un modulo RTC ti serve di rado: conserva l'ora anche senza corrente e si sfasa
molto meno. Il firmware riconosce da solo un modulo DS3231, RV3028, PCF8563 o
RX8130.

**Una scheda con GPS** imposta entrambi al posto tuo. Dopo `gps on` il ripetitore prende
l'ora dal GPS ogni 30 minuti, e `gps setloc` copia la sua posizione in
`lat` e `lon`. Il GPS consuma corrente per tutto il tempo in cui resta acceso. Con l'alimentazione solare, esegui
`gps setloc` una volta sul posto e spegni il GPS con `gps off`. Dopo, per l'orologio
serve di nuovo `clock sync`. Dalla versione 1.19, `gps period 1h` attiva il GPS una volta
all'ora invece di tenerlo sempre acceso.

**Gestiscilo da remoto.** Quando è nella mesh, accedi dall'app MeshCore con la password di amministratore. Lì leggi il suo stato e usi gli stessi comandi via radio. Alcuni comandi funzionano solo via USB, come `set freq` e il reset di fabbrica `erase`.

**Conserva la sua identità.** Prima di un erase, digita `get prv.key` via USB e conserva in un posto sicuro la chiave privata che compare. Dopo l'erase, `set prv.key <key>` e un `reboot` ridanno al ripetitore la sua vecchia identità. Così i nodi che lo conoscono lo ritrovano con lo stesso prefisso.

L'elenco completo dei comandi è nel [riferimento CLI di MeshCore](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).

## Aggiornalo via radio {#update}

Una volta che il ripetitore è in alto, lo aggiorni da terra. Accedi dall'app
MeshCore con la password di amministratore, apri la sua riga di comando e digita
`start ota`. Qui sotto trovi i passaggi per le schede nRF52 ed ESP32. Qualsiasi altra scheda risponde `Error`:
aggiornala via USB.

**Schede nRF52**, come RAK, Heltec T114, Seeed XIAO e SenseCAP Solar:

1. Scarica lo **ZIP** del nuovo firmware per la tua scheda dal [web flasher](https://flasher.meshcore.io).
2. Digita `start ota`. Il ripetitore risponde `OK` e compare via Bluetooth come `<board>_OTA`, per esempio `RAK4631_OTA`.
3. Apri l'app nRF Device Firmware Update sul telefono, scegli lo ZIP e il ripetitore, e avvia il caricamento. Ci vogliono pochi minuti.

Installa il [bootloader OTAFIX](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX)
su una scheda nRF52 prima di installarla in alto. Con il bootloader di serie, un
aggiornamento fallito si ripara solo via USB. Con OTAFIX la scheda torna in
modalità aggiornamento e tu riprovi via Bluetooth. `get bootloader.ver` mostra
quale bootloader ha la scheda: con OTAFIX la risposta contiene `OTAFIX`.

Dopo un aggiornamento, `ver` mostra la versione del firmware che gira ora.

**Schede ESP32**, come le Heltec V3 e V4:

1. Scarica dal web flasher il `.bin` **non-merged** per la tua scheda:
   il file senza "merged" nel nome.
2. Digita `start ota`. Il ripetitore apre una rete Wi-Fi chiamata `MeshCore-OTA`
   e risponde con l'indirizzo della sua pagina di caricamento.
3. Quando sei nel raggio del Wi-Fi, collega il telefono o il portatile a quella rete, apri
   l'indirizzo e carica il file.

## Limiti di legge {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
I preset europei di MeshCore stanno nella sottobanda **869.40-869.65 MHz**. Nell'UE, nel Regno Unito, in Svizzera e in Norvegia è aperta ai dispositivi a corto raggio senza licenza, entro questi limiti:

- al massimo **500 mW e.r.p.** di potenza irradiata;
- al massimo **10% di duty cycle**: non più di 360 secondi di trasmissione in un'ora, per dispositivo. In alternativa un dispositivo può usare il listen-before-talk con adaptive frequency agility come definito in ETSI EN 300 220-2;
- l'intero segnale, largo al massimo 250 kHz, deve restare dentro la sottobanda.

La banda è condivisa: non devi disturbare i servizi con licenza, e altri possono disturbare te.
La radio deve avere la marcatura CE (in Gran Bretagna, CE o UKCA).
{{< /callout >}}

Fonti: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845), Allegato 1, banda h1.7;
[Decisione della Commissione 2006/771/CE](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123) e le sue modifiche;
[ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf), banda O.

### Potenza: e.r.p. e la tua antenna {#erp}

Il limite vale per la potenza *irradiata*, misurata rispetto a una semplice antenna a dipolo (e.r.p.). Il guadagno d'antenna si somma; la perdita del cavo si sottrae. I produttori indicano il guadagno d'antenna in dBi, cioè 2.15 dB in più dello stesso guadagno in dBd (rispetto a un dipolo). Tieni questa somma a 27 dBm (500 mW) o meno:

> potenza di trasmissione (dBm) + guadagno d'antenna (dBi) − perdita del cavo (dB) − 2.15 ≤ 27

- Una scheda che trasmette 22 dBm in un'antenna da 5 dBi con 1 dB di perdita nel cavo: 22 + 5 − 1 − 2.15 = 23.85 dBm, circa 240 mW e.r.p. Entro il limite.
- Una scheda con un amplificatore da 30 dBm (1 W) in un'antenna da 3 dBi: 30 + 3 − 2.15 = 30.85 dBm, circa 1.2 W e.r.p. Oltre il limite; abbassa la potenza di trasmissione.

`set tx` imposta l'uscita del chip LoRa, in dBm. Il chip SX1262 arriva al massimo a 22 dBm; il firmware non controlla il numero che inserisci. Le schede con un amplificatore aggiuntivo, come la Heltec V4 o la Station G2, trasmettono molto più del numero che imposti. Controlla la tabella del produttore prima di impostarlo, e parti da valori bassi.

### Duty cycle {#duty-cycle}

Un ripetitore trasmette per tutti quelli intorno, quindi consuma il suo tempo di trasmissione più in fretta di un companion. Il limitatore di duty cycle di MeshCore è impostato di default al 50%, più di quanto consente questa banda. Impostalo al 10% su ogni ripetitore:

```text
set dutycycle 10
```

### Precisione della frequenza {#frequency}

Il canale EU/UK (Narrow), 869.618 MHz con 62.5 kHz di larghezza di banda, arriva fino a 869.649 MHz: meno di 1 kHz sotto il limite superiore della sottobanda. Il segnale deve restare nella banda a ogni temperatura. Per questo serve un quarzo compensato in temperatura (TCXO). Quasi tutte le schede attuali ne hanno uno; le schede più vecchie senza TCXO, come la Heltec V2, derivano troppo per funzionare in modo affidabile a 62.5 kHz.

### Note per paese {#countries}

- **Gli Stati membri dell'UE** devono rendere disponibile questa sottobanda a queste condizioni (Decisione 2006/771/CE, Articolo 3).
- **Regno Unito:** gli stessi limiti, nella [IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices) di Ofcom.
- **Svizzera e Liechtenstein:** gli stessi limiti, nella [RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09) dell'UFCOM.
- **Norvegia:** gli stessi limiti, nel [regolamento sulle autorizzazioni generali](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77) (fribruksforskriften).

Queste note non sono una consulenza legale. Le norme cambiano; nel dubbio, verifica con l'autorità nazionale competente.

## Checklist di installazione {#checklist}

Prima di montare il ripetitore in alto, segui la
[checklist del ripetitore](/guides/repeater-checklist/). Indica ogni punto da
controllare, con il comando che lo mostra.
