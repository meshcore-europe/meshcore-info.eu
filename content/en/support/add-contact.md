---
title: "Add a contact"
lead: "Someone shows up in your contacts after their advert reaches you, or when you scan their QR code. Send your own advert so they can add you too."
description: "Add a MeshCore contact: from an advert, with a QR code, or by sharing your own. Why a contact does not show up, and what to check. Checked against firmware 1.19.0."
---

This page follows MeshCore firmware 1.19.0. Menu names can differ a little
between app versions.

A contact is a node your companion knows: a person, a repeater or a room
server. You need each other as contacts to send direct messages.

## From an advert {#advert}

An *advert* is the short packet in which a node announces its name and key.

1. Ask the other person to send a flood advert from their app.
2. Their name appears in your contacts once the advert reaches you.
3. Send a flood advert yourself, so they get you too.

A flood advert travels through the repeaters. A zero-hop advert reaches only
the radios that hear you directly.

**Your companion adds new nodes automatically**, unless you switched that off.
The app's settings say which kinds it adds: people, repeaters, room servers,
sensors. With it off, you add a node yourself from the list of adverts heard.

## With a QR code {#qr}

Open your own contact in the app and show its QR code. The other person scans
it, and you are in their contacts. This works without the radio, for example
at a [meeting](/meetings/).

## It does not show up {#missing}

- **Their advert did not reach you.** Without a repeater in range, you only
  hear radios close by. See [no nodes or contacts](/support/no-nodes/).
- **Your contact list is full.** A board holds 350 contacts, some boards 100
  to 300. The app can replace the oldest contact that is not a favourite.
  Remove contacts you no longer use, and mark the people you want to keep as
  favourites.
- **Your list fills up with repeaters.** In the app's settings, switch off
  automatic adding for the kinds you do not want. You then add those by hand
  from the list of adverts heard.

Next: [send a private message](/support/private-message/).
