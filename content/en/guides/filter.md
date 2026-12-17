---
title: "Packet filter"
lead: "Keep your repeater from passing on junk: floods from far away, a bot that never stops, a noisy channel. Try a setting first, then switch it on."
description: "The packet filter of the DMC repeater firmware: what it drops, ready-made settings for a normal and a busy repeater, every filter command with its default, and how to see what it dropped."
---

A repeater (a node that passes messages on) repeats everything it hears.
On a busy mesh that includes junk. A bot posts every minute. One node resends
its advert, the hello that lets others find it, every few minutes.
Messages arrive that travelled across half the country. Each repeat takes
airtime from everyone around you. The packet filter lets your repeater drop
that traffic instead of passing it on. To find out what floods your mesh
first, and what helps besides the filter, see
[Make the mesh resilient](/guides/resilient/).

{{< callout type="warning" >}}
The packet filter is part of the **DMC repeater firmware**, the repeater
build of [Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore). Stock
MeshCore has no packet filter; it has `region denyf *` and
`set flood.max.unscoped`, on the [CLI commands](/guides/cli/) page. This
guide follows the 1.19.0.1 dev build of 5 December 2026 (`99e4f96`). The
stable 1.19.0 build has no `filter snr`, no `filter allow` and no private
channels on the watch list.
{{< /callout >}}

## What the filter does {#what}

The filter only looks at packets your repeater passes on by flooding (sending
them to every node in range). It never touches what your repeater sends
itself, or packets that follow a known route to one node. Direct messages and
requests to and from your own contacts pass too. It can drop:

- packets that already passed as many repeaters (hops) as you allow, per
  packet type;
- more packets of one type than you allow per minute;
- an advert from a node that already sent one in the last hours;
- floods it heard too faintly to matter;
- messages on a channel you block;
- everything that came through one repeater you block;
- group messages from one sender or with one word or pattern, or only some
  of them;
- group messages that are broken, or dated further back or ahead than you
  allow.

