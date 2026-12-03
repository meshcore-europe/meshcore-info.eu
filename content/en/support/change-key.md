---
title: "Change your key"
lead: "Your public key is your node's identity. Give a repeater a key with a free prefix, or move your companion's key to a new board."
description: "Change the public key of a MeshCore node: set a new key on a repeater over USB, or import a key into your companion from the app, and what changes for your contacts. Checked against firmware 1.19.0."
---

This page follows MeshCore firmware 1.19.0. Menu names can differ a little
between app versions.

Every node has a private key and a public key, made at random when you first
flash it. The public key is its identity: contacts know it by that key, and a
path names a repeater by its first bytes, the *prefix*.

**A new key is a new node to everyone else.** Contacts who knew the old key
no longer reach you. Send a flood advert afterwards, so they can add you
again.

## Make a key {#make}

[Generate a key](/guides/keygen/) makes a key in your browser, with a prefix
you choose. Pick one that no repeater near you uses.

## On a repeater or room server {#repeater}

Over USB, in the [serial console](/firmware/console/):

1. `get prv.key` shows the current private key. Store it somewhere safe.
2. `set prv.key <key>` sets the new one.
3. `reboot` makes it take effect.

## On your companion {#companion}

In the app, export your companion's private key before you change anything.
Then import the new key in the app's settings.

The same steps move your identity to a new board: export the key from the
old companion and import it on the new one. Your contacts then reach you as
before.

## Keep your key safe {#safe}

Anyone with your private key can send as you. Do not share it, and do not put
it in a screenshot.
