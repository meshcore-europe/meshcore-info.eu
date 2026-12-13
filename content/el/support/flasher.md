---
title: Ο web flasher δεν λειτουργεί
lead: Ο browser δεν βλέπει την πλακέτα σου ή το φλασάρισμα σταματά στη μέση. Έλεγξε τον browser, το καλώδιο και τη λειτουργία της πλακέτας.
description: Δεν λειτουργεί ο web flasher του MeshCore; Χρησιμοποίησε Chrome, Edge ή Opera, καλώδιο δεδομένων και τη σωστή θύρα. Σε πλακέτα nRF52 χρειάζεσαι λειτουργία DFU και σε Linux πρόσβαση στη σειριακή θύρα. Ελέγχθηκε με το υλικολογισμικό 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19031f8f'
  seeded: '2026-12-13'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '77cc5f93', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

Αυτή η σελίδα αφορά το υλικολογισμικό MeshCore 1.19.0 και τον flasher αυτού του site.

## 1. Χρησιμοποίησε Chrome, Edge ή Opera {#browser}

Ο [flasher](/firmware/flasher/) επικοινωνεί με την πλακέτα μέσω της υποστήριξης
σειριακής θύρας του browser σου. Άνοιξέ τον σε Chrome, Edge ή Opera, σε υπολογιστή.

## 2. Χρησιμοποίησε καλώδιο δεδομένων {#cable}

Μερικά καλώδια USB φορτίζουν μόνο. Με ένα τέτοιο καλώδιο η πλακέτα παίρνει
ρεύμα, αλλά ο browser δεν τη βλέπει ποτέ. Δοκίμασε άλλο καλώδιο και σύνδεσε την πλακέτα
απευθείας στον υπολογιστή, χωρίς hub.

## 3. Διάλεξε τη σωστή θύρα {#port}

Όταν ο browser σού ζητήσει θύρα, αποσύνδεσε την πλακέτα και δες ποια επιλογή
εξαφανίζεται. Αυτή είναι η πλακέτα σου.

## 4. Βάλε την πλακέτα nRF52 σε λειτουργία DFU {#dfu}

Οι πλακέτες με τσιπ nRF52, όπως οι RAK και το Seeed T1000-E, δέχονται νέο
υλικολογισμικό σε λειτουργία DFU. Στο [flasher.meshcore.io](https://flasher.meshcore.io)
πάτησε πρώτα `Enter DFU mode` και μετά φλάσαρε. Μπορείς επίσης να αντιγράψεις
το αρχείο UF2 από τον [flasher](/firmware/flasher/) στον δίσκο που εμφανίζει
η πλακέτα σε λειτουργία DFU.

## 5. Σε Linux, δώσε στον εαυτό σου πρόσβαση στη θύρα {#linux}

Σε Linux ο flasher μπορεί να αποτύχει με το μήνυμα `Failed to open serial port`.
Ο χρήστης σου χρειάζεται πρόσβαση στη θύρα:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Εναλλακτικά, πρόσθεσε τον εαυτό σου στην ομάδα `dialout` και συνδέσου ξανά.

## 6. Το φλασάρισμα έγινε, αλλά η πλακέτα δεν ξεκινά {#erase}

Στο [flasher.meshcore.io](https://flasher.meshcore.io) πάτησε `Erase Flash`
και φλάσαρε ξανά. Έτσι σβήνεις επίσης το κλειδί του κόμβου και τις επαφές του.

**Ακόμα δεν βγάζεις άκρη;** Ρώτα την [τοπική σου ομάδα](/community/) ή δες τα άλλα
[προβλήματα](/support/).
