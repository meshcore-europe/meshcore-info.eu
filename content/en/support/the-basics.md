---
title: "The basics"
lead: "What MeshCore is and what its words mean: node, repeater, companion, observer, channel, preset and flood. Each question has its answer under it, and the page that explains more."
description: "The basics of MeshCore in short answers: what MeshCore is, what a repeater, a companion, an observer, a channel, a radio preset and a flood are. Checked against firmware 1.19.0."
---

This page follows MeshCore firmware 1.19.0.

## What is MeshCore? {#what-is-meshcore}

MeshCore sends text messages by radio, from node to node. It works without
the internet or a subscription. It is free software for small LoRa radios,
and a radio with MeshCore is called a node. LoRa is a radio technique that
sends small amounts of data over long distances, on very little power.

One radio reaches a few kilometres in a town, and much further from a hill or
a roof. To get further, radios pass messages on for each other: that is the
mesh. Nobody owns it. Every node belongs to someone in the community, and the
mesh reaches as far as their repeaters do.

Read more: [what is MeshCore?](/about/)

## What is a repeater? {#what-is-a-repeater}

A repeater is a radio placed high that passes on messages for everyone around
it. A repeater that hears a message sends it again, so the message can cross
a whole region. It has no app of its own: its owner sets it up over USB, or
logs in with a password and manages it over the radio.

You only need your own repeater where the mesh does not reach yet.

Read more: [the kinds of node](/about/#roles) and the
[repeater guide](/repeater-guide/).

## What is a companion? {#what-is-a-companion}

A companion is your own radio, the node you message from. It pairs with the
MeshCore app on your phone or laptop over Bluetooth or USB, and some have
their own screen and keyboard. The app is where you read and type.

The companion keeps your contacts and channels, and the messages that arrived
while the app was not connected. It does not pass on messages for others.
Your first node is a companion.

Read more: [the kinds of node](/about/#roles) and [get started](/get-started/).

## What is an observer? {#what-is-an-observer}

An observer is a node that also reports what it hears over MQTT, through Wi-Fi. The [coverage maps](/map/) and the MeshCore Analyzer are built from those reports. [Observers](https://meshcore-analyzer.eu/#observers) on meshcore-analyzer.eu lists them, and every observer shows a bit more of the mesh there.

Stock MeshCore has no MQTT: an observer runs firmware that adds it. A
repeater keeps passing messages on while it reports. The report goes one
way, and nothing comes back onto the mesh.

Read more: [MQTT on your observer](/guides/mqtt/).

## What is a channel? {#what-is-a-channel}

A channel is a group chat on the mesh. It is a name and a key. Public is
already in the app. For a hashtag channel such as `#nl` the key follows from
the name, so the same name gives the same channel for everyone.

A private channel gets a random key, and only the people you give it to can
read along. A channel message reaches the people in range at that moment:
nobody confirms it, and a node out of range misses it.

Read more: [find channels](/guides/channels/).

## What is a radio preset? {#what-is-a-preset}

A radio preset is 4 values together: the frequency, the bandwidth, the
spreading factor and the coding rate. Two nodes only hear each other on the
same frequency, bandwidth and spreading factor. If one of those differs, your
node hears nothing, however close the others are.

Each area picks its preset, so look up the one your area uses and set the
same in the app. The preset name alone is not enough: check the 4 values.

Read more: [recommended settings](/guides/settings/).

## What is a flood? {#what-is-a-flood}

A flood is a message that every repeater passes on once. Your first message
to a contact floods, and so does every channel message. Each repeater adds
its own short ID on the way, and the reply brings that list back. Your next
messages to that contact follow the recorded route, and only the repeaters on
it send.

Every flood costs airtime on each repeater that hears it. That is why a
message can carry a region, which keeps it in its area. It is also why
repeaters limit how far they pass a flood on.

Read more: [how a message finds its way](/about/#routing).

## I found a box with an antenna: what is it? {#found-a-box}

It is probably a MeshCore repeater: a radio that passes on short text
messages for people nearby, without the internet. A volunteer put it there.
Passing messages on is all the box does. It does not film or record, and it
works without Wi-Fi.

A box that does no harm can stay where it is. Tell someone when it is
damaged, has fallen down or is in the way, and do not open it or take it
away. The label on the box says who looks after it. Without a label, ask the
local group for your area.

Read more: [found a box with an antenna?](/found-a-repeater/)
