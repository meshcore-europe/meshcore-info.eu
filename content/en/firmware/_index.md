---
title: "Firmware"
layout: firmware
lead: "Put MeshCore on your board, type commands to it, and see what changed in each release."
description: "MeshCore firmware tools: flash your board from the browser, a serial console over USB, and the changelog of every release."
---

## Where the firmware comes from {#source}

The MeshCore developers build the firmware in the open, on GitHub:
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore). Their
website is [meshcore.io](https://meshcore.io). It links to the app, the
flasher, the map and the release notes.

You may also find meshcore.co.uk, which offers MeshOS. That is a separate
project, with its own website and Discord server. The flasher, the commands and
the release notes on this site are for the firmware from meshcore-dev/MeshCore.

Other projects build on that firmware. The
[Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore) firmware, based
on MeshCore 1.19.0, adds a [packet filter](/guides/filter/) for repeaters and
an observer build that [reports over MQTT](/guides/mqtt/).
[ZephCore](https://github.com/liquidraver/ZephCore) is a port of MeshCore to
the Zephyr operating system. Where a guide on this site needs one of them, it
says so at the top.

## Which boards it runs on {#boards}

The [flasher](/firmware/flasher/) lists every board in the latest release,
for each role. MeshCore runs on small LoRa boards with a microcontroller.

**A board that runs Meshtastic.** Meshtastic runs on much the same boards,
so look the name of yours up in the flasher. Flashing MeshCore replaces
Meshtastic.

**A Helium hotspot.** That is a small computer with a receiver for many
channels at once, and the MeshCore release has no build for it. A Helium
tracker or sensor built on a board from the flasher's list is flashed like
that board.

**A T-Deck.** MeshCore 1.19.0 has 3 builds for it: a companion over
Bluetooth, a companion over USB, and a repeater. With a companion build you
read and type in the app. Firmware that lets a T-Deck work on its own comes
from other projects.

**A 433 MHz board.** A board is built for one band, so an 868 MHz board
cannot switch to 433 MHz. Every area on this site has a preset in the 868 MHz
band; the [recommended settings](/guides/settings/) show which areas have a
433 MHz preset next to it.
