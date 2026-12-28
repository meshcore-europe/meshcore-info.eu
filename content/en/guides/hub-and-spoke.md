---
title: "Hub and spoke: a backbone for the mesh?"
lead: "A few high repeaters as a backbone, with small cells of companions around them. Here is what that would solve, why MeshCore cannot do it today, and what gets you most of the way now."
description: "Hub and spoke for MeshCore: a backbone on its own frequency or on 2.4 GHz, with local cells. What it would solve, what stops it in firmware 1.19.0, and what works today."
---

The idea comes up whenever a local mesh fills up. MeshCore cannot
do it today. Regions, fewer repeaters and more companions get you most of
what it promises, with the firmware you already run. This page follows
MeshCore firmware 1.19.0.

## The idea {#idea}

Hub and spoke splits the mesh in two layers, like Wi-Fi access points in an
office:

- **The backbone.** A few repeaters on high sites pass traffic between
  areas, on a frequency of their own or on 2.4 GHz.
- **The cells.** Around each backbone site, a cell of about 10 km with 1 to
  3 repeaters. Neighbouring cells use different frequencies, so they do not
  take airtime from each other.

A repeater passes messages on for everyone. A companion is the node you
message from, paired with your phone. In a cell, companions talk through
their own repeaters, and only traffic for further away goes over the
backbone.

## Why it appeals {#why}

All nodes that hear each other share one channel. Only one of them can send
at a time. Each repeater sends at most 360 seconds an hour: the 10%
[duty cycle](/repeater-guide/#duty-cycle). On an SF7 preset such as
Netherlands, a short channel message takes about 0.23 seconds, so one
repeater passes on about 1,500 of them an hour.

Every flood costs one transmission for each repeater that hears it. With 5
repeaters in range of each other, one message goes out 6 times. Picture a
town where 10,000 people each send one message. At 1,500 an hour, that is
more than 6 hours of sending for each repeater.

Hub and spoke attacks both numbers. Each cell gets a channel of its own, and
a message stays in its cell unless it is meant for further away.

## Why MeshCore cannot do it today {#why-not}

**A node has one radio on one frequency.** A repeater listens and sends on
the frequency you set. To pass traffic between a cell and a backbone on
another frequency, you need 2 boards joined by a bridge. MeshCore has that:
over a serial cable or over ESP-NOW, Espressif's Wi-Fi link between ESP32
boards (`get bridge.type`).

**A bridge passes everything on.** The bridge sends across what its
repeater sends. The other side floods it again. Without
[regions](/guides/settings/#traffic), every flood from every cell reaches
every other cell, and the backbone saves nothing. Regions do the work here,
not the separate frequency.

**Stock firmware has no bridge over the internet.** Other projects link
meshes that way. Such a link brings in messages from far away, and every
repeater around it spends airtime on them. Agree on one with your
[local group](/community/) first.

**Companions do not change cells.** A companion uses the one frequency you
set in the app. MeshCore has no way to put a companion in a cell, or to move
it to the next cell when you travel. Both would need new firmware on every
companion, and an app that takes part.

**The band has room for 4 channels.** MeshCore's European presets sit in
869.40 to 869.65 MHz, 250 kHz wide. That fits 4 channels of 62.5 kHz.
Every node on every channel keeps the 10% duty cycle. Two radios in one box,
on neighbouring channels, also deafen each other: while one sends, the
other hears little.

**2.4 GHz carries less far.** In the 2.4 GHz band a node may radiate at most
100 mW e.i.r.p., antenna gain included. On 869 MHz a repeater may radiate
500 mW e.r.p., on a frequency that carries further. Over 10 km a 2.4 GHz
link needs a clear line of sight and a dish at both ends: a fixed link
between 2 masts, not a grid that changes by itself.

**Nobody runs the mesh.** Anyone can put up a repeater, on any roof, with
any setting. A backbone only works if the owners of the high sites agree on
frequencies, regions and who links to whom. That takes a local group, not a
firmware feature.

## What works today {#today}

These steps give you most of what hub and spoke promises, with firmware
1.19.0:

- **Fewer repeaters, more companions.** Where the mesh already reaches you,
  a companion at an attic window adds no traffic. A repeater there adds a
  transmission to every flood. See [do you need one?](/repeater-guide/#need)
- **Regions as cells.** Put each repeater only in the regions it serves.
  A message for `nl-ov-zwo` then stays with the repeaters in that group.
  This is the cell, without a frequency of its own.
- **Hop limits.** `set flood.max.unscoped 1` and `set flood.max.advert 3`
  keep traffic without a region close to home. The
  [recommended settings](/guides/settings/#traffic) list them per area.
- **High sites, agreed.** Plan the few repeaters that link areas together
  with your [local group](/community/): where they stand, which regions they
  hold, how much power they send.
- **Keep floods out.** [Make the mesh resilient](/guides/resilient/) shows
  how to spot a flood and which setting stops it.

## Sources {#sources}

- MeshCore 1.19.0 command reference:
  [bridge, regions and hop limits](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- 869.40 to 869.65 MHz: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
  Annex 1, band h1.7. See the [legal limits](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  clause 4.3.2.2: at most 20 dBm (100 mW) e.i.r.p. Checked on 15 December 2026.
