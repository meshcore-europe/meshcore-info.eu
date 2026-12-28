---
title: "MeshCore apps"
lead: "Find the MeshCore app for your phone or computer. The official app runs on Android, iOS, Windows, macOS and Linux, and in the browser."
description: "Which MeshCore app runs on your phone or computer. The official app for Android, iOS, Windows, macOS, Linux and the web, what it costs, and other apps such as KiekR. Checked against app 1.52.0."
---

This page follows the official MeshCore app 1.52.0, checked on 2 December
2026, and MeshCore firmware 1.19.0.

The app talks to your own radio, the *companion*: the node you message from.
Without a companion, the app has nothing to send through. Pick a board on the
[devices page](/devices/) that lists companion.

## The official app {#official}

Liam Cottle makes the official MeshCore app. The same app runs on every
platform. [meshcore.io](https://meshcore.io) links to every version.

| Platform | Where to get it |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android), or the APK from [the download page](https://files.liamcottle.net/MeshCore/) |
| iPhone and iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 or later |
| Windows, macOS, Linux | [The download page](https://files.liamcottle.net/MeshCore/) |
| Browser | [app.meshcore.nz](https://app.meshcore.nz) in Chrome or Edge, nothing to install |

A phone connects to your companion over Bluetooth. The web app connects over
a USB cable. Flash the companion firmware that matches: the
[flasher](/firmware/flasher/) offers one for Bluetooth and one for USB.
[Get started](/get-started/) takes you from a new board to your first message.

## What it costs {#cost}

The app is free, and messaging needs no purchase. On Android and iOS, one
in-app purchase removes the waiting time when you manage a repeater or room
server over the radio. The Windows and macOS versions have it unlocked for
free.

The official app is not open source. The firmware is, under the MIT licence.

## Settings on your companion {#companion}

Some settings live on the companion and not in the app. Since firmware 1.18
you type them in Command Line, in the settings of the app, version 1.50 or
later. [CLI commands](/guides/cli/) lists them all.

- **The beep:** `set buzzer off` or `set buzzer on`, on a board with a
  buzzer. Notifications are a setting of the app on your phone.
- **The screen:** it goes dark after 15 seconds.
  `set ui.auto_off_delay <seconds>` changes that, and `0` keeps it on.
- **GPS:** off until you type `gps on`. `gps off` saves battery.
- **Switch off:** `poweroff`, on a board that can switch itself off. The node
  sends no answer.

## One app at a time {#connection}

A companion holds 1 Bluetooth connection at a time. To use another phone or
computer, disconnect the first one. Your key, contacts and channels are
stored on the companion, so every app you connect shows the same ones. A
message is handed to the app once, so it shows up on 1 phone only.

## Other apps {#others}

Other makers build these apps. Each has its own page with the downloads and
the support. They all talk to a MeshCore companion.

### To send messages {#messaging}

- [KiekR](https://kiekr.app/) is a phone app for messaging that also maps
  coverage and can upload what it hears to analysers. It is in beta: Android
  on Google Play, iPhone through TestFlight.
- [MeshCore Open](https://github.com/zjs81/meshcore-open) is an open-source
  app for Android, iOS, Windows, macOS and Linux. Its web version works over
  USB only.
- [MeshCore One](https://github.com/Avi0n/MeshCoreOne) is a native app for
  iPhone, iPad and Mac.
- [mesh-client](https://github.com/Colorado-Mesh/mesh-client) is a desktop
  app for macOS, Linux and Windows. It also talks to Meshtastic and
  Reticulum radios.
- [mc-webui](https://github.com/MarekWo/mc-webui) puts a web interface on
  top of meshcore-cli, so you message from a browser.

### For one job {#tasks}

- [Mesh-Hunter](https://mesh-hunter.eu/) logs every packet your companion
  hears with your GPS position. You walk or drive towards the source of
  unwanted traffic.
- [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  maps coverage on Android while you walk or drive.
- [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) is an offline app for
  search and rescue teams, with messages, voice, images, maps and shared
  locations.
- [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) sends and reads
  messages from the command line, over Bluetooth, USB or TCP.
- The [Home Assistant integration](https://github.com/meshcore-dev/meshcore-ha)
  connects your companion to Home Assistant, over USB, Bluetooth or TCP.

[Projects](/projects/) lists more tools that build on MeshCore.

## Something not working? {#help}

The app does not find your node, or pairing fails: see
[the app does not find or keep your node](/support/bluetooth/).
