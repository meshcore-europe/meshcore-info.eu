---
title: "Flashing and firmware"
lead: "Common questions about putting MeshCore on a board and keeping it up to date. Each question has its answer under it, and the page that explains more."
description: "Answers to common MeshCore questions about firmware: how to flash, which file, updating over the air, DFU mode, Wi-Fi builds, what a flash erases and which firmwares exist. Checked against firmware 1.19.0."
---

This page follows MeshCore firmware 1.19.0 and the flasher on this site.

## How do I flash, and is there a guide? {#how-to-flash}

Flashing is putting the firmware on the board. Connect the board to your computer with a USB data cable and open the [flasher](/firmware/flasher/) on meshcore-info.eu in Chrome, Edge or Opera. Pick your board and its role, choose Fresh install for a new board and press Connect and flash. For some boards you copy a file onto the board instead, and the page shows how.

[Get started](/get-started/) walks you through it as step 2 of 6, from the box to your first message.

Read more: [put MeshCore on it](/get-started/#flash).

## Which firmware file do I take for my device? {#which-firmware-file}

You pick 2 things in the flasher: your board and its role. A companion is the
node you message from, over Bluetooth or USB. A repeater passes messages on.
A room server keeps messages for a group. The page then takes the right file
from the newest MeshCore release.

You only choose a file yourself for an update over the air. An nRF52 board
takes the ZIP of its firmware. An ESP32 board takes the `.bin` without
"merged" in its name.

Read more: [the flasher](/firmware/flasher/).

## The web flasher does not see my board or stops halfway: what now? {#flasher-fails}

Open the flasher in Chrome, Edge or Opera, on a computer: it talks to the
board through the browser's serial port support. Then try another USB cable,
because some cables only charge, and connect straight to the computer without
a hub.

When the browser asks for a port, unplug the board and see which entry
disappears: that one is your board. A board with an nRF52 chip takes new
firmware in DFU mode. When it flashed and the board does not start, erase the
flash and flash again. On Linux you may see `Failed to open serial port`. Your
user then has no access to the port: add it to the `dialout` group and log in
again.

Read more: [the web flasher does not work](/support/flasher/).

## How do I get into DFU or bootloader mode? {#dfu-mode}

Boards with an nRF52 chip, such as RAK and the Seeed T1000-E, take new
firmware in DFU mode. On flasher.meshcore.io, press Enter DFU mode first, and
then flash.

In DFU mode the board shows up on your computer as a drive. You can also copy the UF2 file from the [flasher](/firmware/flasher/) on meshcore-info.eu onto that drive.

Read more: [put an nRF52 board in DFU mode](/support/flasher/#dfu).

## Do my settings and key survive a flash, and do I erase first? {#flash-keeps-settings}

Choose Update in the flasher when you install a newer version. It keeps your
contacts and your key, which is how others recognise your node. A fresh
install wipes both.

Erase only when something is wrong: the board flashed and does not start, or
you want it empty. Erasing removes the node's key and contacts too. If the
app still connects, export your settings first and import them afterwards.

Read more: [it flashed, but the board does not start](/support/flasher/#erase).

## How do I reset my device to factory settings? {#factory-reset}

Erase the flash on flasher.meshcore.io and flash the firmware again. That
gives you an empty node with a new key, so your contacts have to add you
again.

On a repeater or a room server, the command `erase` does the same over USB.
It wipes the node's storage, with its settings and identity, and you cannot
undo it. A companion with a user button has a rescue console: hold the button
within the first 8 seconds after the board starts, and type `erase` in the
console on flasher.meshcore.io.

Read more: [it flashed, but the board does not start](/support/flasher/#erase).

## How do I update a repeater over the air? {#ota-update}

Log in to the repeater from the MeshCore app with the admin password, open
its command line and type `start ota`. An nRF52 board then shows up over
Bluetooth, and you upload the ZIP of the new firmware with the nRF Device
Firmware Update app on your phone. An ESP32 board opens a Wi-Fi network named
`MeshCore-OTA` with an upload page for the `.bin` file.

You have to be near the repeater: within Bluetooth or Wi-Fi range. Any other
board replies `Error`, and you update it over USB. `start ota` is a command
for repeaters, room servers and sensors. A companion you update with the
flasher.

Put the OTAFIX bootloader on an nRF52 board before it goes up. When an update
fails on the standard bootloader, you can only repair the board over USB. With
OTAFIX you try again over Bluetooth. `get bootloader.ver` shows which one your
board has, and after the update `ver` shows whether the new version runs.

Read more: [update it over the air](/repeater-guide/#update).

## Can I flash without a computer, from my phone? {#flash-from-phone}

The [flasher](/firmware/flasher/) on meshcore-info.eu needs a computer with Chrome, Edge or Opera. The first install of a board goes over a USB cable from there.

An update is different. A repeater on an nRF52 board takes its update over
Bluetooth from the nRF Device Firmware Update app on your phone, after
`start ota`. A repeater on an ESP32 board takes it from the browser of your
phone, over its own Wi-Fi network.

Read more: [update it over the air](/repeater-guide/#update).

## How do I set Wi-Fi on a companion with Wi-Fi firmware? {#companion-wifi}

A companion with a Wi-Fi build takes the network as commands. Type
`set wifi.ssid <name>` and `set wifi.pwd <password>`, and reboot the node.
`get wifi.status` then shows whether it is connected, and its address in your
network. The app connects to that address on port 5000.

You type the commands in Command Line, in the settings of the MeshCore app,
version 1.50 or later. A companion has had a command line since firmware
1.18.

Read more: [CLI commands](/guides/cli/).

## Can a repeater or an observer use Wi-Fi? {#repeater-wifi}

A repeater with stock MeshCore does not join your Wi-Fi network. On an ESP32
board, `start ota` opens a Wi-Fi network of its own, and that one is only for
uploading new firmware. Stock MeshCore has no MQTT.

An observer is a node that also reports what it hears over MQTT, through
Wi-Fi. That takes firmware that adds it, such as the DMC observer firmware,
on an ESP32 board with Wi-Fi. nRF52 boards such as the RAK4631 have no Wi-Fi.

Read more: [MQTT on your observer](/guides/mqtt/) and
[update it over the air](/repeater-guide/#update).

## Can one device be companion and repeater at once? {#companion-and-repeater}

No. You choose what kind of node a board is when you put MeshCore on it, and
a companion does not pass on messages for others. To have both, use 2 boards.

There is one exception, Repeat Mode: with it on, a companion passes messages
on too. It has existed since firmware 1.13 and works on 3 frequencies only,
of which only 869.495 MHz fits in Europe. No European preset uses that
frequency, so it is for a group on its own, away from the mesh.

Read more: [the kinds of node](/about/#roles).

## Which firmwares exist, and how do they differ? {#firmware-kinds}

Stock MeshCore is the firmware the MeshCore developers build in the open, at
meshcore-dev/MeshCore. The flasher, the commands and the release notes on
meshcore-info.eu are for that firmware.

Other projects build on it. The Dutch-MeshCore firmware adds a packet filter
for repeaters and an observer build that reports over MQTT. ZephCore is a
port of MeshCore to the Zephyr operating system. MeshOS, from meshcore.co.uk,
is a separate project with its own website.

The Dutch-MeshCore firmware is based on MeshCore 1.19.0, so its nodes talk
to nodes with stock MeshCore: it differs in what the node itself can do.
Where a guide on meshcore-info.eu needs it, the guide says so at the top.

Read more: [where the firmware comes from](/firmware/#source).

## When is the next version, and what changed? {#next-version}

The [changelog](/firmware/changelog/) on meshcore-info.eu lists every MeshCore release, newest first. Each one says in plain words what it changes for a companion, a repeater or a room server, and whether your node needs it.

meshcore-info.eu does not know when the next release comes. A new release shows in
the changelog and in the flasher once the MeshCore developers publish it.

Read more: [the changelog](/firmware/changelog/).
