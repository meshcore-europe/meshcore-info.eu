---
title: Configurare un room server
lead: Un room server è una bacheca di messaggi per la tua zona. Chi era fuori portata si collega più tardi e riceve i post che ha perso.
description: 'Configura un room server MeshCore: installa il firmware, imposta preset, nome e password, mettilo dove la mesh lo raggiunge e accedi dall''app. Verificato con il firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '1a336daa'
  seeded: '2026-12-25'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', '7d2b6306', 'a2cac539', '78f9240f', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '1a58570e', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'e8cd46fa', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Questa pagina si basa sul firmware MeshCore 1.19.0.

Un messaggio su un canale arriva solo a chi è in portata in quel momento. Un
room server invece conserva i post. Quando accedi, ti manda quelli che hai
perso, fino agli ultimi 32. Un gruppo locale lo usa per avvisi e verbali delle
riunioni.

## Cosa sapere prima {#limits}

- **Tiene i post solo in memoria.** Un riavvio o un'interruzione di corrente li cancella. Dagli un'alimentazione stabile.
- **Non ripete per impostazione predefinita.** Per questo, metti un [ripetitore](/repeater-guide/) su una scheda separata.
- **Un post contiene fino a 151 byte**, un po' meno di un messaggio di testo.

## 1. Installa il firmware {#flash}

Va bene qualsiasi scheda della [pagina dei dispositivi](/devices/) che indica il
room server. Apri il [flasher](/firmware/flasher/), seleziona la tua scheda e
scegli **Room server**.

Il firmware MeshCore gira su schede LoRa, non su un computer Raspberry Pi. Il
suo codice sorgente prevede una build room server per il Raspberry Pi Pico W,
una piccola scheda a microcontrollore.

## 2. Configuralo via USB {#setup}

Tieni la scheda sul cavo USB. Apri la [console seriale](/firmware/console/) in Chrome, Edge o Opera, e digita questi comandi:

| Cosa | Comando |
| --- | --- |
| Il preset della tua zona | `set radio <freq>,<bw>,<sf>,<cr>` |
| Il suo nome | `set name <name>` |
| Password di amministratore | `password <new password>` |
| Password per entrare | `set guest.password <password>` |
| La sua posizione, facoltativa | `set lat <lat>` e `set lon <lon>` |
| Riavvia | `reboot` |

In [Impostazioni consigliate](/guides/settings/) trovi i valori del preset per ogni zona.
Senza il preset giusto, il room server non sente la mesh.

**Cambia la password di amministratore.** All'inizio è `password`, e chiunque accede
con quella diventa amministratore. Dalla 1.19 deve essere diversa dalla password per
entrare.

**Scegli la password per entrare.** La maggior parte delle build parte con `hello`; `get
guest.password` mostra la tua. Chi la conosce può leggere e scrivere post. Dalla
alle persone che vuoi nella stanza.

**Lascia leggere gli altri senza password**, se vuoi: con `set allow.read.only on`
chiunque può entrare per leggere, ma non per scrivere. È disattivato per impostazione predefinita, e allora una password sbagliata
non riceve risposta.

## 3. Posizionalo {#place}

Mettilo dove un ripetitore della mesh lo sente. Invia un annuncio flood ogni 47
ore, così gli altri possono aggiungerlo. Digita `advert` una volta dopo averlo
posizionato, così nessuno deve aspettare tanto.

## 4. Accedi dall'app {#login}

1. Cerca il room server tra i tuoi contatti. Compare quando ti è arrivato il
   suo annuncio.
2. Aprilo e accedi con la password per entrare.
3. I post che hai perso arrivano uno alla volta. Scrivi un post come un
   messaggio in una chat.

Con la password di amministratore accedi anche alle sue impostazioni. Allora
lo gestisci via radio, con gli stessi comandi che usi via USB. Alcuni comandi
funzionano solo via USB, come `set freq` e `erase`.

Con `room.post <text>` pubblichi un messaggio a nome del room server stesso,
per esempio un avviso.

Trovi tutti i comandi, con la loro funzione e il valore iniziale, in
[Comandi CLI](/guides/cli/).
