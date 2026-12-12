---
title: Messaggi di gruppo senza ripetitore
lead: Durante un'escursione, in barca o sul prato di un festival, magari nessun ripetitore ti raggiunge. I nodi del gruppo si sentono comunque a portata diretta, e un ripetitore portato da te ti fa arrivare più lontano.
description: 'Usa MeshCore in gruppo dove nessun ripetitore ti raggiunge: scrivi a portata diretta, porta un tuo ripetitore o usa Repeat Mode su 869.495 MHz. Verificato con il firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-12'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Questa pagina si basa sul firmware MeshCore 1.19.0.

## A portata diretta {#direct}

I companion sono i nodi da cui mandi i messaggi. Si sentono tra loro senza ripetitore
quando sono a portata diretta. Non ti serve nient'altro.

- Metti tutti sullo stesso preset.
- Per i messaggi diretti, ognuno deve avere l'altro tra i contatti. Invia un
  annuncio: a portata, basta un annuncio a zero hop.
- Per tutto il gruppo, usa un canale privato con una chiave condivisa, oppure un
  canale hashtag.

Muri, colline e corpi delle persone riducono la portata.

## Porta un ripetitore {#repeater}

Un ripetitore è un nodo che inoltra i messaggi. Portarne uno tuo è il modo
migliore per arrivare più lontano. Installa il firmware da ripetitore su una scheda con il
[flasher](/firmware/flasher/). Poi impostagli il tuo preset, un nome e una nuova
password di amministratore. Trovi i passaggi nella [guida al ripetitore](/repeater-guide/#config).

Mettilo il più in alto possibile: su un palo della tenda, un'asta o una collina. Lo
alimenti con un power bank o una batteria.

I tuoi nodi mantengono le impostazioni normali. Torni sulla mesh appena
uno dei suoi ripetitori è vicino.

- **Regione.** Un ripetitore nuovo inoltra i messaggi senza regione. L'app di
  qualcuno invia con una regione, come regione predefinita o sul canale? Aggiungi
  quella regione al ripetitore, oppure toglila nell'app.
- **Tempo di trasmissione.** Digita `set dutycycle 10`. Un ripetitore parte dal 50%, e
  in Europa il limite in questa banda è il 10%.

Se il ripetitore si sposta, i percorsi imparati dai tuoi nodi non valgono più. Nell'app azzera il percorso
verso un contatto, oppure usa un canale.

Un [room server](/guides/room-server/) conserva gli ultimi 32 post per chi
era fuori portata. Di default non ripete i messaggi.

## Repeat Mode {#repeat-mode}

Con Repeat Mode attivo, anche un companion inoltra i messaggi. Esiste dal
firmware 1.13 e funziona solo su 3 frequenze: 433.000, 869.495 e
918.000 MHz. In Europa va bene solo 869.495 MHz. 433.000 sta appena sotto la
banda libera da licenza, e a 918 vale un limite molto stretto in gran parte d'Europa.

Usalo come ultima risorsa, per via dei suoi limiti:

- **Esci dalla mesh.** Nessun preset europeo usa 869.495 MHz. Tutti nel
  gruppo passano agli stessi 4 valori radio, e dopo tornano indietro.
- **Usa una larghezza di banda di 62.5 o 125 kHz.** Con 250 kHz superi il bordo della banda,
  che va da 869.4 a 869.65 MHz.
- **Almeno un nodo ha Repeat Mode attivo.**
- **Tieni il gruppo piccolo.** Il firmware non limita fin dove un messaggio viene
  inoltrato.
- **Trasmetti poco.** Il limite di legge è il 10% del tempo, e un companion non
  ti ferma prima del 50%.

## Prova a casa {#test}

Prepara tutto prima di partire. Allontanati a piedi dagli altri e guarda dove i messaggi
non arrivano più. Carica ogni nodo e porta una batteria di scorta.

## Emergenze {#emergencies}

Non contare su MeshCore per chiedere aiuto: forse nessuno è a portata, e nessuno
è tenuto ad ascoltare. In montagna porta con te un localizzatore personale (PLB).
In mare porta un PLB e una radio VHF.
