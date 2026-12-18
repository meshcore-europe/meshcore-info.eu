---
title: "When the power is out for days"
lead: "MeshCore needs no internet and no mains power, but only if you set it up before the power goes. What to arrange now, and how to use the mesh while the power is out."
description: "Prepare MeshCore for a long power cut: charge and test your companion, know your local group's channel, keep your repeater running on battery or sun, and send less while the power is out."
---

A companion and a repeater on a battery keep passing messages when the
power and the internet are gone. That works only if you set everything up
beforehand. During a power cut you cannot download an app, look up a
channel or buy a board. This page follows MeshCore firmware 1.19.0.

{{< callout type="warning" >}}
MeshCore is not an emergency service. In danger, call 112. Nobody knows
whether the mesh near you carries a message in a crisis: it depends on the
repeaters around you, their batteries and the traffic.
{{< /callout >}}

## Before the power goes {#before}

- **Set up your companion now.** A companion is the node you message from,
  paired with your phone. The MeshCore app talks to it over Bluetooth, with
  no internet. Flash it, pair it and set your area's
  [preset](/guides/settings/) today.
- **Save your contacts and channels.** Add the people you want to reach as
  contacts, and join your local channels. During the power cut there is no
  website to look them up.
- **Agree on a channel with your household.** Pick one channel and a time to
  check it, such as every full hour. Write it down on paper.
- **Know your local group.** Your [local group](/community/) knows which
  repeaters have batteries, and may run a channel for this. Ask now.
- **Charge and keep charged.** Keep a power bank for your phone and your
  companion, and charge both every month. Check how long your companion
  runs on one charge.
- **Test it.** Send a message to someone a few streets away once a month.
  Then you know it works before you need it.

## Your repeater {#repeater}

A repeater passes messages on for everyone. On mains power it stops when
the power stops. To keep it going:

- **Give it a battery.** Plan for at least 5 to 7 days without sun. The
  [repeater guide](/repeater-guide/#power) shows how to measure the load
  and size the battery and the panel.
- **Switch on power saving.** `powersaving on` lets the repeater sleep
  between packets.
- **Set the clock to survive.** A repeater without a clock module loses the
  time at every power cut. `clock sync` from your phone sets it again.

## While the power is out {#during}

- **Send less.** Every repeater that hears your message sends it again, and
  all of them share the airtime. Keep messages short, and do not repeat a
  message that has not been answered yet.
- **Stay in your region.** Send to the smallest
  [region](/guides/settings/#traffic) that reaches the people you write to.
- **Save your batteries.** Turn your phone's screen brightness down, and
  check the mesh at the agreed times instead of all day.
- **Expect gaps.** The [coverage maps](/map/) and the analysers need the
  internet, so they stop. A repeater whose battery runs out drops out of
  the mesh, and messages may then take another path or not arrive.

## What else you need {#else}

MeshCore carries short text messages. It does not replace a radio for
news or a phone line to the emergency services. Your government says what
else to keep at home, such as
[Denk vooruit](https://www.denkvooruit.nl) in the Netherlands and the
[BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html)
in Germany.

The European Commission's
[guidelines on population preparedness](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness)
of November 2026 suggest that a household plan says how you reach family
and friends when mobile networks are down. The mesh can be one way, once
you have tested it from home. The guidelines name no mesh radio.
