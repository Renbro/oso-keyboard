# Case settings

Every folder in `models/cases/` is one case. Its `config.json` decides what
the case looks like, and the build writes the STLs next to it. To make your
own, copy a folder, change its `config.json` and build it:

```
./models/build.sh my_case
```

A new folder without a `config.json` gets a default one on its first build.
Every setting has to be in the file. If one is missing, the build stops and
names it, with its default. The folders in `watch/` use the same settings.

The settings check that values have the right type and catch a few mistakes,
but not every combination. Always look at the STLs before printing.

This is the `wireless` case's `config.json`:

```json
{
  "battery_section": true,
  "power_switch": true,
  "trrs_diameter": null,
  "fiveway": true,
  "utility_buttons": true,
  "high_wall_height": 6,
  "magnetic_case": null,
  "tilt_degrees": 0,
  "wrist_rest": null,
  "mcu_height": 10,
  "usb_cutout_height": 3,
  "mcu_cut": {
    "dimensions": [26.5, 12],
    "offset": [-1.5, 0],
    "depth": 1.4,
    "pocket": [8.25, 1.5, 5.25, 1.5]
  },
  "sides": ["left", "right"],
  "test": {
    "crop": null,
    "switch_testing_top_plate": false
  }
}
```

All sizes are in mm.

## Parts on the PCB

**`battery_section`** (`true` / `false`)
A walled box for the 802030 battery on the north side of the bottom, with a
screwed-on battery cover (`battery_cover_left.stl`, `battery_cover_right.stl`)
that also covers the JST socket. It also decides the walls: with it, the
north walls between the battery section and the MCU cover are high walls
(see below). Without it, every wall stops at the top of the switch plate,
except around the MCU cover, and the JST socket's screw goes down through the
switch plate instead.

**`power_switch`** (`true` / `false`)
An opening in the north wall to reach the power switch. Without a battery
section, the plate also gets a small housing over the switch.

**`trrs_diameter`** (`null` or a number)
`null` means no TRRS jack. Otherwise it is the width of the jack's opening on
the outside of the wall. 8 fits a normal plug. Larger values grow the opening
by the same amount on every side, for plugs with a thicker body. The round
hole around the jack itself stays the same. The minimum is 6.6.

**`fiveway`** (`true` / `false`)
The hole and pocket for the JS-5208 five-way switch.

**`utility_buttons`** (`true` / `false`)
The holes and pin pockets for the four B3F buttons.

## MCU cover

**`mcu_height`** (number)
How far the MCU cover stands above the top of the switch plate. Raise it when
the MCU sits higher, for example on taller sockets or with a battery under
it. The high walls use the same height unless `high_wall_height` says
otherwise.

**`usb_cutout_height`** (number)
The centre of the USB opening, above the top of the PCB. 3 fits a MCU
mounted face down. Raise it along with `mcu_height`. It has to stay between
-0.5 and 6.5, so the opening still crosses the seam between the top and the
bottom.

**`mcu_cut`** (`null` or an object)
The window in the MCU cover for the display. `null` leaves the cover closed.

- `dimensions`: `[length, width]` of the window. A 0 also leaves the cover
  closed.
- `offset`: `[along length, along width]`, moves the window from its spot
  over the display.
- `depth`: how far the window cuts down from the cover's top. The cover's
  roof is 2.5 thick, so 2.5 goes right through.
- `pocket`: `null`, or `[north, east, south, west]`. Room for the display
  module under the window, reaching that far past the window on each side,
  from the bottom of the window all the way down. With a pocket, a `depth`
  below 2.5 leaves a lip around the screen, like the shipped cases (1.4).

The right half's window is mirrored for you.

## Walls

Only a case with a battery section has high walls: the north walls between
the battery section and the MCU cover, which rise above the switch plate.
All other walls stop at the top of the switch plate.

**`high_wall_height`** (`null` or a number)
Lowers the high walls, measured like `mcu_height`. The battery section
follows them. `null` keeps them at `mcu_height`. The build tells you the
allowed range when you go outside it. It has no effect without a battery
section or with `magnetic_case`. Going too low gives a warning: the battery
cover no longer clears the JST plug, so only do this with the battery
soldered straight to the PCB.

## Extras

**`magnetic_case`** (`null` or an object)
Magnets in the tops of the walls, so the two halves close onto each other,
face to face, for carrying. The low walls leave a gap, so the build also
makes `magnetic_case_closer.stl`, which fills it. The closer runs from magnet
to magnet and ends in the last one on each side, leaving a short gap before
the battery section and the MCU cover. With a battery section, the high walls
meet and the closer only runs along the low walls. Without one, the closer
goes all the way round, from the magnet north-west of the MCU cover to the
one south of it, and the magnets that would sit in the high walls are in the
low walls instead. With a power switch, the wall beside its housing stands
higher, and the closer has a cutout of its shape. The values are the depths
of the magnet holes, for 4 mm magnets plus room for glue:

- `depth_high_wall`: holes in the high walls (only with a battery section)
- `depth_low_wall`: holes in the low walls
- `depth_closer`: holes in the closer

**`tilt_degrees`** (number)
`0` is flat. Otherwise the bottom gets a solid wedge underneath that raises
the inner side of each half by that many degrees. The top and battery cover
don't change. The wedge has wells to reach the screws from below, and the
recesses for the rubber feet move to its underside.

**`wrist_rest`** (`null` or a number)
`null` means no wrist rest. Otherwise the bottom gets magnet tubes on its
south side, and the build makes `wrist_rest_anchor.stl`, which runs from the
case to the wrist rest. The number is the length of that anchor, so how far
the wrist rest sits from the case. 37 fits the wrist rests in
`models/wrist_rest/`. The minimum is 20.

## Output and testing

**`sides`** (list)
Which halves to build: `["left", "right"]`, `["left"]` or `["right"]`.

**`test`** (object)

- `crop`: `null`, or a box `{xmin, xmax, ymin, ymax, zmin, zmax}`. Every part
  is cut down to what is inside it, to test-print a small piece first. The
  battery cover, closer and wrist rest anchor are left out when none of them
  is inside. x and y are the left half's coordinates;
  the right half gets the mirrored piece. `watch/cropped/config.json` has a
  box around the MCU, with z from -2 to 20 to keep the full height.
- `switch_testing_top_plate`: `true` builds only a thicker top plate for
  trying out the key layout. See [switch_test_top](switch_test_top/README.md).
