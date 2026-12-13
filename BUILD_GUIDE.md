# Build guide

A lot of this is standard keyboard soldering. If you haven't done that before,
watch [this video](https://www.youtube.com/watch?v=LSkLXStKdT4) first: it
explains it far better than I can. The board in the video is reversible and
takes both Choc and MX switches. The Oso takes only Choc, and its PCBs aren't
reversible: every part has one spot on one side. That's more limiting, but
also simpler and more straightforward. As long as each part goes on the right
side, not much can go wrong. The microcontroller, for example, can still end
up on the wrong side.

The parts are listed in the [README](README.md#parts).

## PCB

### Back

The diodes and the Choc hotswap sockets go on the back. The silkscreen shows
each socket's round and square side and which way each diode goes. Line them
up with it.

On the right half, take extra care with the diodes of the two utility
buttons. They point the other way from every other diode on that board.

### Front

These go on the front:

- the JST socket and the power switch (wireless)
- the two utility buttons
- the 5-way switch
- the reset button
- the TRRS jack (wired)

Each only fits one way, except the utility buttons. They fit either way round,
and both work.

### Battery (wireless)

There are two places to connect the battery:

- **The JST socket on the front**, by the battery section. This is the main
  one.
- **Two solder holes near the microcontroller**, for soldering the battery's
  wires straight on, if you don't want to use the battery section.

Check the battery's polarity against the + and − on the silkscreen. Not every
battery's plug is wired the same way.

The PCB also has a JST footprint on the back and four screw holes that nothing
uses yet. See [Extra info](#extra-info).

Socketing the microcontroller is standard too, and so is soldering the
display's header pins. Like in the video, the microcontroller goes upside
down, with its chip facing the PCB. If it has two extra holes at the USB end,
like the nice!nano, leave them empty. They're not used.

## Firmware

Flash both halves once the PCB is done, so you can check that every key,
button and 5-way direction works before you trim anything. This is standard
too: double-tap the reset button, a drive appears, and you copy the `.uf2`
file onto it.

- **Wired (Vial):** [firmware/VIAL](firmware/VIAL). `default` has the default
  keymap and `renbro` has mine, each with a file for the left and the right
  half. A new KB2040 doesn't know the double-tap yet. For its first flash,
  hold its BOOT button while you plug in the USB cable. That's easiest before
  it goes in its socket. Change the keymap with [Vial](https://get.vial.today/).
- **Wireless (ZMK):** [firmware/ZMK](firmware/ZMK). Flash one of the two left
  files, `oso_left-default.uf2` or `oso_left-renbro.uf2`, to the left half and
  `oso_right.uf2` to the right half. The
  [zmk-config README](https://github.com/Renbro/zmk-config) covers the rest:
  Bluetooth, ZMK Studio, and what to do when the halves don't connect.

The firmware's source is public:
[vial-qmk](https://github.com/Renbro/vial-qmk/tree/vial/keyboards/oso)
(`keyboards/oso`, built with `scripts/firmware/build-vial.sh` in this repo)
and [zmk-config](https://github.com/Renbro/zmk-config).

## Trimming

Once everything works, trim what sticks out:

- **On the back:** the legs of the utility buttons, the JST socket and the
  TRRS jack. Unplug the battery before you trim the JST socket's legs, or the
  cutters can short it.
- **On top of the display:** its header pins, as close as you can. They must
  not stick out above the screen.

That's the whole PCB.

## Case

[Models](models/README.md) lists what to print. To see how the parts
fit before you print them, see
[Checking the fit in Bambu Studio](models/cases/README.md#checking-the-fit-in-bambu-studio).

### Heat-set inserts and screws

The case uses M2 heat-set inserts in two kinds of places:

- **Holes in the bottom's floor.** The inserts go straight in. They're exactly
  as tall as the floor is thick.
- **Cylinders.** The insert goes into the cylinder's end.

Pressing an insert in can push up a small ring of plastic around the hole.
Sand it flush, so it doesn't lift the PCB or the part on top.

Every hole with a cone gets a countersunk M2 screw, from the side of the cone.
Per half:

| Insert in | Wired | Wireless | Screwed in from | Screw |
| --- | --- | --- | --- | --- |
| Holes in the bottom's floor | 5 | 4 | the top, through the switch plate | M2 × 6 mm |
| Cylinders in the top, at the MCU cover | 2 | 2 | below, through the bottom | M2 × 8 mm |
| Cylinders in the bottom, at the battery section's north-east and south-west corners | | 2 | the top, through the battery cover | M2 × 8 mm |
| Cylinder in the battery cover, at the JST socket | | 1 | below, through the bottom | M2 × 8 mm |

On the wired build, the fifth hole in the floor is at the JST socket. With no
battery cover, its screw comes through the switch plate instead. Cases without
a battery section, like `wireless_no_battery_section`, follow the wired
column.

### Putting it together

The PCB rests directly on the bottom's floor, completely flat. With the top
on, the top of the switch plate is flush with the low walls. If it isn't,
something is pushing it up. Usually that's a small print imperfection, for
example under the MCU cover, or an insert's ring. Sand it down.

On the wired build, the OLED leaves a small gap under its north side (less so
on the wireless build). I put a bit of double-sided tape under it there, so
the screen sits flush with the case.

### Magnets

For the magnetic case and the wrist rests. They're the trickiest part of the
build. Each hole has a small cone at its mouth to help the magnet in, but I
couldn't overdo it. With more room, a magnet doesn't sit tight anymore,
doesn't line up straight, or goes in too deep. So the holes are tight and only
just deep enough. A printing error can stop a magnet 95% of the way in, and
then you can't get it out anymore without breaking the part. And a hole can
end up too damaged to be happy with, however much you clean it.

What helps:

- Print the wrist rest magnet holes with supports. See
  [Printing](models/README.md#printing).
- Don't force a magnet in. It takes a little push, but no force, which can
  damage the case. As soon as one has a hard time going in, stop and widen the
  hole. Scrape it out with a small Torx bit, and make sure the bottom
  especially is clean. At that point, you'd rather have it a little too wide,
  and resort to glue if the friction fit isn't good enough.

Start with a friction fit, without glue. Press each magnet in together with
its partner, so every pair is the right way round:

1. Stick two magnets together.
2. Press one end of the pair into a hole.
3. Press the matching hole of the other part onto the magnet sticking out.

Then pull the parts apart. Each magnet stays in its own hole. Only the two
magnets of a pair have to match. Which way round each pair goes doesn't
matter.

If a magnet comes out, put it back the same way, with a minuscule bit of glue
in its hole. Together with the friction fit, that holds it just fine. The
holes are 4.4 mm deep for the 4 mm magnets, so there's only 0.4 mm of room
for glue.

## Known imperfections

Two small ones, both in the right half's bottom, hidden and insignificant:

- One heat-set insert borders a hotswap socket pocket. The pocket has room to
  spare, so the insert and the socket don't touch.
- One rubber foot's recess has a small nick into a hotswap socket pocket. The
  rubber foot covers it anyway.

## Extra info

- **Spare JST footprint.** The PCB has a second JST footprint on the back,
  near the thumb cluster. It's unused for now. A tilted case might one day
  leave room for a bigger battery section at the bottom, and then I might
  want it.
- **Extra screw holes.** There are four extra M2 screw holes around the MCU
  island and the 5-way switch, which the case doesn't use. I don't have
  anything specific in mind for them. I just added them to keep my options
  open for the future.
