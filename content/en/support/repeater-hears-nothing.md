---
title: "Your repeater hears nothing"
lead: "Your repeater is up and running, but no node near it shows in its list. Check the preset, the receive gain, the antenna, the noise floor and interference, in that order."
description: "MeshCore repeater hears nothing? Check its radio preset, the boosted receive gain, the antenna, the noise floor and interference near its frequency, with the commands for each. Checked against firmware 1.19.0."
---

This page follows MeshCore firmware 1.19.0. Type the commands in the
[serial console](/firmware/console/) over USB, or over a remote login from your
companion. The [CLI commands](/guides/cli/) page explains each one.

## 1. Check what it hears {#check}

`neighbors` lists the repeaters it heard directly, from their last 8 adverts.
`stats-radio`, over USB only, shows the noise floor, the last signal strength
and the receive errors.

## 2. The preset matches your area {#preset}

```
get radio
```

The 4 values, frequency, bandwidth, spreading factor and coding rate, should
match the preset in the [settings for your area](/guides/settings/). If the
frequency, the bandwidth or the spreading factor differs, the repeater hears
nothing.

The coding rate is the exception. Every packet names its own coding rate in
its header, so a repeater also receives packets sent with another one. Set
the coding rate of your area all the same: a higher one makes every packet
your repeater sends longer.

## 3. The boosted receive gain is on {#rxgain}

```
get radio.rxgain
```

It should say `on`. A repeater updated to 1.14.1 or later without erasing the
flash can have it `off`. Switch it on with `set radio.rxgain on`.

## 4. The antenna {#antenna}

Check the antenna is screwed on firmly, fits 868 MHz, and that its cable is
not crushed or wet. The [antenna guide](/guides/antenna/) covers connectors and
cable loss.

## 5. Read the noise floor {#noise}

`stats-radio` shows the noise floor in dBm: the radio noise your repeater
hears when nobody transmits. Lower is quieter. On 2 December 2026, half of
the 1,543 observers on the [MeshCore Analyzer](https://meshcore-analyzer.eu/#observers)
read -109 dBm or lower. The quietest quarter read -115 or lower, the noisiest
tenth -91 or higher.

- **-110 or lower:** a quiet site. When it still hears nothing, the
  cause is in steps 2 to 4.
- **Above -100:** your repeater is half deaf. Each dB above -110 means a
  node needs a dB more signal to reach it. So it misses the weak nodes a
  quiet repeater hears. Look for a strong transmitter near the
  antenna, such as a mobile phone mast on the same roof. Then try step 6,
  and a filter if that does not help.

**Pick the filter.** A filter between the radio and the antenna passes your
band and blocks the rest. A small SAW filter is enough for a node on low
power. On a mast with mobile phone antennas, or above the SAW filter's
rated power, use a cavity filter: it loses less and takes several watts.
The [antenna guide](/guides/antenna/#filters) compares the two and says
what to check in the datasheet.

If your repeater is also an observer, its page on the MeshCore Analyzer
charts its noise floor per hour. A floor that jumps at fixed hours points to
a transmitter that is on at those hours.

## 6. Interference deafens the radio {#agc}

A strong transmitter near your repeater's frequency can make its radio deaf to
weak signals. Resetting the radio's gain control every few seconds helps:

```
set agc.reset.interval 4
```

The value is in seconds, rounded down to a multiple of 4; `0` switches it off,
which is the default.

## 7. It hangs or restarts {#restarts}

Log in and ask for its status. A short uptime means the repeater restarted.
`get pwrmgt.bootreason` shows why it last reset: the watchdog, the reset
pin, or a restart you asked for.

Does a repeater on solar restart at night or in winter? Look at its power
first: the battery voltage in its status, and the
[size of the panel and the battery](/repeater-guide/#power).

## 8. Read the receive errors {#errors}

`stats-packets`, over USB, shows `recv` and `recv_errors`. A receive error
is a packet the radio started to receive and could not read: the check at
the end failed, or the header was damaged. That happens when 2 nodes send
at once, and with signals at the edge of what the radio hears.

Read the errors as a share of the packets received. A share that keeps
growing points to collisions or to interference. Go back to
[the noise floor](#noise), and see
[keep traffic down](/guides/settings/#traffic).

**Still stuck?** Ask your [local group](/community/), or see the other
[problems](/support/).
