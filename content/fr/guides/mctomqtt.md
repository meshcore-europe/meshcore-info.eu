---
title: Configurer une passerelle
lead: 'Envoie ce que ton répéteur entend vers n’importe quel broker MQTT : le tien, ou celui de l’Analyzer. Un ordinateur posé à côté du répéteur se charge de l’envoi.'
description: Fais tourner meshcoretomqtt sur un Raspberry Pi ou un autre ordinateur pour envoyer ce qu’un répéteur MeshCore entend via USB vers ton propre broker MQTT, vers le MeshCore Analyzer, ou vers les deux.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a89b8e16'
  seeded: '2026-12-25'
  fields: {title: 'fd2dd667', lead: 'fa0c29ce', description: 'ed719ece'}
  sections: ['cb668439', 'dca6b13e', '24caa598', '61b943e5', '55d5754a']
  blocks: ['cb668439', '231a92ad', 'b80540ea', '46961e94', '51a4e1da', 'b066c819', '0e9623a2', 'fb38b5f9', '7c1f4a97', '789a975f', 'a303d7b9', '04e0dbe0', '04087e05', 'cdaee24b', '2eaf18e9', '726148ad']
---

Un répéteur est un nœud qui relaie les messages. Tu peux envoyer ce qu'il entend à un broker MQTT, le serveur qui le reçoit : le tien, pour un tableau de bord ou une base de données, ou celui du [MeshCore Analyzer](https://meshcore-analyzer.eu/). Cela marche aussi quand ton répéteur n'a pas de Wi-Fi à lui, mais qu'un Raspberry Pi ou un serveur se trouve à côté. [meshcoretomqtt](https://github.com/Cisien/meshcoretomqtt), un outil de la communauté, fait le pont : il envoie le trafic depuis cet ordinateur. Ton répéteur continue de relayer, car le pont ne fait que lire ce qu'il journalise par USB.

## Ce qu’il te faut {#need}

- Un répéteur compilé avec la journalisation des paquets (voir plus bas).
- Un Raspberry Pi Zero, 2, 3 ou 4, ou n’importe quel ordinateur sous Linux ou
  macOS, avec Python 3.11 ou plus récent.
- Un câble USB de données entre les deux.

Le micrologiciel de répéteur standard du flasher ne journalise pas les paquets.
Compile toi-même le micrologiciel de répéteur à partir du
[code source de MeshCore](https://github.com/meshcore-dev/MeshCore). Ajoute
cette option à la compilation de ta carte :

```text
-D MESH_PACKET_LOGGING=1
```

## Installation {#install}

Branche le répéteur sur l’ordinateur, puis lance le script d’installation de
meshcoretomqtt sur cet ordinateur :

```text
curl -fsSL https://raw.githubusercontent.com/Cisien/meshcoretomqtt/main/install.sh | sudo bash
```

Le script installe la passerelle comme un service qui démarre avec l’ordinateur.
Il te demande aussi vers quels brokers envoyer. L’Analyzer ne figure pas dans
cette liste : tu l’ajoutes dans le fichier de configuration ci-dessous. Tes
propres réglages se trouvent dans `/etc/mctomqtt/config.d/99-user.toml`. Une
mise à jour n’écrase jamais ce fichier.

## Brokers {#brokers}

Chaque broker a son propre bloc `[[broker]]`. Un seul répéteur peut donc en
alimenter plusieurs en même temps. Ton propre broker accepte un nom
d’utilisateur et un mot de passe, ou aucune authentification (`method = "none"`).
Le MeshCore Analyzer demande plutôt un jeton, que la clé de ton répéteur signe :

- adresse `mqtt.meshcore-analyzer.eu`, port `443`, via un websocket sécurisé ;
- l’audience du jeton est cette même adresse.

## Ton fichier de configuration {#config}

Remplace le contenu de `/etc/mctomqtt/config.d/99-user.toml` par ceci. Indique
le code de l’aéroport le plus proche de ton répéteur (`AMS`, par exemple) et le
port USB où ton répéteur est branché. Ajoute ensuite ton propre broker. Supprime
les blocs dont tu n’as pas besoin.

```toml
[general]
iata = "AMS"

[serial]
ports = ["/dev/ttyACM0"]

# Your own broker
[[broker]]
name = "my-broker"
enabled = true
server = "mqtt.example.org"
port = 1883

[broker.auth]
method = "password"
username = "my_username"
password = "my_password"

# The MeshCore Analyzer
[[broker]]
name = "meshcore-analyzer"
enabled = true
server = "mqtt.meshcore-analyzer.eu"
port = 443
transport = "websockets"

[broker.tls]
enabled = true
verify = true

[broker.auth]
method = "token"
audience = "mqtt.meshcore-analyzer.eu"
```

Redémarre le service après chaque modification (`sudo systemctl restart mctomqtt`
sous Linux). Ton répéteur apparaît alors sur l’Analyzer comme observer, c’est-à-dire
un nœud qui envoie en ligne ce qu’il entend, sous le nom de ton répéteur. Tu trouveras
tous les autres réglages dans le
[README de meshcoretomqtt](https://github.com/Cisien/meshcoretomqtt).
