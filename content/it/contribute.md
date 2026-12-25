---
title: Contribuisci
lead: Volontari scrivono, controllano e traducono questo sito. Ecco come puoi aiutare, con o senza un account GitHub.
description: Aggiungi la tua comunità, un dispositivo o un progetto, rivedi una traduzione o migliora una guida su meshcore-info.eu.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '112aae38'
  seeded: '2026-12-25'
  fields: {title: '97b0c61b', lead: '676d9d91', description: '3bd97cd2'}
  sections: ['6e9d4b61', '8f48f564', '7b37f7d6', 'd4848d5b', 'a0dc19b2', '4b12bb2c', '645c82d3', 'c755b654']
  blocks: ['2f9dd6e8', '44167907', '2c974708', '889ecdf5', 'b020e1a4', 'f54feb97', '2e9d1fdd', 'b2a902ba', 'b15ce10b', 'f2d98f41', '3db6cb63', '27956f26', 'ee2d6e5e', '2e3c2fc0', '693a5d9d', '8aa01985', '96d8689d', 'c67fd14a', 'f92f7e49', '12ddca6c', 'e947e2a9', '526df4bb', 'e0d3559e']
---

Tutto il contenuto di questo sito si trova in un
[repository GitHub](https://github.com/meshcore-europe/meshcore-info.eu) pubblico. Per le piccole modifiche
compili un modulo su GitHub (una issue). Le modifiche più grandi le invii come pull
request: una proposta di modifica ai file che un maintainer esamina. Un
maintainer controlla ogni modifica prima che vada online.

Non hai un account GitHub? Scrivici su [Discord](https://discord.meshcore-info.eu/): un
gruppo che manca, un dato sbagliato o una traduzione che suona strana. Poi se ne
occupa un volontario.

## Perché lo facciamo {#why}

Facciamo meshcore-info.eu e [meshcore-analyzer.eu](https://meshcore-analyzer.eu/) perché la tecnica ci piace: la radio, le antenne e una rete che costruisci da te. E perché una mesh che funziona bene aiuta tutti quelli che la usano. Dove molti ripetitori sono vicini tra loro, la mesh continua a funzionare quando uno si spegne. Per questo servono persone che sanno quali impostazioni usano i loro vicini, e che possono vedere cosa fa il loro nodo. Questo sito lo spiega, e l'analizzatore lo mostra. Entrambi sono gratuiti, senza pubblicità, link a negozi o tracciamento.

## Aggiungi la tua comunità {#community}

Gestisci un gruppo MeshCore locale aperto a tutti? Compila il
[modulo per le comunità](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-community.yml)
con il nome, la zona e i link pubblici. Una volta aggiunto, il tuo gruppo compare
nella pagina [Gruppi locali](/community/) in ogni lingua.

## Proponi un dispositivo o un progetto {#device-project}

La [pagina dei dispositivi](/devices/) riporta le specifiche tratte dalla documentazione dei produttori
e non rimanda mai a negozi. Puoi proporre un hardware con il
[modulo per i dispositivi](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-device.yml).
Hai creato un'app, uno strumento, un bridge o un progetto hardware per MeshCore con codice sorgente
pubblico? Aggiungilo con il
[modulo per i progetti](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-project.yml).

## Rivedi una traduzione {#translate}

Le pagine nelle altre lingue nascono come traduzioni automatiche e lo indicano in
alto. Le traduzioni si trovano in un repository a parte,
[meshcore-i18n](https://github.com/meshcore-europe/meshcore-i18n), quindi
non devi mai toccare il codice del sito. Se conosci bene una delle lingue,
puoi migliorarla:

1. Apri la pagina e clicca su "Help improve this translation". Il link apre il
   file su GitHub, dove puoi modificarlo nel browser.
2. Correggi il testo. Lascia link, codice, numeri e nomi come MeshCore
   esattamente come sono.
3. Nel blocco `translation` in alto, cambia `status: ai` in
   `status: human` e proponi la modifica.

I testi brevi, come la descrizione di una comunità o di un progetto, sono in
`data/i18n/<language>.json`. Sostituisci una voce tradotta automaticamente con parole tue,
in testo semplice tra virgolette.

Lavori con un agente AI? Fallo lavorare nel
[repository delle traduzioni](https://github.com/meshcore-europe/meshcore-i18n),
che contiene le istruzioni per gli agenti. L'agente traduce ciò che manca e ti
mostra il resto da controllare. Conta come rivisto solo ciò che hai letto.

Hai trovato una parola sbagliata ma non hai tempo di correggerla? Segnalala con il
[modulo per le traduzioni](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=translation-bug.yml).

## Migliora una guida {#guides}

Le guide nascono in inglese e da lì vengono tradotte. Correzioni
e nuovi argomenti sono benvenuti: puoi inviarli con il
[modulo per i contenuti](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=new-content.yml)
o con una pull request. Per i fatti serve una fonte: il firmware o la documentazione di MeshCore,
un'autorità di regolamentazione, un produttore o un maintainer. Scrivi con parole tue. Una
breve citazione con la fonte va bene.

La [guida per chi contribuisce](https://github.com/meshcore-europe/meshcore-info.eu/blob/main/CONTRIBUTING.md)
spiega come lavorare al sito sul tuo computer.

## Stato delle traduzioni {#coverage}

"Reviewed" significa controllata
da una persona; "Machine" significa tradotta automaticamente e non ancora rivista;
"Outdated" significa che il testo inglese è cambiato dopo la traduzione;
"Missing" significa che la pagina non ha ancora una traduzione.

{{< coverage >}}

## Riconoscimenti {#credits}

Il sito è realizzato con [Astro](https://astro.build/). Usa i caratteri
IBM Plex Sans e IBM Plex Mono, con licenza SIL Open Font License. Le traduzioni
seguono le
convenzioni di [kiekr-i18n](https://github.com/marcelverdult/kiekr-i18n) e
ne condividono i glossari MeshCore. MeshCore stesso viene sviluppato su
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore).

Testi e traduzioni sono rilasciati con licenza CC BY 4.0, il codice con licenza
MIT.
