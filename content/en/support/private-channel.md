---
title: "Make a private channel"
lead: "A private channel is a group chat for the people you choose. Make it in the app, share its key with them, and only they can read it."
description: "Make a private MeshCore channel: create it in the app, share the key as a QR code, add one someone shared with you, and what others still see of it. Checked against firmware 1.19.0."
---

This page follows MeshCore firmware 1.19.0. Menu names can differ a little
between app versions.

A channel is a name and a key. Public and the hashtag channels, such as
`#utrecht`, have a key that anyone can know. A private channel gets a random
key, and only the people you give it to can read along.

## Make the channel {#make}

1. Open the channels in the app and tap the button to add one.
2. Choose to create a private channel, and give it a name.
3. The app makes a random key for it. You can send in it right away.

The name is only a label on your own node. The key decides who reads the
channel, so two private channels with the same name are still two channels.

## Share the key {#share}

Open the channel and share it. The app shows a QR code with the name and the
key.

- **Show the QR code** to the people you want in, for example at a
  [meeting](/meetings/).
- **Send the key** only through a chat you trust, or as a private message
  over the mesh. Never post it in a channel, a group chat or a forum.

Everyone who has the key can read the channel and write in it, and can pass
the key on. You cannot take it back. To shut someone out, make a new channel
and share its key with the others only.

## Add a channel someone shared {#add}

1. Open the channels in the app and tap the button to add one.
2. Scan the QR code, or choose to join a private channel and type the name and
   the key.
3. Messages in the channel show up from now on. You do not get the ones sent
   before.

A node has a fixed number of channel slots, from 8 to 40 on most boards. When
they are full, remove a channel you no longer use.

## Who can read it {#who}

Only nodes with the key can read a message. The repeaters pass it on without
reading it, like a [private message](/support/private-message/).

What others still see, and what [observers](/network/) report to the maps:

- that a channel message went out, when, and through which repeaters;
- a 1-byte hint of the key, far too short to work out the key.

They do not see the channel's name, the text or who wrote it.

Inside the channel, a name is not proof. Anyone with the key can write under
any name, so for something only one person may say, use a
[private message](/support/private-message/).

A channel message always floods, so it takes airtime across the whole area.
Keep messages short.

Next: [reach a repeater](/support/reach-repeater/).
