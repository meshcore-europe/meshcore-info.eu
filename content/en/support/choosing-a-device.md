---
title: "Choosing a device"
lead: "Common questions about the board you buy: which one, what it needs, how far it reaches and what it can run. Each question has its answer under it, and the page that explains more."
description: "Answers to common MeshCore questions about devices: which board for a companion or a repeater, enclosures, range, supported boards, the T-Deck, 433 MHz and Meshtastic. Checked against firmware 1.19.0."
---

This page follows MeshCore firmware 1.19.0.

## Which device do I buy as a companion or a repeater? {#which-device}

For your first node, pick a companion with a built-in battery, in the 868 MHz
version. A companion is the node you carry and message from, with the app on
your phone or laptop. The antenna in the box does the job.

For a repeater, a node that passes messages on, pick a low-power board with
the nRF52840 processor. A repeater runs day and night, mostly on solar power.
ESP32 boards draw more power, which makes running on solar hard.

The devices page lists the boards with an official MeshCore build, by role.

Read more: [devices](/devices/).

## Where do I buy it? {#where-to-buy}

meshcore-info.eu links to no shop. It is a non-commercial guide by volunteers,
without ads or affiliate links, so no shop pays to be named on it.

Every card on the devices page links to the maker's own specifications.
Search for the exact name on that card, and check that you get the 868 MHz
version. Your local group knows which shops its members ordered from.

Read more: [devices](/devices/).

## Which enclosure do I use, and how do I keep it dry? {#enclosure}

A repeater outdoors needs a weatherproof box, rated IP65 or better, with a cable gland
for the antenna cable. Give it a vent or a drain hole against condensation,
and a light colour or a sun shade: batteries suffer in heat.

For a printed case, ask your local group for a print file that fits your
board. The Czech community lists complete repeater builds with their parts,
and the repeater guide links to them.

Read more: [repeater hardware](/repeater-guide/#hardware).

## How far does it reach? {#how-far}

One LoRa radio reaches a few kilometres in a town, and much further from a
hill or a roof. Height, buildings and your antenna decide it. A small radio
indoors can reach nobody, while a repeater on a roof reaches kilometres.

The observers of the MeshCore Analyzer show what happens in practice, and [Nodes and links](https://meshcore-analyzer.eu/#links) on meshcore-analyzer.eu draws it on a map. On 25 December 2026 more than half of the links between 2 nodes were shorter than 20 km, and 9 in 10 were shorter than 100 km. Through repeaters you reach your town and your region, and sometimes the next country.

Read more: [how far a message gets](/about/#reach).

## Is my board supported, also old Helium or Meshtastic hardware? {#board-supported}

The flasher lists every board in the latest MeshCore release, and the
devices page shows the ones we checked. MeshCore runs on small LoRa boards
with a microcontroller, such as the ones from Heltec, LILYGO, RAK, Seeed and
Elecrow.

Meshtastic runs on much the same boards, so look the name of yours up in the
flasher. Flashing MeshCore replaces Meshtastic.

A Helium hotspot is a different kind of device: a small computer with a
receiver for many channels at once. The MeshCore release has no build for
it. A Helium tracker or sensor built on a board from the flasher's list is
flashed like that board.

Read more: [which boards the firmware runs on](/firmware/#boards).

## Which firmware goes on a T-Deck or a device without a phone? {#device-without-phone}

The MeshCore release has 3 builds for the T-Deck: a companion over
Bluetooth, a companion over USB, and a repeater. A companion build pairs
with the app, and the app is where you read and type.

Firmware that lets a T-Deck work on its own, with its keyboard and screen,
comes from other projects. meshcore-info.eu follows the firmware from
meshcore-dev/MeshCore, so its flasher, commands and release notes are for
those 3 builds. Some boards ship with firmware of their own that works
without a phone; the notes on the devices page say so.

Read more: [which boards the firmware runs on](/firmware/#boards).

## What do I need to begin, and do I need my own repeater? {#what-do-i-need}

You need 1 board, a USB data cable, a computer with Chrome, Edge or Opera to put MeshCore on the board, and the app on your phone or laptop. [Get started](/get-started/) takes you from the box to your first message in 6 steps.

You do not need your own repeater. Where the mesh already reaches you, one
more repeater adds traffic and no coverage. Put one up only where coverage
is missing: the coverage maps show no repeater near you, or your local group
says the area needs one.

Read more: [get started](/get-started/).

## Does MeshCore work on 433 MHz? {#frequency-band}

Yes, on a board with a 433 MHz radio. A board is built for one band, so an
868 MHz board cannot switch to 433 MHz. The app has presets for both bands.

Every area on meshcore-info.eu has a preset in the 868 MHz band. Portugal has one
on 433.375 MHz next to it. Before you buy
a 433 MHz board, ask your local group whether anyone near you uses that
band: without a repeater on it you only reach radios in direct range.

Read more: [recommended settings](/guides/settings/).

## How does it differ from Meshtastic, and can I switch or run both? {#meshtastic}

Meshtastic is a different system that runs on much the same boards. The 2
cannot talk to each other. In MeshCore only repeaters pass messages on; a
companion does not.

You switch by flashing: MeshCore replaces Meshtastic on the board, and
flashing Meshtastic again brings it back. Your settings and messages of the
one do not move to the other.

One board runs one of the 2 at a time. To use both, you need 2 boards. Where
both use the same frequency, they share its airtime.

Read more: [what MeshCore is not](/about/#not).
