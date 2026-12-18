---
title: Filtro pacchetti
lead: 'Impedisci al tuo ripetitore di inoltrare traffico inutile: flood da lontano, un bot che non si ferma mai, un canale rumoroso. Prova prima un''impostazione, poi attivala.'
description: 'Il filtro pacchetti del firmware ripetitore DMC: cosa scarta, configurazioni pronte per un ripetitore normale e uno molto trafficato, ogni comando del filtro con il suo valore predefinito e come vedere cosa ha scartato.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-18'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', 'ea1c2257', '5c3bb152', '', '9662f282', '', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

Un ripetitore (un nodo che inoltra i messaggi) ripete tutto ciò che sente.
Su una mesh affollata questo comprende anche traffico inutile. Un bot scrive un messaggio ogni minuto. Un nodo rimanda
il suo annuncio, il saluto con cui gli altri lo trovano, a intervalli di pochi minuti.
Arrivano messaggi che hanno attraversato mezzo paese. Ogni ripetizione sottrae
tempo di trasmissione a chiunque ti stia intorno. Con il filtro dei pacchetti il tuo ripetitore scarta
quel traffico invece di inoltrarlo. Per scoprire prima cosa intasa la tua mesh,
e cos'altro aiuta oltre al filtro, leggi
[Rendi la mesh resiliente](/guides/resilient/).

{{< callout type="warning" >}}
Il filtro dei pacchetti fa parte del **firmware DMC per ripetitori**, la build per ripetitori
di [Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore). MeshCore
standard non ha un filtro dei pacchetti. Ha `region denyf *` e
`set flood.max.unscoped`, descritti nella pagina [comandi CLI](/guides/cli/). Questa
guida segue la build dev 1.19.0.1 del 5 dicembre 2026 (`99e4f96`). La
build stabile 1.19.0 non ha `filter snr`, né `filter allow`, né canali privati
nella lista di sorveglianza.
{{< /callout >}}

## Cosa fa il filtro {#what}

Il filtro esamina solo i pacchetti che il tuo ripetitore inoltra in flood
(cioè li invia a ogni nodo a portata). Non tocca mai ciò che il tuo ripetitore
invia da sé, né i pacchetti che seguono un percorso noto verso un nodo.
Passano anche i messaggi diretti e le richieste da e verso i tuoi contatti.
Può scartare:

- pacchetti che hanno già attraversato tanti ripetitori (hop) quanti ne consenti, per
  tipo di pacchetto;
- più pacchetti di uno stesso tipo al minuto di quanti ne consenti;
- un annuncio da un nodo che ne ha già inviato uno nelle ultime ore;
- flood che ha ricevuto con un segnale troppo debole per contare;
- messaggi su un canale che blocchi;
- tutto ciò che è passato da un ripetitore che blocchi;
- messaggi di gruppo di un certo mittente o con una certa parola o un certo schema, oppure solo
  alcuni di essi;
- messaggi di gruppo corrotti, o con una data più indietro o più avanti di quanto
  consenti.

