---
title: "App and companion"
lead: "Common questions about the MeshCore app and the node you message from: which app, the clock, your key, GPS, contacts, Bluetooth, the beep, power and more. Each question has its answer under it, and the page that explains more."
description: "Common questions about the MeshCore app and your companion: which app to install, the clock, moving your key, GPS, contacts, Bluetooth, the beep, saving power and switching off. Checked against firmware 1.19.0."
---

This page follows MeshCore firmware 1.19.0 and the official MeshCore app
1.52.0. Menu names can differ a little between app versions.

## Which app do I install, and how does KiekR differ? {#which-app}

Install the official MeshCore app. It runs on Android, iPhone and iPad,
Windows, macOS and Linux, and in the browser. A phone connects to your
companion over Bluetooth, the web app over a USB cable.

KiekR is another app, by another maker. It sends messages too, and it also
maps coverage and can upload what it hears to analysers. It is in beta. Both
apps talk to the same companion, so you can try one and go back to the other.

Read more: [the official app](/apps/#official).

## The clock is wrong: how do I set the time? {#clock-wrong}

A companion takes the time from your phone when the app connects. A repeater
or room server gets it from its owner: `clock sync` over a remote login, or
`time` over USB. A repeater without a clock module loses the time at every
power cut, and its clock also drifts while it runs. So do it again now and
then.

The clock only moves forward. The firmware refuses a time earlier than its
own, and a repeater then answers `ERR: clock cannot go backwards`.

Is the clock ahead on a board without a clock chip? Take the power off, the
battery too. The node then starts at a fixed date in the past, and you set
the right time again. Until then a contact can show "last seen" days ago
although they are active.

Read more: [a wrong clock](/support/no-nodes/#also).

## How do I keep my key and move it to a new device? {#move-to-new-device}

Your private key is your identity on the mesh. In the app, export the private
key from your old companion and store it somewhere safe. On the new board,
import that key in the app's settings. Your contacts then reach you as
before, because they know you by that key.

Export it before you erase or flash a board. Without the key, a flashed board
is a new node to everyone, and your contacts have to add you again. Do not
share the key and keep it out of screenshots: whoever has it can send as you.

Read more: [your key on a companion](/support/change-key/#companion).

## How do I switch GPS on and share my position? {#gps-position}

On a board with GPS, the receiver is off until you switch it on. Type
`gps on` in Command Line, in the settings of the app. `gps off` switches it
off again, and `gps once` takes 1 fix.

Switching GPS on does not share your position. An advert carries it only when
sharing your position is on in the app's settings. A board without GPS takes
the position you set in the app.

Read more: [every map needs a location](/support/map/#location).

## How do I add a contact and send someone a message? {#add-a-contact}

Ask the other person to send a flood advert from their app. Their name shows
up in your contacts once the advert reaches you. Send a flood advert yourself
too, so they get you. Standing next to each other? Scan the QR code of their
contact, and the radio is not needed.

Then open the contact and type your message. A direct message needs both of
you in each other's contacts. Does the name not show up although you both sent
an advert? Check in the settings of the app that it adds people on its own, or
add the person by hand from the list of adverts heard.

Read more: [add a contact](/support/add-contact/).

## Bluetooth does not connect or keeps dropping: what now? {#bluetooth-drops}

Check the firmware first. Only the companion firmware for Bluetooth talks to
the app over Bluetooth: a USB companion, a repeater and a room server do not.

Does pairing fail after you flashed the board again? Remove the node from your
phone's Bluetooth settings, switch Bluetooth off and on, and pair again. The
PIN is on the screen of the board. A board without a screen uses `123456`.
Does the connection drop? Keep the phone close to the node. On a Heltec V3
that means a few metres at most, because its Bluetooth antenna is small.

Read more: [the app does not find or keep your node](/support/bluetooth/).

## How do I switch the beep or the notifications off? {#notifications-and-beep}

The beep comes from the board, the notifications from your phone. They are 2
separate settings.

On a board with a buzzer, type `set buzzer off` in Command Line, in the
settings of the app. `set buzzer on` brings it back. A board with a screen
has the same switch in its own menu.

Notifications belong to the app on your phone. Switch them off in your
phone's settings, under the notifications of the MeshCore app.

Read more: [settings on your companion](/apps/#companion).

## How do I make the battery of my companion last longer? {#companion-power}

Switch off what you do not use: the screen and the GPS. The screen goes dark
after 15 seconds on its own. `set ui.auto_off_delay <seconds>` changes
that, and `0` keeps it on, which costs battery.

Leave GPS off when you do not need your position: `gps off`. With
`gps period <value>` the receiver sleeps between 2 fixes.

A companion has no `powersaving` command. That one is for a repeater.

Read more: [settings on your companion](/apps/#companion).

## How do I switch my device off? {#switch-off}

Type `poweroff` in Command Line, in the settings of the app. This needs
firmware 1.18 or later. The node sends no answer: it switches off, and the
app loses the connection.

The command works on a board that can switch itself off. On another board,
use its power switch or unplug the battery.

Read more: [settings on your companion](/apps/#companion).

## My contact list fills up with repeaters: how do I clean up? {#contacts-full}

Your companion adds every node it hears an advert from, unless you change
that. The app's settings say which kinds it adds: people, repeaters, room
servers and sensors. Switch off the kinds you do not want, and add those by
hand from the list of adverts heard.

Then remove the contacts you do not use. A board holds 350 contacts, some
boards 100 to 300. With a full list, the app can replace the oldest contact
that is not a favourite. Mark the people you want to keep as favourites.

Read more: [a contact does not show up](/support/add-contact/#missing).

## Can I block or mute a sender or a channel? {#block-or-mute}

You stop a channel you added by removing it from your companion. Without its key your
companion cannot read the channel, so it stays quiet. Add the channel again
when you want it back.

The companion firmware keeps no block list for a single sender, in 1.19.0.
Junk on a channel is stopped on the repeaters that pass it on. A repeater
owner can block a channel or a path with the packet filter.

Read more: [what is the spam, and can I block it?](/support/messages-and-channels/#spam)

## Can I use 1 device with 2 phones, or 2 devices? {#several-devices}

A companion holds 1 Bluetooth connection at a time. Disconnect the first
phone, and the second one can connect. Your key, contacts and channels are
stored on the companion, so the second phone shows the same ones.

A message is handed to the app once. What the first phone collected does not
show up on the second.

2 companions are 2 nodes on the mesh. Each has its own key, contacts and
channels, whichever app you connect it to.

Read more: [one app at a time](/apps/#connection).

## Does the app cost anything? {#app-cost}

The app is free, and messaging needs no purchase. On Android and iPhone, 1
in-app purchase removes the waiting time when you manage a repeater or room
server over the radio. The Windows and macOS versions have that unlocked for
free.

The firmware on your board is free and open source.

Read more: [what the app costs](/apps/#cost).
