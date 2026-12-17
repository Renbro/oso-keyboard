# Wrist rests

With `wrist_rest` set in a case's `config.json`, the bottom gets magnet tubes
on its south side, and the build makes `wrist_rest_anchor.stl`. The anchor
holds onto those tubes with magnets, and a holder for the wrist rest is
joined to its other end.

## The anchor

The anchor is symmetrical around the middle column, so mirroring it along X
gives exactly the same anchor. That's why a holder joined to it only needs
mirroring along X for the other half.

`wrist_rest` sets the anchor's length, so how far the wrist rest sits from the
case. See [Case settings](../cases#extras). The minimum is 8.

## Kensington holders

The holders I use are for the Kensington ErgoSoft wrist rest, with the anchor
already joined on. [kensington](kensington) has them as Bambu Studio projects,
in different anchor lengths:

- **Straight:** the anchor in the middle of the holder. It's the same for both
  halves, so it prints twice.
- **Offset:** the anchor 20 mm off the middle. The other half is its mirror
  image.

The holder's source is
[kensington_ergo_wrist_rest.scad](kensington/base/kensington_ergo_wrist_rest.scad).
Its sizes are at the top of the file, to adjust it for a similar wrist rest.

## A custom holder

I recommend having an LLM write a holder in OpenSCAD. A couple of photos of the
wrist rest probably give a good result. What it needs:

- the outline of the wrist rest's base, with a little clearance and a low
  wall around it
- a 3 mm floor, like the bottom case
- pockets for the rubber feet: 9 mm across and 1 mm deep, for 8 mm feet

Then the holder and `wrist_rest_anchor.stl` get merged in a slicer, with the
anchor's end overlapping the holder's edge a little.