Il filtro è **disattivato** finché non lo attivi. Lo configuri con dei comandi.
Puoi digitarli via USB nella [console seriale](/firmware/console/) di questo sito.
Oppure puoi inviarli dall'app MeshCore, come nella
[guida al ripetitore](/repeater-guide/#config).

## Scarica il firmware {#firmware}

Installa **DutchMeshCore Repeater** con il flasher della
[DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/). Il firmware
observer di [MQTT sul tuo observer](/guides/mqtt/) ha lo stesso filtro.

## Prima provalo {#dryrun}

In modalità dry-run il filtro conta ogni pacchetto che scarterebbe, ma lo inoltra comunque.
Prova così un'impostazione prima che scarti qualcosa:

```text
filter on
filter dryrun on
```

Con il dry-run attivo, la riga di stato di `filter` finisce con `(dry-run)`.
I conteggi indicano cosa avrebbe scartato. Lascialo attivo per un giorno, poi
guarda i numeri (vedi [Cosa ha scartato](#stats)). Quando i numeri ti
convincono, applicalo davvero:

```text
filter dryrun off
```

## Configurazioni consigliate {#configs}

### Un ripetitore normale {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Passano fino a 20 messaggi di gruppo al minuto e fino a 5 messaggi diretti al
minuto. I messaggi di gruppo danneggiati vengono scartati. La configurazione
normale del firmware consente 20 messaggi diretti al minuto. Questa pagina usa
i 5 che il firmware consiglia dal flood di messaggi diretti di luglio 2026.

### Un ripetitore molto trafficato {#busy}

Per un ripetitore in posizione elevata che sente un'intera regione, o uno che
viene inondato:

```text
filter on
filter malformed on
filter rate 05 10 60
filter rate 02 5 60
filter rate 04 5 60
filter advert 24
filter hops 05 16
filter hops 02 16
filter hops 04 8
```

Così dimezzi i messaggi di gruppo e gli annunci, e passa un solo annuncio al
giorno per nodo. I messaggi che hanno già attraversato 16 ripetitori vengono
scartati. Dopo un riavvio, per ogni nodo passa un annuncio. Anche la
documentazione del firmware imposta qui `filter hash 2`. Questa pagina lo
omette (il motivo è in [Tutte le impostazioni](#settings)).

### Blocca un canale rumoroso {#channel}

```text
filter channel add #bot
```

Il tuo ripetitore riceve ancora il canale. Non lo inoltra più ad altri
ripetitori e companion (i nodi da cui le persone scrivono). Fino a 16 canali.
Il nome di un canale inizia con `#`, oppure è `Public`.

I canali condividono un hash di 1 byte, quindi circa 1 canale su 256 ha lo stesso hash di
`#bot`. Il filtro controlla anche la chiave del canale, così quegli altri canali
passano comunque. `filter channel add hash #bot` blocca in base al solo hash, quindi
scarta anche gli altri canali.

### Rallenta un mittente {#sender}

Un bot che scrive troppo spesso su un canale che vuoi tenere:

```text
filter watch add #test
filter sender add Bob 60
```

I messaggi di Bob sul canale Public e su `#test` ora passano una volta al minuto. Il resto viene scartato. Il filtro si basa sul nome presente nel messaggio, quindi un mittente che cambia nome lo aggira.

Una regola che intercetta troppo, come `filter sender add *` per tutti,
può fare un'eccezione per un mittente:

```text
filter allow add PA1XYZ Public
```

Ora PA1XYZ supera ogni regola su mittente e testo nel canale Public. Puoi aggiungere fino a 8 eccezioni.
Ometti il canale per includere tutti i canali che le regole controllano.

### Un mittente che cambia nome {#changing-name}

Certo spam arriva con un nome nuovo a ogni messaggio. Guarda cosa non cambia
e scrivi la regola in base a quello.

Il nome conserva l'inizio e cambia solo il numero, per esempio `Spammer278`
e poi `Spammer540`. Cerca la corrispondenza con l'inizio:

```text
filter sender add Spammer*
```

Il nome sembra sempre lo stesso, ma è scritto con lettere quasi identiche
prese da altri alfabeti. La tua app mostra un solo nome; il filtro ne vede
decine. Quando il testo resta uguale, filtra in base a una parola del testo:

```text
filter text add #SpamSlogan
```

Scegli una parola che i messaggi normali non usano e prova prima la regola con
`filter dryrun on`. Una regola su una parola comune scarta anche messaggi veri.

### Blocca un ripetitore a monte {#path}

Quando il traffico inutile arriva da un solo ripetitore, bloccane il prefisso: la prima
parte del suo ID, in esadecimale (hex).

```text
filter path add a1b2
filter path list
filter stats path
```

`filter path list` mostra i prefissi che blocchi, `filter stats path` quanto
ha scartato ciascuno. Con `filter path remove a1b2` lo lasci di nuovo passare.
Un prefisso corto come `a1` blocca anche ogni altro ripetitore con un ID che
inizia con `a1`. Usa il prefisso più lungo possibile. Al massimo 8 prefissi.

## Tutte le impostazioni {#settings}

I tipi di pacchetto si indicano con un numero. Sul ripetitore, `filter types`
mostra gli stessi numeri con i nomi del firmware, come `TXT_MSG` e `GRP_TXT`:

| Numero | Tipo | Numero | Tipo |
| --- | --- | --- | --- |
| `00` | richiesta | `06` | dati di gruppo |
| `01` | risposta | `07` | richiesta anonima |
| `02` | messaggio diretto | `08` | percorso |
| `03` | conferma di ricezione | `09` | trace |
| `04` | annuncio | `10` | multiparte |
| `05` | messaggio di gruppo | `11` | controllo |

| Comando | Cosa fa | Valore iniziale |
| --- | --- | --- |
| `filter on` / `filter off` | Attiva o disattiva il filtro. | disattivato |
| `filter dryrun on` / `off` | Conta gli scarti, ma inoltra comunque tutto. | disattivato |
| `filter hops <type> <max>` | Scarta un tipo di pacchetto che ha già attraversato questo numero di ripetitori, da 0 a 64. | 32 per i messaggi di gruppo, 8 per il resto |
| `filter rate <type> <limit> <secs> [soft]` | Inoltra al massimo `limit` pacchetti di un tipo ogni `secs` secondi. Con `soft`, l'inoltro cala gradualmente da `soft` a `limit`. `0` disattiva il limite. | 20 ogni 60 s per messaggi diretti e di gruppo, 10 per gli annunci, 5 per il resto |
| `filter advert <hours>` | Inoltra l'annuncio di ogni nodo una volta per questo numero di ore, fino a 720. `filter advert clear` dimentica quali nodi sono già passati. | 0 (disattivato) |
| `filter snr <dB>` / `off` | Non inoltra un flood ricevuto sotto questo rapporto segnale/rumore, da -30 a 20. | disattivato |
| `filter channel add <#name>` | Interrompe l'inoltro di un canale. `filter channel add hash <#name>` blocca ogni canale con lo stesso hash. | nessuno |
| `filter path add <hex>` | Scarta tutto ciò che è passato da un ripetitore con questo prefisso, da 2 a 8 cifre hex. | nessuno |
| `filter sender add <name> [secs] [prob]` | Scarta i messaggi di gruppo di un mittente, sul canale Public e sui canali sorvegliati. `Bot*` corrisponde a ogni nome che inizia con Bot. | nessuno |
| `filter text add <word> [secs] [prob]` | Scarta i messaggi di gruppo che contengono una parola, sul canale Public e sui canali sorvegliati. `^word` corrisponde solo all'inizio, `word$` solo alla fine. | nessuno |
| `filter allow add <sender> [channel]` | Esenta un mittente da ogni regola su mittente e testo, fino a 8. | nessuno |
| `filter watch add <#name>` | Applica anche a questo canale le regole su mittente e testo, fino a 4. Il canale Public viene sempre controllato. `filter watch add <name> <key>` aggiunge un canale privato tramite la sua chiave, in hex. | Public |
| `filter malformed on` / `off` | Scarta i messaggi su Public che sono vuoti, danneggiati o con una data sfasata di oltre una settimana (il controllo della data attende che l'orologio sia impostato). | disattivato |
| `filter age <minutes>` / `off` | Scarta i messaggi di gruppo datati più indietro o più avanti di questo numero di minuti, sul canale Public e sui canali sorvegliati, da 1 a 10080. | disattivato |
| `filter hash <bytes>` | Scarta i pacchetti con un ID di percorso più corto di questo valore, da 1 a 3. | 1 |
| `filter reset` | Riporta ogni impostazione al valore predefinito. | |

Ogni `add` ha un `remove` e un `list`, come `filter channel remove #bot`.
Nelle regole sender e text, `secs` fa passare un messaggio ogni tanti secondi quanti ne indichi.
`prob` applica la regola solo a quella percentuale delle corrispondenze, da 1
a 100. Al massimo 8 regole sender e 8 regole text. Nomi e parole distinguono
maiuscole e minuscole. Un nome ha al massimo 15 caratteri, una parola 23.

Un nome o una parola può essere un pattern. `[0-9]` corrisponde a una cifra. `{2,4}` ripete da 2 a 4 volte ciò che lo precede, e `a|b` corrisponde all'uno o all'altro. `.{0,6}` corrisponde a un massimo di 6 caratteri qualsiasi. Quindi `Bot[0-9]{2,4}` intercetta Bot12, Bot123 e Bot1234.
Un pattern non può contenere spazi: il ripetitore divide un comando a ogni spazio.
Al posto di uno spazio usa `.{1}`, come in `buy.{1}now`.

Queste impostazioni scartano più di quanto ti aspetti:

- `filter hash 2` scarta quasi tutto il traffico. Di norma i nodi inviano ID di percorso da 1 byte.
- `filter age` si basa sull'orologio del tuo ripetitore. Impostalo con `clock sync` dall'app e controllalo con `clock`. All'inizio usa un valore ampio: `filter age 60`. Un ripetitore che non raggiungi può prendere l'ora dagli annunci che sente, con `clock mesh on`.

Ogni impostazione resta valida dopo un riavvio.

## Cosa ha scartato {#stats}

`filter` mostra i totali per motivo:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

`filter stats <topic>` mostra il dettaglio di una singola impostazione. Gli argomenti sono
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` e `age`. `filter stats top` mostra il primo byte degli ID dei nodi
che causano più scarti. Molti nodi hanno lo stesso byte.
`filter stats air` mostra il tempo di trasmissione che il tuo ripetitore ha risparmiato evitando di inoltrare questi
pacchetti.

I contatori ripartono da 0 dopo un riavvio e dopo `clear stats`.
