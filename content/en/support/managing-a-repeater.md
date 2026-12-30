---
title: "Managing a repeater"
lead: "Common questions about running a MeshCore repeater: commands, passwords, the map, checking that it works, updates, observers, bridges, sensors, filters, room servers and long power cuts. Each question has its answer under it, and the page that explains more."
description: "Common questions about managing a MeshCore repeater: where to type commands, passwords, getting on the map, checking it works, remote updates, observers and MQTT, bridges, sensors, the packet filter, room servers and power cuts. Checked against firmware 1.19.0."
---

This page follows MeshCore firmware 1.19.0.

## Where do I type commands, and is there a list? {#where-to-type-commands}

Over USB, in the [serial console](/firmware/console/) on meshcore-info.eu: plug the repeater into your computer and open the page in Chrome, Edge or Opera. Over the radio, in the MeshCore app: log in to the repeater as admin and open its command line.

[CLI commands](/guides/cli/) lists every command, with what it does and the value it starts with. A few work over USB only, such as `set freq` and the factory reset `erase`.

Read more: [CLI commands](/guides/cli/).

## What is the default admin password, and how do I log in? {#default-admin-password}

The default admin password is `password`. Anyone who logs in with it is an
admin, so change it with `password <new password>` before the repeater goes
on air.

To log in, find the repeater in your contacts in the app, open it and enter
the admin password. You then change its settings over the radio. On Android
and iPhone the app makes you wait between requests, unless you bought the
unlock. No answer at all? Check the password first. A repeater does not answer
a wrong one, so it looks as if it is out of range.

