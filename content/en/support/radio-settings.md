---
title: "Radio settings"
lead: "Common questions about the radio settings of a MeshCore node: the preset of your area, SF7, coding rate, path hash size, transmit power, duty cycle, noise and adverts. Each question has its answer under it, and the page that explains more."
description: "Common questions about MeshCore radio settings: which preset applies where, moving to SF7, coding rate, path hash size, transmit power, duty cycle, noise floor, signal values, adverts and delays. Checked against firmware 1.19.0."
---

This page follows MeshCore firmware 1.19.0.

## Which radio settings apply here, or where I travel to? {#which-settings}

Each area picks its own radio preset: a frequency, a bandwidth, a spreading factor and a coding rate. [Recommended settings](/guides/settings/) lists the preset per country and area, with the region when the area uses one. [Radio settings and regions](https://meshcore-analyzer.eu/#radio-settings) on meshcore-analyzer.eu shows on a map what the repeaters around a place use. Is your country not listed? Then use EU/UK (Narrow).

On a trip, set the preset of the area you are in. Your node only hears nodes
on its own frequency, bandwidth and spreading factor. Back home, set your own
preset again.

Read more: [recommended settings](/guides/settings/).

## What do I set after flashing, and is there a checklist? {#after-flashing}

On a companion you set 2 things: the preset of your area, and its region when the area uses one. Step 5 of [Get started](/get-started/) shows where.

A repeater needs more: a new admin password, a name, the preset, the duty
cycle at 10% and its position. The repeater checklist names each check, with
the command that shows it. Run it while the repeater is still on your desk,
because a repeater on a roof is hard to reach.

Read more: [the repeater checklist](/guides/repeater-checklist/).

## Why do areas move to SF7, and what does it cost in range? {#why-a-faster-preset}

On a busy mesh, packets collide and messages get lost. A lower spreading
factor (SF) sends each packet in less time. A short channel message takes
about 0.5 seconds on EU/UK (Narrow), which uses SF8. On the Netherlands
preset, which uses SF7, it takes 0.23 seconds. So the same airtime fits more
messages.

The price is range. By the estimate of the Dutch SF test of March 2026, SF7
hears 3 dB less than SF8. In that test more traces still arrived on SF7:
59.6% against 33.5% on SF8, on the same pairs of nodes.

Read more: [faster preset or less traffic?](/guides/settings/#faster)

## Do I have to move to SF7, with my companion too? {#must-i-switch-preset}

You follow your area. A node only hears nodes on its own spreading factor,
so a companion on SF8 hears nothing in an area that runs SF7. That goes for
every node: companion, repeater and room server.

An area moves on a date its local group agrees on, with every node at once.
Before that date you stay on the old preset. The Netherlands uses SF7, and
Hamburg has used it since 6 December 2026. Is your area not moving? Then you
change nothing.

Read more: [faster preset or less traffic?](/guides/settings/#faster)

## How do I switch my repeater and my companion to another preset? {#how-to-switch-preset}

On your companion, pick the new preset in the radio settings of the app. Is
it not in the list? Type the 4 values by hand.

On a repeater, type `set radio <freq>,<bw>,<sf>,<cr>` with the values of the
new preset, then `reboot`. The values are on [Recommended
settings](/guides/settings/). You can send both commands over the mesh as an
admin. Check them twice when you do it over the mesh: with a typing mistake
you only get back in with a cable.

Switch the repeater first and your companion after it. Once the repeater
runs the new preset, a companion on the old one no longer reaches it.

Read more: [faster preset or less traffic?](/guides/settings/#faster)

## Does the coding rate have to match, and is it CR5 or CR8? {#coding-rate}

Set the coding rate of your area's preset. EU/UK (Narrow) uses 8, the
Netherlands preset uses 5.

The coding rate is the one value of the preset that may differ. Every packet
names its own coding rate in its header, so a node on CR5 also receives a
packet sent with CR8. The frequency, the bandwidth and the spreading factor
do have to match.

A higher coding rate adds more error correction to each packet, and the
packet takes longer to send. So CR8 costs more airtime than CR5.

Read more: [the preset matches your area](/support/repeater-hears-nothing/#preset).

## Path hash of 1, 2 or 3 bytes: which do I set, and do they work together? {#path-hash-size}

The path hash size says how many bytes of each repeater's prefix go into the
path of a message you send. With 1 byte, 256 prefixes exist, and repeaters
share them. With 2 bytes, 65,536 exist.

They work together: a repeater on firmware 1.14 or later passes on every
size. Firmware 1.13 and older drops a message with 2 or 3 bytes.

Set what your area uses. [Recommended settings](/guides/settings/) names it per area, and some presets in the app set 2 bytes for you. A message crosses at most 64 repeaters with 1 byte, 32 with 2 and 21 with 3.

Read more: [path hash size](/guides/settings/#path-hash).

## How much transmit power may I set, and how much is sensible? {#transmit-power}

The limit is 500 mW radiated power (e.r.p.), which is 27 dBm, in the band of
the European presets. That follows ERC Recommendation 70-03, checked on 2
October 2026. It counts what leaves the antenna: transmit power plus antenna
gain, minus cable loss.

`set tx` sets the output of the radio chip in dBm. The SX1262 chip tops out
at 22 dBm. A board with an extra amplifier sends much more than the number
you set, so check the maker's table first and start low.

More power does not make your node hear better. A higher spot and a good
antenna help in both directions.

Read more: [power and your antenna](/repeater-guide/#erp).

## Duty cycle and airtime: what do they mean, and where do I see them? {#duty-cycle}

Airtime is the time your node spends transmitting. The duty cycle is the
share of the time it may do so. In the band of the European presets that is
10%: at most 360 seconds in any hour, per device. That follows ERC
Recommendation 70-03, checked on 2 October 2026.

MeshCore's limiter starts at 50%, so set `set dutycycle 10` on every
repeater. `stats-radio`, over USB, shows the airtime the node spent sending
and receiving.

Read more: [duty cycle](/repeater-guide/#duty-cycle).

## Noise floor, rxgain and AGC: what is normal, and what do I set? {#noise-floor}

The noise floor is the radio noise your node hears when nobody transmits.
`stats-radio` shows it in dBm, and lower is quieter. At -110 or lower your
site is quiet. Above -100 your repeater misses the weak nodes that a quiet
one hears.

`get radio.rxgain` should say `on`. A repeater updated to 1.14.1 or later
without an erase can have it off: `set radio.rxgain on`.

Next to a strong transmitter, `set agc.reset.interval 4` resets the gain
control every 4 seconds. It starts at 0, which is off. A filter between radio
and antenna is the next step.

Read more: [read the noise floor](/support/repeater-hears-nothing/#noise).

## Which signal values, RSSI and SNR, are good? {#signal-values}

Look at the SNR first: how far the signal is above or below the noise, in dB.
LoRa still reads a signal below the noise. The firmware counts on -10 dB as
the lowest SNR on SF8 and -7.5 dB on SF7.

The firmware rates a link at that limit as 0, and a link 10 dB above it as
sure. So on SF8 an SNR of 0 dB or higher is good, and on SF7 2.5 dB or
higher. Between the limit and that value, a message gets through some of the
time.

RSSI is the strength of the signal in dBm. Read it next to your noise floor.
A signal of -105 dBm is 10 dB above a floor of -115, and 5 dB below a floor
of -100.

Read more: [check that it answers](/support/reach-repeater/#ping).

## Adverts: what are they, how often, and why does my repeater send none? {#adverts}

An advert is the short packet in which a node announces its name and key. A
flood advert travels through the repeaters. A zero-hop advert reaches only
the nodes in direct range.

A repeater sends a flood advert every 47 hours by default. A new repeater
also sends a zero-hop advert every 2 minutes until you save a setting. Does
yours send none? Then `flood.advert.interval` is 0, or 47 hours have not
passed yet. `advert` sends one now.

A repeater passes messages on without adverts. They only put it in other
people's contact lists, so keep them few.

Read more: [set up a repeater](/repeater-guide/#config).

## What do I set for rxdelay and txdelay? {#delays}

Leave them at the default, unless the settings of your area name another
value. `txdelay` is the random wait before a repeater sends a flood packet
on: 0.5 by default. A higher value means fewer collisions between repeaters
and a slower mesh. `direct.txdelay` does the same for direct messages, at
0.3.

`rxdelay` holds back packets that came in weak, so a repeater that heard the
packet well goes first. It starts at 0, which is off, and the firmware calls
it experimental.

Read more: [set up a repeater](/repeater-guide/#config).
