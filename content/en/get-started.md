---
title: "Get started"
lead: "From a new radio to your first message on the mesh. You need a small LoRa radio, a computer to put MeshCore on it, and a phone or laptop for the app."
description: "Put MeshCore on your radio from your browser, pair the app, set the radio preset and region your area uses, and send your first message."
eyebrow: "6 steps · MeshCore 1.19.0"
---

These steps follow MeshCore firmware 1.19.0. Menu names in the app can differ a
little between versions.

These words come back in every step:

- A **board** is the small LoRa radio you buy. LoRa carries short messages over
  a long distance with little power.
- **Firmware** is the software on the board. **Flashing** is putting it there.
- A **node** is a board that runs MeshCore. Yours becomes a **companion**: the
  node you message from.
- A **repeater** is a node that passes on messages from others.

## 1. Choose a board {#device}

Pick a board on the [devices page](/devices/) that lists companion. You pair it
with your phone or laptop over Bluetooth or USB. Some boards have their own
screen and keyboard, and work without a phone.

Get the 868 MHz version. The antenna in the box does the job.

Does your board run Meshtastic now? MeshCore replaces it, and the 2 cannot talk
to each other.

{{< callout type="warning" >}}
Attach the antenna before you switch the radio on. A LoRa radio that
transmits without an antenna can damage its own chip.
{{< /callout >}}

## 2. Put MeshCore on it {#flash}

1. Connect the board to your computer with a USB data cable. Some cables only
   charge, and then the computer does not see the board.
2. Open the [flasher](/firmware/flasher/) in Chrome, Edge or Opera.
3. Pick your board, and **Companion, Bluetooth** as its role. Pick
   **Companion, USB** if you will only use it with a cable.
4. Choose **Fresh install** for a new board and press **Connect and flash**.
   For some boards you copy a file onto the board instead; the flasher shows how.

Choose **Update** when you install a newer version later. It keeps your
contacts and your key, which is how others recognise your node. A fresh install
wipes both.

Does it stop halfway? See
[the web flasher does not work](/support/flasher/).

## 3. Install the app {#app}

The official MeshCore app runs on Android, iOS, Windows, macOS and Linux.
[MeshCore apps](/apps/) links to every version and says what it costs. On a
computer you can also use [app.meshcore.nz](https://app.meshcore.nz) in Chrome
or Edge, over a USB cable.

We also like [KiekR](https://kiekr.app/), a phone app for messaging that maps
coverage too. It is in beta. The next steps follow the official app.

## 4. Pair your node {#pair}

Switch your node on, open the app and connect to it over Bluetooth. When
asked for a PIN:

- a node **with** a screen shows a PIN; type that one;
- a node **without** a screen uses `123456`.

Then give your node a name. Everyone on the mesh can see it, so leave out your
full name and address unless you want to share them.

## 5. Set your area's preset and region {#preset}

**The preset is a must.** It sets the frequency and 3 other radio values. With
other values than the nodes around you, you hear nothing. In the app's radio
settings, pick the preset your area uses:

{{< presets >}}

Is your country not listed? Then use **EU/UK (Narrow)**. Is your preset not in
the app? Type its values by hand.

**Set the region if your area uses one.** A region is a short code for the area
a message is meant for, such as `nl` for the Netherlands. A new companion has
none, and in some areas repeaters drop a message without one. You then read
the others, while your own messages do not get through.

1. Look up your area in the [recommended settings](/guides/settings/), or ask
   your [local group](/community/) which code to use.
2. Enter it as the default region, in the app's experimental settings.

Does your area use no regions? Leave it empty.

## 6. Say hello {#hello}

1. **Announce yourself.** Press the advert button in the app and choose
   *flood*. An *advert* is a short message with the name of your node.
   Repeaters pass a flood advert on, so people further away can add you.
2. **Write in Public.** This channel is already in the app, and you need no
   contacts for it. Everyone who receives your message can read it.
3. **Give your contact list time.** Someone appears there once their advert
   reaches you. Repeaters send a flood advert every 47 hours by default, so an
   empty list on the first day is normal.
4. **Add someone by hand.** You do not have to wait for an advert: scan the
   QR code of their node with the app.
   [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) shows one on the
   page of every node it has heard.
5. **Send a private message.** Open a contact and write. You both need the
   other as a contact.
6. **Add a channel.** Tap the 3 dots at the top right of the app, choose *Add
   Channel* and then *Join a Hashtag Channel*, and type the name. Use `#test`
   to try things out. Your [local group](/community/) knows which channels are
   active near you, such as `#nl`.

Want to meet the others in person? See the [meetings](/meetings/) near you.

## When something does not work {#troubleshooting}

- **The app does not find your node, or pairing fails.** The board may run the
  USB version. Check [Bluetooth and pairing](/support/bluetooth/).
- **Your contact list stays empty after 2 days.** Check
  [no nodes or contacts](/support/no-nodes/).
- **You read others, and nobody answers.** Your region is the first thing to
  check. See [messages do not arrive](/support/messages/#reach).
- **Something else.** [Help](/support/) has a page per problem, and your
  [local group](/community/) knows the mesh around you.
