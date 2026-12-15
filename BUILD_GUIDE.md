# Build guide

A lot of this is standard keyboard soldering, and [this
video](https://www.youtube.com/watch?v=LSkLXStKdT4) explains it far better
than I can. The board in the video is reversible and takes both Choc and MX
switches. The Oso takes only Choc, and its PCBs aren't reversible: every part
has one spot on one side. That's more limiting, but also simpler and more
straightforward. As long as each part goes on the right side, not much can go
wrong. The microcontroller, for example, can still end up on the wrong side.

The parts are listed in the [README](README.md#parts).

## Ordering the PCBs

I got mine from [JLCPCB](https://jlcpcb.com/), and I can recommend them. The
Gerbers are in [gerbers](gerbers), one zip per half. Uploading a zip on
JLCPCB's site is all it takes. I left every setting at its default.

**The left and the right half are different PCBs.** That's two uploads:
`oso_left-v1.0.1-gerbers.zip` and `oso_right-v1.0.1-gerbers.zip`. The same
zip twice gives two of the same half.

## PCB

### Back

The diodes and the Choc hotswap sockets go on the back. The silkscreen shows
each socket's round and square side and which way each diode goes.

On the right half, the diodes of the two utility buttons need extra care.
They point the other way from every other diode on that board.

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
  wires straight on, without the battery section.

The battery's polarity has to match the + and − on the silkscreen. Not every
battery's plug is wired the same way.

The PCB also has a JST footprint on the back and four screw holes that nothing
uses yet, covered under [Extra info](#extra-info).

Socketing the microcontroller is standard too, and so is soldering the
display's header pins. Like in the video, the microcontroller goes upside
down, with its chip facing the PCB. Two extra holes at the USB end, like on
the nice!nano, stay empty. They're not used.

## Firmware

Both halves get flashed once the PCB is done, so every key, button and 5-way
direction can be checked before anything gets trimmed. This is standard too:
a double-tap on the reset button makes a drive appear, and the `.uf2` file
goes onto it.

- **Wired (Vial):** [firmware/VIAL](firmware/VIAL). `default` has the default
  keymap and `renbro` has mine, each with a file for the left and the right
  half. A new KB2040 doesn't know the double-tap yet. For its first flash,
  its BOOT button has to be held while the USB cable goes in. That's easiest
  before it goes in its socket. The keymap changes with
  [Vial](https://get.vial.today/).
- **Wireless (ZMK):** [firmware/ZMK](firmware/ZMK). One of the two left
  files, `oso_left-default.uf2` or `oso_left-renbro.uf2`, goes on the left
  half and `oso_right.uf2` on the right half. The [zmk-config
  README](https://github.com/Renbro/zmk-config) covers the rest: the [System
  layer](https://github.com/Renbro/zmk-config#bluetooth) for pairing and
  Bluetooth profiles, ZMK Studio, and what to do when the halves don't
  connect.

The firmware's source is public:
[vial-qmk](https://github.com/Renbro/vial-qmk/tree/vial/keyboards/oso)
(`keyboards/oso`, built with `scripts/firmware/build-vial.sh` in this repo)
and [zmk-config](https://github.com/Renbro/zmk-config).

## Trimming

Once everything works, what sticks out gets trimmed:

- **On the back:** the legs of the utility buttons, the JST socket and the
  TRRS jack. The battery has to be unplugged before trimming the JST socket's
  legs, or the cutters can short it.
- **On top of the display:** its header pins, as close as possible. They must
  not stick out above the screen.

That's the whole PCB.

## Case

[Models](models) lists what to print.
[Checking the fit in Bambu Studio](models/cases#checking-the-fit-in-bambu-studio)
shows how the parts fit before printing them.

### Heat-set inserts and screws

The case uses M2 heat-set inserts in two kinds of places:

- **Holes in the bottom's floor.** The inserts go straight in. They're exactly
  as tall as the floor is thick.
- **Cylinders.** The insert goes into the cylinder's end. They're at the MCU
  cover in the top, and with a battery section, at two of its corners in the
  bottom and at the JST socket in the battery cover.

<img src="images/inserts-bottom.jpg" width="32%" alt="The bottom with its inserts in the floor and in the battery section's corners"> <img src="images/inserts-top.jpg" width="32%" alt="The top with its two inserts at the MCU cover"> <img src="images/inserts-battery-cover.jpg" width="32%" alt="The battery cover with its insert at the JST socket">

Every screw is a countersunk M2, and goes in from the side of the hole's
cone. Through the switch plate it's 6 mm, everywhere else 8 mm. The one
exception is the screw from below into the battery cover, at the JST socket:
8 mm probably works, but 10 mm is better.

### Putting it together

The PCB rests directly on the bottom's floor, completely flat. With the top
on, the top of the switch plate is flush with the low walls. If it isn't,
something is pushing it up. Usually that's a small print imperfection, for
example under the MCU cover, or the ring of plastic an insert can push up
around its hole. Sanding it down fixes that.

On the wired build, the OLED leaves a small gap under its north side (less so
on the wireless build). I put a bit of double-sided tape under it there, so
the screen sits flush with the case.

### Magnets

For the magnetic case and the wrist rests. They're the trickiest part of the
build. Each hole has a small cone at its mouth to help the magnet in, but I
couldn't overdo it. With more room, a magnet doesn't sit tight anymore,
doesn't line up straight, or goes in too deep. So the holes are tight and only
just deep enough. A printing error can stop a magnet 95% of the way in, and
then it can't come out anymore without breaking the part. And a hole can end
up too damaged to be happy with, however much it gets cleaned.

What helps:

- Supports in the wrist rest magnet holes, as described under
  [Printing](models#printing).
- No force. A magnet takes a little push, but force can damage the case. As
  soon as one has a hard time going in, it's time to stop and widen the hole:
  scraping it out with a small Torx bit, and especially cleaning the bottom.
  At that point, a little too wide is better, with glue to fall back on if
  the friction fit isn't good enough.

A friction fit, without glue, comes first. A tight hole holds its magnet on
its own, and getting a magnet into one takes some time, which glue doesn't
allow. Glue in a tight hole also gets messy quickly. Each magnet goes in
together with its partner, so every pair is the right way round:

1. Two magnets stick together.
2. One end of the pair goes into a hole.
3. The matching hole of the other part goes onto the magnet sticking out.

Pulling the parts apart then leaves each magnet in its own hole. Only the two
magnets of a pair have to match. Which way round each pair goes doesn't
matter.

If a magnet comes out, its hole is usually a looser one, so it goes back in
easily, even with glue. It goes back the same way, with a minuscule bit of
glue in its hole. Together with the friction fit, that holds it just fine. The
holes are 4.4 mm deep for the 4 mm magnets, so there's only 0.4 mm of room for
glue.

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
