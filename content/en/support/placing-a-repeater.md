---
title: "Placing a repeater"
lead: "Common questions about putting up a MeshCore repeater: the spot, the antenna, cable and filter, solar and battery, the mast, lightning, permission and the law. Each question has its answer under it, and the page that explains more."
description: "Common questions about placing a MeshCore repeater: is your spot suitable, which antenna, cable and connector, filters, solar panel and battery, mast and lightning, permission and the legal limits. Checked against firmware 1.19.0."
---

This page follows MeshCore firmware 1.19.0.

## Is my spot suitable, and does a repeater make sense there? {#suitable-spot}

Height beats power. A repeater needs a clear view: a roof, a mast or a hill
covers far more than a window sill. Antenna Coverage in the MeshCore app
shows on a map what an antenna at your spot can reach.

Then ask whether the spot needs one. Where the mesh already reaches you, 1
more repeater adds traffic and no coverage. A second repeater next to the
first lets no extra message through, because both send every message again.

Test it with a companion at the spot. Discover nearby nodes in the app shows which repeaters hear you. A repeater makes sense where a [coverage map](/map/) shows none, or only ones your companion does not reach.

Read more: [choose a site](/repeater-guide/#site).

## Does a repeater work indoors, in the attic or on the balcony? {#repeater-indoors}

It works, with less reach. Walls and the roof take signal away, and metal
blocks it: foil in the insulation, solar panels, a metal roof. A balcony
only looks one way.

Test before you place it. Put a companion at the spot and see which
repeaters hear it. Does it reach only the repeaters you already reach from
your desk? Then a repeater there adds traffic and no coverage, and a
companion at the attic window is all you need.

Does the spot reach repeaters that do not hear each other? Then it helps.
Outside and above the roof edge it helps more.

Read more: [choose a site](/repeater-guide/#site).

## Which antenna do I take? {#which-antenna}

For a repeater that serves a town, take a fibreglass collinear made for 868
MHz. It stands upright on a mast and has gain all around the horizon.

Pick the gain by your surroundings. About 3 dBi fits hills, valleys and a
dense city, because its tall beam reaches nodes above and below you. 5 to 6
dBi fits suburbs and low roofs. 8 to 10 dBi fits flat, open land. Above 7 dBi
a 22 dBm board goes over the legal limit, so lower the transmit power.

On a companion, the antenna that came with the board does the job.

Read more: [antenna types for a repeater](/guides/antenna/#types).

## How long may the cable be, and which connector do I need? {#cable-and-connector}

As short as you can make it. Cable costs signal in both directions, and 3 dB
is half your power. 3 metres of thin RG174 already loses that. Over 5 metres,
LMR-400 loses 0.6 dB and RG58 loses 2.2 dB.

So mount the board at the antenna with a short pigtail, or run thick cable
to it. Order the antenna with the connector your board has. SMA and RP-SMA
look alike and do not fit each other. A fibreglass antenna has an N
connector, so a repeater needs 1 adapter or pigtail from N to SMA.

Read more: [cable loss](/guides/antenna/#cable).

## Do I need a SAW or cavity filter, and which one? {#filter-needed}

Only when your node hears less than it should next to a strong transmitter,
such as a mobile phone mast on the same roof. A filter between radio and
antenna passes your band and blocks the rest. It also costs signal, so a
node at a quiet site is better off without one.

A SAW filter is small and fits a node on low power: a good one takes 500 mW.
A cavity filter loses less and takes several watts. Check 2 things in the
datasheet: its input power must exceed your transmit power, and its passband
must include the frequency of your preset.

Read more: [filters](/guides/antenna/#filters).

## How do I measure my antenna, and which meter do I need? {#measure-antenna}

A NanoVNA does it: a pocket-size analyser that shows at which frequency an
antenna is tuned. The NanoVNA-H measures up to 1.5 GHz, which covers 868 MHz.

Calibrate it for 800 to 950 MHz with the pieces from its kit. Connect the
antenna through the adapter it will use, and hold it upright and away from
your body. Then read the SWR curve. Its dip must sit on the frequency of your
preset, 869.618 MHz for EU/UK (Narrow). A dip far away means the antenna is
made for another band.

Read more: [check an antenna with a NanoVNA](/guides/antenna/#nanovna).

## Does my device break when I swap the antenna while it is on? {#swap-antenna}

It can. A LoRa radio that transmits without an antenna can damage its own
chip. A repeater sends whenever it passes a message on, so you cannot pick a
safe moment.

Switch the node off, swap the antenna, and switch it on again. The same goes
for a new board: attach the antenna before you connect power.

Read more: [the antenna on your companion](/guides/antenna/#companion).

## How big must the panel and the battery be, and does it last the winter? {#solar-and-battery}

Size both for the darkest month. First measure what your repeater uses in a
day, with a USB power meter. Plan the battery for 5 to 7 days without sun.
Then look up your winter sun in PVGIS, the EU's free tool, and size the panel
to replace a day's use in that month.

An example with assumed numbers: at 1 Wh a day you need a battery of 7 Wh.
In Amsterdam, 1 W of panel gives 1.08 Wh on an average December day when it
is tilted at 60°, and 0.37 Wh when it lies flat. Take a panel with room to
spare for clouds and snow.

Take an nRF52 board and switch on `powersaving on`. In the far north the sun
does not carry a repeater through winter. Face the panel south and check how
many volts the solar input of your board takes: too many can break it. Frost
counts too: most batteries cannot be charged below freezing, so look up in the
datasheet what yours takes.

Read more: [power and solar sizing](/repeater-guide/#power).

## How do I fix the mast and the antenna, and get the cable inside? {#mast-and-cable-entry}

Put the antenna on top of the mast, upright, above the roof edge and away
from metal. Use a bracket made for antenna masts, on a part of the building
that can carry it. A short mast pulls less on its bracket in the wind than a
long one.

The simplest cable entry is none: put the board in a box at the antenna, on
solar. Does a cable go in? Use an opening that is already there, such as a
roof duct. Let the cable hang in a loop below the entry, so water drips off
outside. Seal every outdoor connector.

Read more: [mounting](/guides/antenna/#mounting).

## Do I have to do something about lightning and earthing? {#lightning-and-earthing}

An antenna on a roof is a target, so yes: think about it before you mount
one. The rules for earthing a mast differ per country. An electrician or a
lightning protection installer knows the ones that apply to you.

A gas discharge arrestor in the cable sends a surge to earth. It protects
the radio, and it needs a real earth connection to do so. Does your building
have lightning protection? Let its installer connect the mast.

A node on solar, with no cable into the building, gives a surge no path
inside.

Read more: [mounting](/guides/antenna/#mounting).

## How do I get permission for a high spot, and is there a sample letter? {#permission-for-a-spot}

Ask the owner of the building, and bring something to read. The page [A repeater on your building](/guides/host-a-repeater/) is written for them. It says what goes up, what it asks of the building, how strong the radio signal is and what can go wrong.

The same page has an example agreement for the 2 of you. It settles who may
come by, who pays for damage and how the repeater comes off again. Copy it,
fill it in and sign 2 copies. It is an example and not legal advice.

Read more: [the agreement](/guides/host-a-repeater/#agreement).

## Is this allowed without a licence, with this power and antenna? {#licence-needed}

Yes, within limits. The European presets sit in the band 869.40 to 869.65
MHz. In the EU, the UK, Switzerland and Norway that band is open without a
licence. The limits are 500 mW radiated power (e.r.p.) and a 10% duty cycle,
and the radio must be CE marked. That follows ERC Recommendation 70-03,
checked on 2 October 2026.

The power limit counts what leaves the antenna. Transmit power plus antenna
gain, minus cable loss, minus 2.15, must stay at or below 27 dBm. A 22 dBm
board with a 5 dBi antenna stays within it. A board with an extra amplifier
can go over it.

Read more: [legal limits](/repeater-guide/#legal).