The filter is **off** until you switch it on. You set it with commands. Type
them over USB in the [serial console](/firmware/console/) on this site. Or
send them from the MeshCore app, as in the
[repeater guide](/repeater-guide/#config).

## Get the firmware {#firmware}

Flash **DutchMeshCore Repeater** from the flasher in the
[DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/). The observer
firmware from [MQTT on your observer](/guides/mqtt/) has the same filter.

## Try it first {#dryrun}

In dry-run, the filter counts every packet it would drop, but still passes
it on. Test a setting this way before it drops anything:

```text
filter on
filter dryrun on
```

While dry-run is on, the status line of `filter` ends in `(dry-run)`. The
counts are what it would have dropped. Leave it running for a day, then look
at them (see [What it dropped](#stats)). When the numbers look right, enforce
it:

```text
filter dryrun off
```

## Recommended configurations {#configs}

### A normal repeater {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Group messages pass up to 20 a minute, direct messages up to 5 a minute,
and broken group messages are dropped. The firmware's own normal
configuration allows 20 direct messages a minute. This page takes the 5 it
advises since a flood of direct messages in July 2026.

### A busy repeater {#busy}

For a repeater on a high site that hears a whole region, or one that is
flooded:

```text
filter on
filter malformed on
filter rate 05 10 60
filter rate 02 5 60
filter rate 04 5 60
filter advert 24
filter hops 05 16
filter hops 02 16
filter hops 04 8
```

This halves the group messages and the adverts, and passes each node's
advert once a day. It drops messages that already passed 16 repeaters. After a
reboot, every node gets one advert through. The firmware's own docs also set
`filter hash 2` here; this page leaves it out (see
[Every setting](#settings) for why).

### Block a noisy channel {#channel}

```text
filter channel add #bot
```

Your repeater still hears the channel. It no longer passes it on to other
repeaters and companions (the nodes people message from). Up to 16 channels.
A channel name starts with `#`, or is `Public`.

Channels share a 1-byte hash, so about 1 channel in 256 has the same one as
`#bot`. The filter also checks the channel key, so those other channels
still pass. `filter channel add hash #bot` blocks on the hash alone, and so
drops the other channels too.

### Slow one sender down {#sender}

A bot that posts too often on a channel you want to keep:

```text
filter watch add #test
filter sender add Bob 60
```

Bob's messages on the Public channel and `#test` now pass once a minute; the
rest is dropped. The filter matches the name in the message, so a sender who
changes their name gets past it.

A rule that catches too much, such as `filter sender add *` for everyone,
can exempt one sender:

```text
filter allow add PA1XYZ Public
```

PA1XYZ now passes every sender and text rule on Public. Up to 8 exceptions.
Leave out the channel to cover every channel the rules read.

### A sender that changes its name {#changing-name}

Some spam comes under a new name with every message. Look at what stays the
same, and write the rule for that.

The name keeps its start and only the number changes, such as `Spammer278`
and then `Spammer540`. Match the start:

```text
filter sender add Spammer*
```

The name looks the same every time, but is spelled with look-alike letters
from other alphabets. Your app shows one name; the filter sees dozens. When
the text stays the same, match a word from the text:

```text
filter text add #SpamSlogan
```

Pick a word that ordinary messages do not use, and try the rule with
`filter dryrun on` first. A rule on a common word drops real messages too.

### Block one repeater upstream {#path}

When the junk comes in through one repeater, block its prefix: the first
part of its ID, in hexadecimal (hex).

```text
filter path add a1b2
filter path list
filter stats path
```

`filter path list` shows the prefixes you block, `filter stats path` how
much each one dropped. `filter path remove a1b2` lets it through again.
A short prefix such as `a1` also blocks every other repeater whose ID starts
with `a1`. Use the longest prefix you can. Up to 8 prefixes.

## Every setting {#settings}

Packet types go by number. On the repeater, `filter types` shows the same
numbers with the firmware's names, such as `TXT_MSG` and `GRP_TXT`:

| Number | Type | Number | Type |
| --- | --- | --- | --- |
| `00` | request | `06` | group data |
| `01` | response | `07` | anonymous request |
| `02` | direct message | `08` | path |
| `03` | acknowledgement | `09` | trace |
| `04` | advert | `10` | multipart |
| `05` | group message | `11` | control |

| Command | What it does | Starts at |
| --- | --- | --- |
| `filter on` / `filter off` | Switch the filter on or off. | off |
| `filter dryrun on` / `off` | Count drops but still pass everything on. | off |
| `filter hops <type> <max>` | Drop a type that already passed this many repeaters, 0 to 64. | 32 for group messages, 8 for the rest |
| `filter rate <type> <limit> <secs> [soft]` | Pass at most `limit` of a type per `secs`. With `soft`, passing tapers off from `soft` to `limit`. `0` turns the limit off. | 20 per 60 s for direct and group messages, 10 for adverts, 5 for the rest |
| `filter advert <hours>` | Pass each node's advert once per this many hours, up to 720. `filter advert clear` forgets which nodes already passed. | 0 (off) |
| `filter snr <dB>` / `off` | Do not pass on a flood heard below this signal-to-noise ratio, -30 to 20. | off |
| `filter channel add <#name>` | Stop passing on a channel. `filter channel add hash <#name>` blocks every channel with the same hash. | none |
| `filter path add <hex>` | Drop everything that came through a repeater with this prefix, 2 to 8 hex digits. | none |
| `filter sender add <name> [secs] [prob]` | Drop group messages from a sender, on Public and watched channels. `Bot*` matches every name that starts with Bot. | none |
| `filter text add <word> [secs] [prob]` | Drop group messages that contain a word, on Public and watched channels. `^word` matches only at the start, `word$` only at the end. | none |
| `filter allow add <sender> [channel]` | Let a sender past every sender and text rule, up to 8. | none |
| `filter watch add <#name>` | Let the sender and text rules read this channel too, up to 4. Public is always read. `filter watch add <name> <key>` adds a private channel by its key, in hex. | Public |
| `filter malformed on` / `off` | Drop Public messages that are empty, broken or dated more than a week off (the date check waits until the clock is set). | off |
| `filter age <minutes>` / `off` | Drop group messages dated further back or ahead than this, on Public and watched channels, 1 to 10080. | off |
| `filter hash <bytes>` | Drop packets with a shorter path ID than this, 1 to 3. | 1 |
| `filter reset` | Put every setting back to its default. | |

Each `add` has a `remove` and a `list`, such as `filter channel remove #bot`.
In sender and text rules, `secs` lets one message per that many seconds pass.
`prob` applies the rule to only that share of the matches, 1 to 100. Up to 8
sender and 8 text rules. Names and words are case-sensitive; a name is up to
15 characters, a word up to 23.

A name or word can be a pattern. `[0-9]` matches one digit, `{2,4}` repeats
what comes before it 2 to 4 times, and `a|b` matches either. `.{0,6}` matches
up to 6 of any character. So `Bot[0-9]{2,4}` catches Bot12, Bot123 and Bot1234.
A pattern cannot hold a space: the repeater splits a command at every space.
Use `.{1}` for one, as in `buy.{1}now`.

These settings drop more than you may expect:

- `filter hash 2` drops nearly all traffic. Nodes send 1-byte path IDs by
  default.
- `filter age` trusts your repeater's clock. Set it with `clock sync` from the
  app, check it with `clock`, and start generous: `filter age 60`. A repeater
  you cannot reach can take its time from the adverts it hears, with
  `clock mesh on`.

Every setting survives a reboot.

## What it dropped {#stats}

`filter` shows the totals per reason:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

`filter stats <topic>` shows the detail for one setting. The topics are
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` and `age`. `filter stats top` shows the first byte of the node IDs
behind the most drops. Many nodes share that byte.
`filter stats air` shows the airtime your repeater saved by not passing these
packets on.

The counters start again at 0 after a reboot and after `clear stats`.
