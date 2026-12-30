---
title: "Get started"
lead: "From a new radio to your first message on the mesh. You need a small LoRa radio, a computer to put MeshCore on it, and a phone or laptop for the app."
description: "Put MeshCore on your radio from your browser, pair the app, set the radio preset and region your area uses, and send your first message."
eyebrow: "6 steps · MeshCore 1.19.0"
---

These steps are written for MeshCore firmware 1.19.0. In your version of the
app, the menus may have slightly different names.

These words come back in every step:

- A **board** is the small LoRa device you buy. LoRa is a radio technique that
  sends short messages over a long distance and uses little power.
- **Firmware** is the software that runs on the board. Putting it there is
  called **flashing**.
- A **node** is a board with MeshCore on it. The node you send your own messages
  with is called a **companion**.
- A **repeater** is a node that passes on messages from others.

## 1. Choose a board {#device}

The [devices page](/devices/) says for each board what it is suited for. Pick
one that lists companion. You pair it with your phone or laptop over Bluetooth
or USB. There are also boards with their own screen and keyboard, and with those
you need no phone.

Get the version for 868 MHz. The antenna in the box is fine to start with.

Is Meshtastic on your board now? Then you replace it with MeshCore. After that
you can no longer talk to Meshtastic nodes.

{{< callout type="warning" >}}
Always attach the antenna first, and only then switch the board on. When a LoRa
radio transmits without an antenna, its chip can break.
{{< /callout >}}

## 2. Put MeshCore on it {#flash}

1. Connect the board to your computer with a USB cable. If your computer does
   not see the board, try another cable. Some cables can only charge.
2. Open the [flasher](/firmware/flasher/) in Chrome, Edge or Opera.
3. Pick your board and then the role **Companion, Bluetooth**. If you will only
   use it with a cable, pick **Companion, USB**.
4. For a new board, choose **Fresh install** and press **Connect and flash**.
   For some boards you copy a file onto the board yourself. The flasher then
   shows you how.

If you want a newer version later, choose **Update**. You then keep your
contacts, and also the key by which others recognise your node. With a fresh
install you lose both.

If it does not work, see
[the web flasher does not work](/support/flasher/).

## 3. Install the app {#app}

The official MeshCore app runs on Android, iOS, Windows, macOS and Linux.
[MeshCore apps](/apps/) lists every version and what it costs. On a computer you
do not have to install anything: open
[app.meshcore.nz](https://app.meshcore.nz) in Chrome or Edge and connect your
node with a USB cable.

We also like [KiekR](https://kiekr.app/). With that app you send messages and
see on a map where you have coverage. KiekR is still in beta and only for your
phone. The next steps are about the official app.

## 4. Pair your node {#pair}

Switch your node on, open the app and connect over Bluetooth. If the app asks
for a PIN, you find it on the screen of your node. If your node has no screen,
the PIN is `123456`.

Then give your node a name. Everyone on the mesh sees that name, so it is better
not to use your full name or your address.

## 5. Set your preset and region {#preset}

Your radio has to use the same values as the nodes around you, or you hear
nothing. That is what **presets** are for: 1 choice sets all the values right.
In the app's radio settings, pick the preset that people near you use.

{{< presets >}}

If your country is not listed, pick **EU/UK (Narrow)**. If your preset is
missing in the app, you can also type the values yourself.

In some areas you need a **region** too. That is a short code for the area your
message should go to, such as `nl` for the Netherlands. A new companion has
none yet. You can then read what others write, but repeaters that look at the
region do not pass your messages on.

1. Look up your area in the [recommended settings](/guides/settings/), or ask
   your [local group](/community/) which code you need.
2. Enter that code in the app as the default region. The field is in the
   experimental settings.

If people near you use no regions, leave the field empty.

## 6. Say hello {#hello}

1. **Let others know you are there.** Press the advert button in the app and
   choose *flood*. An *advert* is a short message with the name of your node.
   Repeaters pass it on, so people further away can add you too.
2. **Write something in Public.** That channel is already in your app. You need
   no contacts for it, and everyone who receives your message can read it.
3. **Give your contact list some time.** You only see someone once you have
   received an advert from their node. Repeaters send one every 47 hours by
   default, so your list can still be empty on the first day.
4. **Add someone yourself.** That works without an advert too: scan the QR code
   of their node with the app. On
   [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) you find it on
   the page of every node heard there.
5. **Send a private message.** Open a contact and type your message. You both
   need to have each other as a contact.
6. **Add a channel.** Tap the 3 dots at the top right, choose *Add Channel* and
   then *Join a Hashtag Channel*, and type the name. For a test, use `#test`.
   Your [local group](/community/) knows which channels there are near you, such
   as `#nl`.

Would you like to meet the others in person? See if there is a
[meeting](/meetings/) near you.

## When something does not work {#troubleshooting}

- **The app does not find your node, or pairing fails.** You may have put the
  USB version on your board. Read on at
  [Bluetooth and pairing](/support/bluetooth/).
- **Your contact list is still empty after 2 days.** Read on at
  [no nodes or contacts](/support/no-nodes/).
- **You read others, but nobody answers.** First check that your region is
  right. Read on at [messages do not arrive](/support/messages/#reach).
- **Something else.** [Help](/support/) has a page for each problem, and your
  [local group](/community/) knows the mesh around you.
