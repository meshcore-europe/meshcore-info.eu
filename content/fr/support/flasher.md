---
title: Le flasheur web ne fonctionne pas
lead: Ton navigateur ne voit pas ta carte, ou le flashage s'arrête en cours de route. Vérifie le navigateur, le câble et le mode de la carte.
description: Le flasheur web MeshCore ne fonctionne pas ? Utilise Chrome, Edge ou Opera, un câble de données et le bon port. Mets une carte nRF52 en mode DFU et, sous Linux, donne-toi l'accès au port série. Vérifié avec le micrologiciel 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '18c721ad'
  seeded: '2026-12-18'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

Cette page correspond au micrologiciel MeshCore 1.19.0 et au flasheur de ce site.

## 1. Utilise Chrome, Edge ou Opera {#browser}

Le [flasheur](/firmware/flasher/) communique avec la carte via la prise en
charge du port série de ton navigateur. Ouvre-le dans Chrome, Edge ou Opera,
sur un ordinateur.

## 2. Utilise un câble de données {#cable}

Certains câbles USB servent seulement à la charge. Avec l'un d'eux, la carte
reçoit du courant, mais le navigateur ne la voit jamais. Essaie un autre câble
et branche la carte directement sur l'ordinateur, sans hub.

## 3. Choisis le bon port {#port}

Quand le navigateur te demande un port, débranche la carte et regarde quelle
entrée disparaît. C'est celle de ta carte.

## 4. Mets une carte nRF52 en mode DFU {#dfu}

Les cartes avec une puce nRF52, comme les RAK et la Seeed T1000-E, reçoivent un
nouveau micrologiciel en mode DFU. Sur
[flasher.meshcore.io](https://flasher.meshcore.io), appuie d'abord sur
`Enter DFU mode`, puis lance le flashage. Tu peux aussi copier le fichier UF2
du [flasheur](/firmware/flasher/) sur le lecteur qui apparaît quand la carte est
en mode DFU.

## 5. Sous Linux, donne-toi accès au port {#linux}

Sous Linux, le flasheur peut échouer avec `Failed to open serial port`. Ton
utilisateur doit avoir accès au port :

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Les cartes qui se connectent par l'USB intégré à leur puce, comme la Heltec V4,
apparaissent plutôt sous le nom `/dev/ttyACM0`. Utilise ce nom dans la commande. Pour
trouver le tien, lance `ls /dev/ttyACM* /dev/ttyUSB*` avec la carte branchée,
puis une seconde fois sans elle. Le nom qui disparaît est celui de ta carte.

Tu peux aussi t'ajouter au groupe `dialout`, puis te reconnecter.

## 6. Le flashage a réussi, mais la carte ne démarre pas {#erase}

Sur [flasher.meshcore.io](https://flasher.meshcore.io), appuie sur
`Erase Flash`, puis flashe de nouveau. Cette opération efface aussi la clé et
les contacts du nœud.

**Toujours bloqué ?** Demande à ton [groupe local](/community/), ou consulte
les autres [problèmes](/support/).
