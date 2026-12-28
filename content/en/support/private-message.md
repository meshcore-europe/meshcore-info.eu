---
title: "Send a private message"
lead: "Open a contact and write. Only that person can read the message: it is encrypted end to end, and the app shows when it arrived."
description: "Send a private (direct) MeshCore message: open a contact and write, see when it arrived, and what to do when it does not. Checked against firmware 1.19.0."
---

This page follows MeshCore firmware 1.19.0. Menu names can differ a little
between app versions.

A private message, or direct message, goes to one contact. A channel message
goes to everyone who has the channel.

## Send it {#send}

1. Both of you need the other as a contact. See
   [add a contact](/support/add-contact/).
2. Open the contact in the app and type your message.
3. Send it. The app marks it when the other side confirms it arrived.

Only that contact can read it: it is encrypted end to end. The repeaters on
the way pass it on without reading it.

## How it finds the way {#route}

Your first message to a contact floods: every repeater that hears it passes it
on. The confirmation brings back the route it took. Your next messages follow
that route, and only the repeaters on it send. Your node stores the route with
the contact, 1 route per contact, and the app reads it from there.

When the route breaks, the app sends the message again, and by default floods
its last try. A new route then replaces the old one. You can also reset the
route to that contact yourself in the app.

A channel message has no stored route: it always floods. To see the path one
took, open it under Channels on the
[MeshCore Analyzer](https://meshcore-analyzer.eu/). It shows which repeaters
passed the message on and which observers heard it. An observer is a node
that forwards what it hears over MQTT.

## It does not arrive {#fails}

The app marks a private message when the receiver confirms that it arrived.
A message without that mark did not reach the other side, or the
confirmation got lost on the way back. See
[messages do not arrive](/support/messages/#direct) for the causes, the most
likely first.

Next: [reach a repeater](/support/reach-repeater/).
