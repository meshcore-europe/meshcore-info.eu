---
title: "Repeater guide"
lead: "A repeater placed high passes messages on for everyone around it, across a whole town or valley. Pick a site, power it from the sun, set it up, and stay within the law."
description: "Plan, power, configure and legally operate a MeshCore repeater in Europe: site choice, solar sizing, CLI settings, 868 MHz power and duty-cycle limits."
eyebrow: "868 MHz · up to 500 mW · licence-free"
---

Repeaters carry the mesh. Companions, the radios you message from, do not
pass messages on, so without
repeaters you only reach the people in direct range. A repeater in the right
place extends the mesh for everyone around it. This guide follows MeshCore
firmware 1.19.0.

Before you start, talk to your [local group](/community/). They know where
coverage is missing, which [preset your area uses](/guides/settings/) and how to name repeaters. Check the
[coverage maps](/map/) for repeaters near you, and say hello on the public
or local [channels](/guides/channels/).

## Do you need one? {#need}

A repeater passes on every flood message it hears, and all repeaters in
range share the same airtime. Where the mesh already reaches you, one more
repeater adds traffic, not coverage. A companion placed high, at an attic
window or on a balcony, can be all you need.

More repeaters in one place do not share the work. Each one that hears a
message sends it again, after a short random wait. With 5 repeaters in
range of each other, one message goes out 6 times, and each repeater spends
its own [duty cycle](#duty-cycle) on it. A sixth repeater there lets no
extra message through; it only adds a seventh transmission. Repeaters add
room only where they carry different messages: where they cannot hear each
other, or in different [regions](/guides/settings/#traffic). Why a separate
backbone with cells around it does not fix this yet is on
[hub and spoke](/guides/hub-and-spoke/).

Put up a repeater where coverage is missing:

- the [coverage maps](/map/) show no repeater near you, or only ones your
  companion does not hear;
- your local group says the area needs one.

A map shows where repeaters are, not whether your companion reaches them.
Check that before you decide:

- **Discover nearby nodes.** This tool in the MeshCore app asks the
  repeaters in direct range to reply, and shows how well each one hears
  you. Your companion needs firmware 1.10.0 or later.
- **Walk around.** Take your companion through the area, ping the
  repeaters and send test messages. Where they stop getting through,
  coverage is missing.
- **Follow a test message.** Send a message on a channel and look it up on
  an [analyser](/map/). It shows which repeaters passed it on.

In a busy area your repeater hears many others. A lower
[transmit power](#erp) can then be enough, and it keeps your repeater from
adding traffic far away.

## Choose a site {#site}

Height beats power. LoRa at 868 MHz travels best along a clear line of
sight. Hills, buildings and dense trees cost far more range than a few extra
milliwatts win back.

- **Go high.** A rooftop, a mast, a tall building or a hill covers far more
  than a window sill. Even a few metres above the surrounding roofs helps.
  For examples, see the [sites DTIS uses](https://www.dtis.io/locaties) in
  the Netherlands: 30 repeaters, 10 to 208 m up. In Drenthe, a repeater
  sits on the [TV tower at Hoogersmilde](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/).
- **Keep the antenna in the clear.** Mount it above roof edges, away from
  metal, gutters and other antennas.
- **Indoors costs reach.** A repeater in the attic or on a balcony works,
  with less reach. Walls and the roof take signal away, and metal blocks it:
  foil in the insulation, solar panels, a metal roof. Test with a companion
  at the spot first. Does it reach only repeaters you already reach? Then a
  repeater there adds traffic and no coverage.
- **Check the view.** Tools such as [HeyWhatsThat](https://www.heywhatsthat.com/)
  show what can be seen from a location. The MeshCore app
  [calculates what a repeater there can reach](#check-site).
- **Leave clearance.** A radio path needs free space around the direct line,
  not only the line itself. At 868 MHz that space is about 20 m around the
  middle of a 5 km path. Over 20 km it is about 40 m.
- **Ask permission.** Get the owner's consent for the roof or mast, and agree
  how you will reach the repeater for maintenance. Send them
  [A repeater on your building](/guides/host-a-repeater/). It answers their
  questions and has a short agreement to sign.

### Check a site in the app {#check-site}

Version 1.33 or later of the MeshCore app has these tools under **Tools** in
its menu. They work without a radio connected.

- **Line of Sight** draws the ground between 2 points, and the space the
  signal needs above it. Long press 2 points on the map, or tap repeaters.
- **Antenna Coverage** shows on the map what an antenna at 1 point can reach.
  Long press a point or tap a repeater. Add more points to compare sites.

On a computer, choose **Add Point** in the tool's menu and type the coordinates.

Both tools start with the antenna at your site at 5 m, so set the height you
plan in the tool's settings. Antenna Coverage starts with a receiving antenna
at 1 m. Without a radio connected, Line of Sight starts at 915 MHz: set the
frequency of your [preset](/guides/settings/) in its settings.

The tools calculate from height data and do not test your radio. Check trees and
new buildings yourself, then take a companion to the spot and see which
repeaters it hears.

A [measurement in Bonn](https://github.com/mclab-hbrs/lora-bonn) shows why.
Sensors on garbage trucks sent LoRa messages to 9 receivers on roofs for
230 days. At the same distance, the signal often differed tenfold from one
street to the next. A calculation with detailed height data predicted it no
better than a simple formula. Most messages arrived from about 3 km, the
furthest from 13 km, with LoRaWAN settings rather than MeshCore's.

![Line of Sight in the MeshCore app: the ground between 2 points, and the space the signal needs above it](/media/guides/line-of-sight.webp)

![Antenna Coverage in the MeshCore app: the area an antenna on a hill can reach, on a map](/media/guides/antenna-coverage.webp)

## Hardware {#hardware}

- **Board.** Pick a low-power nRF52 board such as the
  [Heltec T114](/devices/), RAK WisBlock or the SenseCAP Solar Node. ESP32
  boards draw more power (the devices page marks them High), which makes
  running on solar hard.
- **Antenna.** Use an antenna made for 868 MHz, mounted vertically; the
  [antenna guide](/guides/antenna/) covers types, connectors, cable and
  mounting. Antenna gain counts towards the legal power limit; see
  [Legal limits](#legal).
- **Cable.** Keep coaxial cable short, or use low-loss cable. At 868 MHz a few
  metres of thin cable can lose half your power.
- **Enclosure.** A weatherproof box (IP65 or better) with a cable gland, a
  vent or drain hole against condensation, and a light colour or sun shade.
  Batteries suffer in heat and cannot be charged below freezing. For a
  printed case, ask your [local group](/community/) for a print file that
  fits your board.
- **Lightning.** An antenna on a roof is a target. Follow local rules for
  earthing, or mount it where a strike would not reach the building's
  wiring.
- **Sensors.** A sensor such as a BME280 (temperature, humidity, pressure)
  or an INA3221 (voltage and current) connects over I2C: 4 wires for 3.3 V,
  ground, SDA and SCL. The pins differ per board. The firmware looks for the
  sensors it was built with when it starts, at their usual address: 0x76
  for a BME280, 0x42 for an INA3221. Not every board's build includes every
  sensor.

**See complete builds.** The Czech community lists
[repeater builds](https://meshcore.cz/en:hardware:stavby) with their parts,
prices and a fire risk rating. They are examples, and the wiki has not checked
them. Batteries can catch fire: build one yourself only if you know
electronics.

## Power and solar sizing {#power}

A solar repeater must survive the darkest weeks of winter. Switch on power
saving first: after `powersaving on` the repeater sleeps between packets. It
works on nRF52 boards, and on ESP32 boards whose firmware has no bridge. Then
size the battery and the panel:

1. **Measure the load.** Run the configured repeater through a USB power
   meter for a day. Read the energy used in watt-hours (Wh). Traffic in
   your area changes the number, so measure on site if you can.
2. **Add reserve.** Plan battery capacity for at least 5 to 7 days
   without useful sun.
3. **Find your winter sun.** The EU's free
   [PVGIS tool](https://re.jrc.ec.europa.eu/pvg_tools/en/) shows, for any
   location, how much energy a panel produces per month. Use the month with the
   least sun.
4. **Size the panel.** The panel must replace each day's use in that worst
   month, with room for charging losses.

A worked example, with assumed numbers: a repeater that uses 1 Wh per day
needs a battery of at least 7 Wh for a week of reserve, about 2 Ah of
usable capacity at 3.7 V. If PVGIS says a 1 W panel at your site gives
0.5 Wh per day in December, you need at least a 2 W panel, and 3 to 5 W
leaves margin for clouds, snow and ageing.

### Tilt the panel {#panel}

The winter sun stays low, so a panel that lies flat catches little. Face it
south and tilt it 60 to 70°. Snow also slides off sooner.

This is what each watt of panel gives on an average day in December:

| Place | Flat | Tilted 60° |
| --- | --- | --- |
| Rome | 1.34 Wh | 3.13 Wh |
| Munich | 0.71 Wh | 1.85 Wh |
| Amsterdam | 0.37 Wh | 1.08 Wh |
| Stockholm | 0.08 Wh | 0.54 Wh |
| Trondheim | 0.01 Wh | 0.08 Wh |
| Tromsø | 0 Wh | 0 Wh |

Calculated with PVGIS 5.2 for a panel facing south, with 14% losses. Trees,
buildings and snow lower these numbers. Last checked: 3 December 2026.

**In the far north**, the sun does not carry a repeater through winter. Near
Tromsø it gives nothing in December and January, at any angle. Choose a spot
with mains power, or expect the repeater to stop until the sun is back.

### Match the panel to the board {#panel-voltage}

Too many volts can break a board's solar input. Check the limit of your board
before you buy a panel:

- The RAK19007 base board takes
  [at most 5.5 V](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/).
- For the Heltec T114, Heltec advises
  [a panel of about 5 V](https://heltec.org/project/mesh-node-t114/).
- The Heltec MeshSolar needs a panel of
  [18 to 24 V](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf).

A 12 V panel needs a charger made for it, between the panel and the battery.

## Set it up {#config}

**Flash.** Use the [flasher](/firmware/flasher/) and choose **Repeater** as
the role of your board. See
[Get started](/get-started/#flash) for the flashing steps.

**Configure over USB.** With the repeater still connected to your computer,
open the [serial console](/firmware/console/) on this site, or
[config.meshcore.io](https://config.meshcore.io). You can also use any serial terminal at 115200 baud. The most
important commands:

| What | Command |
|---|---|
| Change the admin password | `password <new password>` |
| Password for guests, who can read its status | `set guest.password <password>` |
| Password to read its sensors too, since 1.19 | `set ro.password <password>` |
| Name it | `set name <name>` |
| Radio preset: frequency, bandwidth, SF, CR (reboot to apply) | `set radio <freq>,<bw>,<sf>,<cr>` |
| Duty-cycle limit, in percent | `set dutycycle 10` |
| Transmit power of the radio chip, in dBm | `set tx <dBm>` |
| Position, so it shows on maps | `set lat <degrees>` and `set lon <degrees>` |
| Contact details for other operators | `set owner.info <text>` |
| Hours between flood adverts, the ones the whole mesh hears | `set flood.advert.interval <hours>` |
| Announce it now | `advert` |
| Restart | `reboot` |

The default admin password is `password`, and anyone who logs in with it
becomes an admin. Change it before the repeater goes on air.

The guest password starts empty. Anyone can then log in as a guest without a
password and read the repeater's status and its neighbours. Each request is
traffic on the mesh. Set a guest password and give it to the people who need
it.

Since 1.19 a repeater can have a read-only password as well. Whoever logs in
with it also reads the repeater's sensors, and changes nothing. It starts
empty, and then nobody can use it. The 3 passwords have to differ from each
other.

**Keep adverts few.** A repeater routes without adverts. Its adverts only
put it in other people's contact lists. A flood advert spreads like a first
message: every repeater that hears it sends it again, up to 8 hops by default.
A repeater sends one every 47 hours by default. Turn it off with
`set flood.advert.interval 0`, unless your [local group](/community/) asks for
it. If you keep it, 168 hours is the longest interval. A zero-hop advert
reaches only nodes in direct range and costs one transmission. A new repeater
sends one every 2 minutes until you save a setting. To keep them,
set `advert.interval` between 60 and 240 minutes.

**Leave the delays alone.** `txdelay` (0.5) and `direct.txdelay` (0.3) set
the random wait before your repeater sends a packet on, so 2 repeaters that
heard the same packet do not send at the same moment. `rxdelay` (0, off) is
experimental. Change them only when the
[settings of your area](/guides/settings/) name another value.

**Pick a name.** Name it the way your local group names its repeaters.
Without a group, put the country, the place and a short name in it, such as
`DE-63477-MUF1`. Other operators then see where the repeater is. A name
holds up to 31 bytes, and 23 fit in an advert that also carries a position.

**Use your area's preset.** [Recommended settings](/guides/settings/) lists
the values for `set radio` per country. With other values, your repeater does
not hear the mesh. For EU/UK (Narrow) the command is
`set radio 869.618,62.5,8,8`.

**Set the clock.** Without a clock module (RTC), a repeater loses the time at
every power cut and starts again from May 2024. While it runs, its clock also
drifts: it runs further ahead or behind. So set the clock now and then: log
in remotely from the app and use `clock sync`, or set the time over USB. With
an RTC module you rarely need to: it keeps the time through power cuts and
drifts far less. The firmware finds a DS3231, RV3028, PCF8563 or RX8130 module
on its own.

**A board with GPS** sets both for you. After `gps on` the repeater takes the
time from GPS every 30 minutes, and `gps setloc` copies its position into
`lat` and `lon`. The GPS uses power all the time it is on. On solar, run
`gps setloc` once at the site and switch it off with `gps off`. The clock
then needs `clock sync` again. Since 1.19, `gps period 1h` wakes the GPS once
an hour instead of keeping it on.

**Manage it remotely.** Once it is on the mesh, log in from the MeshCore app
with the admin password. You read its status there and use the same commands
over the radio. Some commands work over USB only, such as `set freq` and the
factory reset `erase`.

**Keep its identity.** Before an erase, type `get prv.key` over USB and store
the private key it shows somewhere safe. After the erase, `set prv.key <key>`
and a `reboot` give the repeater its old identity back, so nodes that know
it find it under the same prefix.

The full command list is in the
[MeshCore CLI reference](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).

## Update it over the air {#update}

Once the repeater is up high, you update it from the ground. Log in from the
MeshCore app with the admin password, open its command line and type
`start ota`. The steps for nRF52 and ESP32 boards follow. Any other board replies `Error`:
update it over USB.

**nRF52 boards**, such as RAK, Heltec T114, Seeed XIAO and SenseCAP Solar:

1. Download the **ZIP** of the new firmware for your board from the
   [web flasher](https://flasher.meshcore.io).
2. Type `start ota`. The repeater replies `OK` and shows up over Bluetooth
   as `<board>_OTA`, for example `RAK4631_OTA`.
3. Open the nRF Device Firmware Update app on your phone, pick the ZIP and
   the repeater, and upload. It takes a few minutes.

Install the [OTAFIX bootloader](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX)
on an nRF52 board before it goes up. With the stock bootloader, a failed
update can only be repaired over USB. With OTAFIX the board falls back to
update mode, and you try again over Bluetooth. `get bootloader.ver` shows
which one a board has: with OTAFIX the reply has `OTAFIX` in it.

After an update, `ver` shows the firmware version that runs now.

**ESP32 boards**, such as the Heltec V3 and V4:

1. Download the **non-merged** `.bin` for your board from the web flasher:
   the file without "merged" in its name.
2. Type `start ota`. The repeater opens a Wi-Fi network named `MeshCore-OTA`
   and replies with the address of its upload page.
3. Within Wi-Fi range, connect your phone or laptop to that network, open the
   address and upload the file.

That network is only for the upload. A repeater with stock MeshCore does not
join your own Wi-Fi network.

## Legal limits {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
MeshCore's European presets sit in the sub-band **869.40-869.65 MHz**. In the
EU, the UK, Switzerland and Norway it is open to short-range devices without a
licence, within these limits:

- at most **500 mW e.r.p.** radiated power;
- at most **10% duty cycle**: no more than 360 seconds of transmitting in
  any hour, per device. Alternatively a device may use listen-before-talk
  with adaptive frequency agility as defined in ETSI EN 300 220-2;
- the whole signal, at most 250 kHz wide, must stay inside the sub-band.

The band is shared: you must not disturb licensed services, and others may
disturb you.
The radio must be CE marked (in Great Britain, CE or UKCA).
{{< /callout >}}

Sources: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
Annex 1, band h1.7;
[Commission Decision 2006/771/EC](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123)
and its amendments;
[ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf),
band O.

### Power: e.r.p. and your antenna {#erp}

The limit applies to the *radiated* power, measured against a simple dipole
antenna (e.r.p.). Antenna gain counts; cable loss subtracts. Makers state
antenna gain in dBi, which is 2.15 dB more than the same gain in dBd
(relative to a dipole). Keep this sum at or below 27 dBm (500 mW):

> transmit power (dBm) + antenna gain (dBi) − cable loss (dB) − 2.15 ≤ 27

- A board transmitting 22 dBm into a 5 dBi antenna through 1 dB of cable:
  22 + 5 − 1 − 2.15 = 23.85 dBm, about 240 mW e.r.p. Within the limit.
- A board with a 30 dBm (1 W) amplifier into a 3 dBi antenna:
  30 + 3 − 2.15 = 30.85 dBm, about 1.2 W e.r.p. Over the limit; lower the
  transmit power.

`set tx` sets the output of the LoRa chip, in dBm. The SX1262 chip itself
tops out at 22 dBm; the firmware does not check the number you enter. Boards with an extra
amplifier, such as the Heltec V4 or the Station G2, transmit much more than
the number you set. Check the manufacturer's table before you set it, and
start low.

### Duty cycle {#duty-cycle}

A repeater transmits for everyone around it, so it uses up its airtime faster
than a companion. MeshCore's duty-cycle limiter defaults to 50%, which is
above what this band allows. Set it to 10% on every repeater:

```text
set dutycycle 10
```

### Frequency accuracy {#frequency}

The EU/UK (Narrow) channel, 869.618 MHz with 62.5 kHz bandwidth, reaches up
to 869.649 MHz: less than 1 kHz below the top of the sub-band. The signal
must stay inside the band at every temperature. That takes a
temperature-compensated crystal (TCXO). Nearly every current board has one;
older boards without, such as the Heltec V2, drift too far to work reliably
at 62.5 kHz.

### Country notes {#countries}

- **EU member states** must make this sub-band available on these terms
  (Decision 2006/771/EC, Article 3).
- **United Kingdom:** the same limits, in Ofcom
  [IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices).
- **Switzerland and Liechtenstein:** the same limits, in OFCOM
  [RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09).
- **Norway:** the same limits, in the
  [regulation on general authorisations](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77)
  (fribruksforskriften).

These notes are not legal advice. Rules change; when in doubt, check with
your national regulator.

## Deployment checklist {#checklist}

Before the repeater goes up, go through the
[repeater checklist](/guides/repeater-checklist/). It names each thing to
check, with the command that shows it.
