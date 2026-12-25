---
title: L'app non trova il tuo nodo o perde la connessione
lead: 'L''app MeshCore non vede il tuo nodo via Bluetooth, l''abbinamento non riesce o la connessione cade di continuo. Controlla prima il firmware: è la causa più frequente.'
description: L'app MeshCore non trova il tuo nodo via Bluetooth? Controlla il firmware che hai caricato, il codice di abbinamento, il vecchio abbinamento sul telefono e la modalità di ripristino. Verificato con il firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Questa pagina si basa sul firmware MeshCore 1.19.0.

## 1. Controlla di aver flashato il companion Bluetooth {#firmware}

Solo il firmware companion per Bluetooth comunica con l'app via Bluetooth.

- **Companion USB** funziona solo via cavo.
- **Ripetitore e room server** non hanno affatto il Bluetooth. Li raggiungi
  attraverso la mesh dal tuo companion, oppure via USB nella
  [console seriale](/firmware/console/).

Carica di nuovo il firmware con il [flasher](/firmware/flasher/) e scegli il
companion per Bluetooth.

## 2. Il codice di abbinamento {#pin}

L'app ti chiede un PIN. Se la scheda ha uno schermo, il PIN compare lì. Senza
schermo, il valore predefinito è `123456`.

## 3. L'abbinamento non riesce mai {#pairing}

Forse il telefono conserva ancora un vecchio abbinamento, per esempio dopo che
hai ricaricato il firmware sulla scheda. Rimuovi il nodo dalle impostazioni
Bluetooth del telefono, spegni e riaccendi il Bluetooth e ripeti l'abbinamento.

## 4. La connessione cade di continuo {#drops}

Tieni il telefono vicino al nodo. Sulla Heltec V3 l'antenna Bluetooth integrata
è piccola e arriva solo a pochi metri.

## 5. Non funziona niente {#rescue}

**Alcune schede hanno un pulsante utente**, come alcune schede RAK e la Heltec
T114. Tienilo premuto entro i primi 8 secondi dall'avvio della scheda: il
companion apre una console di ripristino via USB. Nella console su
[flasher.meshcore.io](https://flasher.meshcore.io), con `set pin <pin>` imposti
un nuovo PIN Bluetooth e con `erase` cancelli tutto il dispositivo.

**Riparti da zero.** Nel flasher cancella la memoria flash e carica di nuovo il
companion Bluetooth. Così cancelli anche la tua chiave e i tuoi contatti. Se
l'app si collega ancora, esporta prima le impostazioni e poi reimportale.

**Sei ancora bloccato?** Chiedi al tuo [gruppo locale](/community/), oppure
guarda gli altri [problemi](/support/).
