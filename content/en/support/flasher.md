---
title: "The web flasher does not work"
lead: "The browser does not see your board, or flashing stops halfway. Check the browser, the cable and the board's mode."
description: "MeshCore web flasher not working? Use Chrome, Edge or Opera, a data cable, the right port, DFU mode on an nRF52 board, and on Linux access to the serial port. Checked against firmware 1.19.0."
---

This page follows MeshCore firmware 1.19.0 and the flasher on this site.

## 1. Use Chrome, Edge or Opera {#browser}

The [flasher](/firmware/flasher/) talks to the board through your browser's
serial port support. Open it in Chrome, Edge or Opera, on a computer.

## 2. Use a data cable {#cable}

Some USB cables only charge. With one of those, the board gets power but the
browser never sees it. Try another cable, and connect straight to the
computer, without a hub.

## 3. Pick the right port {#port}

When the browser asks for a port, unplug the board and see which entry
disappears. That one is your board.

## 4. Put an nRF52 board in DFU mode {#dfu}

Boards with an nRF52 chip, such as RAK and the Seeed T1000-E, take new firmware
in DFU mode. On [flasher.meshcore.io](https://flasher.meshcore.io), press
`Enter DFU mode` first, then flash. You can also copy the UF2 file from the
[flasher](/firmware/flasher/) onto the drive the board shows in DFU mode.

## 5. On Linux, give yourself the port {#linux}

On Linux the flasher can fail with `Failed to open serial port`. Your user
needs access to the port:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Boards that connect over the chip's own USB, such as the Heltec V4, show up
as `/dev/ttyACM0` instead. Use that name in the command. To find yours, run
`ls /dev/ttyACM* /dev/ttyUSB*` with the board plugged in and again without
it. The name that disappears is your board.

Or add yourself to the `dialout` group and log in again.

## 6. It flashed, but the board does not start {#erase}

On [flasher.meshcore.io](https://flasher.meshcore.io), press `Erase Flash`,
then flash again. This also erases the node's key and contacts.

That is also how you reset a node to factory settings. On a repeater or a
room server, the command `erase` does the same over USB: it wipes the node's
storage, with its settings and identity, and you cannot undo it. A companion
with a user button has a [rescue console](/support/bluetooth/#rescue) where
`erase` works too.

**Still stuck?** Ask your [local group](/community/), or see the other
[problems](/support/).
