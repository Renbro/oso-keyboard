# Wrist rests

With `wrist_rest` set in a case's `config.json`, the bottom gets magnet tubes
on its south side, and the build makes `wrist_rest_anchor.stl`. The anchor
holds onto those tubes with magnets, and a holder for your wrist rest is
joined to its other end.

## The anchor

The anchor is the same for both halves. Its magnet tubes sit symmetrically on
either side of the middle column, in the same place on the left and the right
half. So whatever you join to it only has to be mirrored for the other side.

`wrist_rest` sets the anchor's length, so how far the wrist rest sits from the
case. See [Case settings](../cases/README.md#extras). The minimum is 20.

## Kensington holders

The holders I use are for the Kensington ErgoSoft wrist rest, with a 37 mm
anchor already joined on. Both are Bambu Studio projects:

- [kensington_ergo_straight_37mm.3mf](kensington_ergo_straight_37mm.3mf): the
  anchor in the middle of the holder. It's the same for both halves, so print
  it twice.
- [kensington_ergo_offset_37mm.3mf](kensington_ergo_offset_37mm.3mf): the
  anchor 20 mm off the middle. Mirror it for the other half.

The holder's source is
[base/kensington_ergo_wrist_rest.scad](base/kensington_ergo_wrist_rest.scad).
Its sizes are at the top of the file, so you can adjust it for a similar
wrist rest.

## Your own holder

You can make a holder for any wrist rest, and it doesn't take much design
skill. I'd have an LLM write it in OpenSCAD, like the Kensington one. With
Claude Code and Opus that's easily done. Give it:

- the outline of your wrist rest's base, with a little clearance and a low
  wall around it
- a 3 mm floor, like the bottom case
- pockets for the rubber feet: 9 mm across and 1 mm deep, for 8 mm feet, the
  same as in the case

Then join it to the anchor in the slicer:

1. Drag the holder and `wrist_rest_anchor.stl` into Bambu Studio at once, and
   load them as a single object with multiple parts.
2. Move the anchor so its end overlaps the holder's edge a little. They print
   as one piece.
3. For the other half, mirror it left to right (along X in Bambu Studio).
