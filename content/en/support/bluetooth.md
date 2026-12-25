---
title: "The app does not find or keep your node"
lead: "The MeshCore app does not see your node over Bluetooth, pairing fails, or the connection keeps dropping. Check the firmware first: that is the most common cause."
description: "MeshCore app not finding your node over Bluetooth? Check the firmware you flashed, the pairing code, the old pairing on your phone and the rescue mode. Checked against firmware 1.19.0."
---

This page follows MeshCore firmware 1.19.0.

## 1. Check that you flashed the Bluetooth companion {#firmware}

Only the companion firmware for Bluetooth talks to the app over Bluetooth.

- **Companion USB** works over a cable only.
- **Repeater and room server** have no Bluetooth at all. You reach them over
  the mesh from your companion, or over USB in the
  [serial console](/firmware/console/).

Flash again with the [flasher](/firmware/flasher/) and choose the companion for
Bluetooth.

## 2. The pairing code {#pin}

The app asks for a PIN. A board with a screen shows it; without a screen, the
default is `123456`.

## 3. Pairing keeps failing {#pairing}

Your phone may still hold an old pairing, for example after you flashed the
board again. Remove the node from your phone's Bluetooth settings, switch
Bluetooth off and on, and pair again.

## 4. The connection keeps dropping {#drops}

Keep the phone close to the node. On the Heltec V3, the built-in Bluetooth
antenna is small and reaches only a few metres.

## 5. Nothing helps {#rescue}

**Some boards have a user button**, such as some RAK boards and the Heltec T114.
Hold it within the first 8 seconds after the board starts, and the companion
opens a rescue console over USB. In the console on
[flasher.meshcore.io](https://flasher.meshcore.io), `set pin <pin>` sets a new
Bluetooth PIN and `erase` wipes the device.

**Start fresh.** On the flasher, erase the flash and flash the Bluetooth
companion again. This also erases your key and your contacts: if the app still
connects, export your settings first, and import them afterwards.

**Still stuck?** Ask your [local group](/community/), or see the other
[problems](/support/).