Read more: [log in as admin](/support/manage-repeater/#login).

## Do I set a guest password or not? {#guest-password}

Set one. The guest password starts empty, and then anyone can log in as a
guest and read the status and the neighbours of your repeater. Each of those
requests is traffic on the mesh.

`set guest.password <password>` sets it. Give it to the people who need it.
Since 1.19 there is also a read-only password, which lets someone read the
sensors too and change nothing. The 3 passwords have to differ.

Read more: [set it up](/repeater-guide/#config).

## How do I name my repeater? {#name-my-repeater}

Name it the way your local group names its repeaters. Without a group, put
the country, the place and a short name in it, such as `DE-63477-MUF1`.
Other operators then see where it stands.

`set name <name>` sets it. A name holds up to 31 bytes, and 23 fit in an
advert that also carries a position.

Read more: [set it up](/repeater-guide/#config).

## How do I change my key, or pick the prefix of my repeater? {#change-my-key}

A path names each repeater by the first bytes of its key, the prefix. Two repeaters near each other with the same prefix cannot be told apart in a path. [Generate a key](/guides/keygen/) on meshcore-info.eu, with a prefix that no repeater near you uses.

Over USB, `get prv.key` shows the current key: store it somewhere safe.
`set prv.key <key>` and a `reboot` set the new one. A new key is a new node to
everyone, so send an advert afterwards. Never share the private key: whoever
has it can send as your repeater.

Read more: [change your key](/support/change-key/).

## How does my repeater get on the map, and how do I remove it? {#repeater-on-the-map}

That depends on the map. The MeshCore map only shows nodes their owner
added: in the app, open the repeater's menu, choose Share and then Upload to
Internet Map. You remove it with the same companion.

A live map such as [Nodes and links](https://meshcore-analyzer.eu/#links) on
the MeshCore Analyzer shows a repeater once an observer heard its advert. Send
`advert` once, or wait up to 47 hours for the next one. It keeps showing the
repeater as long as observers hear it. It does not show up after a few days?
Then there is probably no observer near you that hears it.

Every map needs a position: `set lat` and `set lon`.

Read more: [your node is not on the map](/support/map/#live).

## How do I claim my repeater on the Analyzer? {#claim-on-analyzer}

Search your repeater under [Nodes](https://meshcore-analyzer.eu/#nodes) on meshcore-analyzer.eu and
open its page. An unclaimed
repeater says so, with a link to claim it. The page takes you through the
steps, and you need an account there.

Once it is yours, the page shows that the repeater has an owner. People who
look for the person behind it then find one.

Read more: [the MeshCore Analyzer and other live maps](/support/map/#live).

## How do I check that my repeater works, is heard and passes messages on? {#does-my-repeater-work}

From a distance, log in to it from your companion. An answer means it heard
you and you heard it. Then ask for its status: the battery, how long it has
been up, and how many packets it sent and heard.

`neighbors` lists the repeaters it heard directly. To see it pass messages on, send a message on a channel and look it up under [Channels](https://meshcore-analyzer.eu/#channels) on meshcore-analyzer.eu. The path shows which repeaters passed it on.

Read more: [before you leave](/guides/repeater-checklist/#leave).

## How do I ping or trace a repeater? {#ping-or-trace}

A login is the ping: an answer means the repeater heard you, and you heard it
back. No answer means 1 of the 2 did not get through, or your password is
wrong: a repeater does not answer a wrong password. Try again from a higher
spot, or reset the path to the repeater in the app so your node looks for a
new route.

A trace shows where. The app sends it along the route to a contact, and
every repeater on the way adds how well it heard the one before. You then
see which hop is weak. Each of these is traffic on the mesh, so do it when
you need to and not on a timer.

Read more: [check that it answers](/support/reach-repeater/#ping).

## Why is my neighbour list empty, and what does it show? {#neighbour-list-empty}

`neighbors` lists the repeaters your repeater heard directly, from their
last adverts. It keeps repeaters only, so a companion never shows up there.

An empty list means it heard no advert of a repeater yet. A repeater sends a
flood advert every 47 hours by default, so the list of a new repeater can
stay empty for 2 days. Still empty after that? Check the preset, the receive gain
and the antenna.

Read more: [check what it hears](/support/repeater-hears-nothing/#check).

## My repeater reports many packet errors: is that bad? {#packet-errors}

A receive error is a packet the radio started to receive and could not
read. The check at the end failed, or the header was damaged. That happens
when 2 nodes send at once, and with signals at the edge of what the radio
hears.

Read the number next to the packets received. `stats-packets`, over USB,
shows both as `recv` and `recv_errors`. On a busy mesh packets collide, so
the count rises there. A share that keeps growing points to collisions or to
interference: read the noise floor next.

Read more: [read the receive errors](/support/repeater-hears-nothing/#errors).

## My repeater hangs or restarts: what now? {#repeater-restarts}

First find out which it is. Log in and ask for its status: a short uptime
means it restarted. `get pwrmgt.bootreason` shows why it last reset, such as
the watchdog, the reset pin or a restart you asked for.

Does a repeater on solar restart at night or in winter? Then look at its
power first. Read the battery voltage in its status, and check the size of
the panel and the battery.

Does it answer, and hear nothing? Then it is deaf and not hanging: check the
preset, the receive gain and the noise floor.

Read more: [it hangs or restarts](/support/repeater-hears-nothing/#restarts).

## Can I manage and update my repeater remotely, also through other repeaters? {#manage-remotely}

Yes. You log in over the mesh, so it works from anywhere the mesh reaches,
through other repeaters too. You use the same commands as over USB.

Updating starts remotely and ends nearby. `start ota` puts the repeater in
update mode. An nRF52 board then shows up over Bluetooth, and an ESP32 board
opens its own Wi-Fi network, so you have to be within range of that.

Change the preset over USB when you can. Over the radio, the repeater no
longer hears your companion once it has restarted, until you switch your
companion too. With a typing mistake in the values you only get back in with a
cable.

Read more: [manage a repeater](/support/manage-repeater/).

## How do I watch my repeater, with Home Assistant or telemetry? {#watch-my-repeater}

The status you get after a login is the telemetry: the battery, the uptime
and the packets sent and heard. With the read-only password, someone reads
the sensors too and changes nothing.

The Home Assistant integration connects a companion to Home Assistant, over
USB, Bluetooth or TCP. Its own page has the steps. Do not ask for readings
on a short timer: every request is traffic on the mesh.

Is your repeater also an observer? Then its page under [Observers](https://meshcore-analyzer.eu/#observers) on the MeshCore Analyzer charts its noise floor per hour.

Read more: [apps for one job](/apps/#tasks).

## How do I connect a sensor, such as a BME280 or an INA3221? {#connect-a-sensor}

Over I2C: 4 wires to the board, for 3.3 V, ground, SDA and SCL. Which pins
those are differs per board, so look at the pinout of yours.

The firmware looks for the sensors it was built with when it starts, at
their usual address: 0x76 for a BME280 and 0x42 for an INA3221. Not every
board's build includes every sensor. A sensor it found shows up in the
readings of the repeater. `sensor list` shows the settings the board
offers.

Read more: [hardware for a repeater](/repeater-guide/#hardware).

## How do I set up an observer: which firmware, and how do I connect MQTT? {#set-up-an-observer}

An observer is a repeater that also reports what it hears over MQTT. Stock
MeshCore has no MQTT. The guide uses the DMC observer firmware on an ESP32
board with Wi-Fi.

Flash it, then set 3 things over USB: your Wi-Fi network, its password and
the airport code nearest to you. After a reboot, `get mqtt.status` shows
whether each broker is connected. Your repeater shows up under [Observers](https://meshcore-analyzer.eu/#observers) on the Analyzer
within 5 minutes.

No Wi-Fi at the repeater, but a computer next to it? Then a small program on
that computer does the reporting.

Read more: [MQTT on your observer](/guides/mqtt/).

## How do bridges work, and may a bridge go over the internet? {#bridges}

A bridge joins 2 boards, so what 1 repeater sends also goes out on the
other. Stock MeshCore has 2 kinds: over a serial cable, and over ESP-NOW
between ESP32 boards. `get bridge.type` shows which one a build has.

Stock firmware has no bridge over the internet. Other projects link meshes
that way. Such a link brings in messages from far away, and every repeater
around you spends airtime on them. Agree on it with your local group first.
Regions keep that traffic where it belongs.

An observer is not a bridge. It reports 1 way, and nothing comes back onto
the mesh.

Read more: [why MeshCore cannot do a backbone today](/guides/hub-and-spoke/#why-not).

## How does the channel or spam filter on a repeater work? {#repeater-filter}

The packet filter lets a repeater drop traffic and not pass it on: a noisy
channel, a sender that floods, messages that travelled too far. It only
looks at floods, never at direct messages on a known route.

It is part of the DMC repeater firmware. Stock MeshCore has no packet
filter. There you have `region denyf *` and `set flood.max.unscoped`.

Try it in dry-run first: it then only counts what it would drop.

Read more: [the packet filter](/guides/filter/).

## What keeps the mesh working when it is flooded? {#resilient-mesh}

A flood is more traffic than the mesh can carry, sent by mistake or on
purpose. 3 settings on your repeater help against every kind. Set the duty
cycle to 10%. Put the repeater only in the regions it serves. And limit
hops with the `flood.max` settings.

Then find out what you see. The guide has a table per kind of flood, with
the setting that stops it. Tell your local group, so the repeaters around
you do the same.

Read more: [make the mesh resilient](/guides/resilient/).

## How do I set up a room server? {#set-up-a-room-server}

A room server is a message board: it keeps the posts, and sends you the last
32 you missed when you log in. Flash the room server firmware on a board of
its own, and set its preset, name and passwords over USB. Change both
passwords: the admin password starts as `password`, and the password to join
is `hello` in most builds. Everyone who knows that one can read and post.

Put it where a repeater of the mesh hears it, and type `advert` once. It keeps
posts in memory only, so a restart clears them: give it a steady power supply.
A room server does not pass messages on by default, so it does not replace a
repeater.

Read more: [set up a room server](/guides/room-server/).

## What do I do with my repeater when the power is out for days? {#power-out-for-days}

Prepare before it happens. A repeater on mains power stops when the power
stops. Give it a battery for at least 5 to 7 days without sun, and switch on
`powersaving on`.

A repeater without a clock module loses the time at every power cut. Set it
again with `clock sync` from your phone. While the power is out, send less:
every repeater that hears your message sends it again.

Prepare yourself too. Charge a power bank for your phone and your companion,
add the people you want to reach as contacts now, and agree on a channel and a
time with them. The maps and the Analyzer need the internet, so you cannot
look anything up there. MeshCore is not an emergency service: in danger, call
112.

Read more: [when the power is out for days](/guides/power-cut/).

## How does wardriving or mapping work, and which app do I need? {#wardriving}

You walk or drive with a companion and an app that records, per place, what
it hears. Those points become a coverage map.

KiekR maps coverage while you message. MeshCore Wardrive does it on Android.
Mesh-Hunter logs every packet with your position, to find where traffic
comes from.

Read more: [apps for one job](/apps/#tasks).
