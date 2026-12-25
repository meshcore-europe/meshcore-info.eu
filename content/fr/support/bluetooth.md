---
title: L'appli ne trouve pas ton nœud ou ne le garde pas
lead: 'L''application MeshCore ne voit pas ton nœud en Bluetooth, l''appairage échoue ou la connexion coupe sans arrêt. Vérifie d''abord le micrologiciel : c''est la cause la plus fréquente.'
description: L'app MeshCore ne trouve pas ton nœud en Bluetooth ? Vérifie le micrologiciel que tu as flashé, le code d'appairage, l'ancien appairage sur ton téléphone et le mode de secours. Vérifié avec le micrologiciel 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Cette page correspond au micrologiciel MeshCore 1.19.0.

## 1. Vérifie que tu as flashé le companion Bluetooth {#firmware}

Seul le micrologiciel companion pour Bluetooth communique avec l'app par Bluetooth.

- **Companion USB** fonctionne uniquement par câble.
- **Répéteur et room server** n'ont pas de Bluetooth du tout. Tu y accèdes par
  le maillage depuis ton companion, ou par USB dans la
  [console série](/firmware/console/).

Flashe à nouveau avec le [flasheur](/firmware/flasher/) et choisis le companion
pour Bluetooth.

## 2. Le code d'appairage {#pin}

L'app te demande un code PIN. Une carte avec écran l'affiche ; sans écran, le
code par défaut est `123456`.

## 3. L'appairage échoue à chaque fois {#pairing}

Ton téléphone garde peut-être un ancien appairage, par exemple après un nouveau
flashage de la carte. Supprime le nœud des réglages Bluetooth de ton téléphone.
Coupe le Bluetooth puis rallume-le, et lance à nouveau l'appairage.

## 4. La connexion coupe sans arrêt {#drops}

Garde le téléphone près du nœud. Sur le Heltec V3, l'antenne Bluetooth intégrée
est petite et ne porte qu'à quelques mètres.

## 5. Rien n'y fait {#rescue}

**Certaines cartes ont un bouton utilisateur**, comme certaines cartes RAK et le
Heltec T114. Maintiens-le dans les 8 premières secondes après le démarrage de la
carte. Le companion ouvre alors une console de secours par USB. Dans la console
sur [flasher.meshcore.io](https://flasher.meshcore.io), `set pin <pin>` définit
un nouveau code PIN Bluetooth et `erase` efface l'appareil.

**Repars de zéro.** Sur le flasheur, efface la mémoire flash et flashe à nouveau
le companion pour Bluetooth. Cela efface aussi ta clé et tes contacts. Si l'app
se connecte encore, exporte d'abord tes réglages et réimporte-les ensuite.

**Toujours bloqué ?** Demande à ton [groupe local](/community/), ou consulte les
autres [problèmes](/support/).
