---
title: Il tuo ripetitore non sente niente
lead: Il tuo ripetitore è acceso e funziona, ma nella sua lista non compare nessun nodo vicino. Controlla nell'ordine il preset, il guadagno in ricezione, l'antenna, il rumore di fondo e le interferenze.
description: Il ripetitore MeshCore non sente niente? Controlla il preset radio, il guadagno in ricezione potenziato, l'antenna, il rumore di fondo e le interferenze vicino alla sua frequenza, con i comandi per ciascun punto. Verificato con il firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-12'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

Questa pagina si basa sul firmware MeshCore 1.19.0. Scrivi i comandi nella
[console seriale](/firmware/console/) via USB, oppure con un login remoto dal tuo
companion. La pagina [Comandi CLI](/guides/cli/) spiega ciascun comando.

## 1. Controlla cosa sente {#check}

`neighbors` elenca i ripetitori che ha sentito direttamente, in base ai loro ultimi 8 annunci.
`stats-radio`, solo via USB, mostra il rumore di fondo, l'ultima potenza del segnale
e gli errori in ricezione.

## 2. Il preset corrisponde alla tua zona {#preset}

```
get radio
```

I 4 valori (frequenza, larghezza di banda, spreading factor e coding rate) devono
corrispondere al preset nelle [impostazioni per la tua zona](/guides/settings/).
Se uno è diverso, il ripetitore non sente niente.

## 3. Il guadagno in ricezione potenziato è attivo {#rxgain}

```
get radio.rxgain
```

Dovrebbe indicare `on`. Se hai aggiornato un ripetitore alla 1.14.1 o successiva senza
cancellare la flash, il valore può essere `off`. Attivalo con `set radio.rxgain on`.

## 4. L'antenna {#antenna}

Controlla che l'antenna sia avvitata bene e adatta agli 868 MHz. Verifica anche
che il cavo non sia schiacciato o bagnato. La [guida alle antenne](/guides/antenna/)
tratta connettori e perdite nei cavi.

## 5. Leggi il rumore di fondo {#noise}

`stats-radio` mostra il rumore di fondo in dBm: il rumore radio che il tuo
ripetitore sente quando nessuno trasmette. Più è basso, più il posto è silenzioso.
Il 2 dicembre 2026, metà dei 1.543 observer sul [MeshCore Analyzer](https://meshcore-analyzer.eu/#observers)
segnava -109 dBm o meno. Il quarto più silenzioso segnava -115 o meno, il decimo
più rumoroso -91 o più.

- **-110 o meno:** un sito silenzioso. Se il ripetitore continua a non sentire
  niente, la causa sta nei passi da 2 a 4.
- **Sopra -100:** il tuo ripetitore è mezzo sordo. Ogni dB sopra -110 significa
  che un nodo ha bisogno di un dB di segnale in più per raggiungerlo. Così gli
  sfuggono i nodi deboli che sente un ripetitore in un sito silenzioso. Cerca un
  trasmettitore forte vicino all'antenna, per esempio un'antenna di telefonia mobile
  sullo stesso tetto. Poi prova il passo 6, e un filtro se non basta.

**Scegli il filtro.** Un filtro tra la radio e l'antenna lascia passare la tua
banda e blocca il resto. Per un nodo a bassa potenza basta un piccolo filtro SAW.
Su un traliccio con antenne di telefonia mobile, o sopra la potenza nominale del
filtro SAW, usa un filtro a cavità: perde meno e regge diversi watt.
La [guida alle antenne](/guides/antenna/#filters) confronta i due tipi e spiega
cosa controllare nel datasheet.

Se il tuo ripetitore è anche un observer, la sua pagina sul MeshCore Analyzer
mostra il rumore di fondo ora per ora. Se il rumore sale sempre alle stesse ore,
indica un trasmettitore acceso in quelle ore.

## 6. Le interferenze assordano la radio {#agc}

Un trasmettitore forte vicino alla frequenza del tuo ripetitore può rendere la
radio sorda ai segnali deboli. Azzerare il controllo del guadagno della radio
ogni pochi secondi aiuta:

```
set agc.reset.interval 4
```

Il valore è in secondi, arrotondato per difetto a un multiplo di 4. `0` disattiva
la funzione, ed è il valore predefinito.

**Sei ancora bloccato?** Chiedi al tuo [gruppo locale](/community/), oppure guarda
gli altri [problemi](/support/).
