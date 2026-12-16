# Case settings

Every folder in `models/cases/` is one case. Its `config.json` decides what
the case looks like, and the build writes the STLs next to it. A custom case
is a copied folder with a changed `config.json`, built by its name:

```
./models/build.sh my_case
```

A new folder without a `config.json` gets a default one on its first build.
Every setting has to be in the file. If one is missing, the build stops and
names it, with its default. The folders in `watch/` use the same settings.

The settings check that values have the right type and catch a few mistakes,
but not every combination. The STLs are always worth a look before printing.

This is the `wireless` case's `config.json`:

```json
{
  "battery_section": true,
  "power_switch": true,
  "trrs_diameter": null,
  "fiveway": ["left", "right"],
  "utility_buttons": true,
  "battery_section_height": 6,
  "magnetic_case": false,
  "tilt_degrees": 0,
  "wrist_rest": null,
  "mcu_height": 9,
  "usb_cutout_height": 4.5,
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
that also covers the JST socket. It stands above the switch plate (see
`battery_section_height`). Every other wall stops at the top of the switch
plate, except around the MCU cover. Without a battery section, the JST
socket's screw goes down through the switch plate instead.

**`power_switch`** (`true` / `false`)
An opening in the north wall to reach the power switch: 19.8 mm wide on the
outside, narrowing to 10.8 by 7.1 mm at the switch. On the outside it runs
from 0.6 mm above the bottom of the case to 0.6 mm under the top of the
battery section's wall, where the battery cover sits, so a lower
`battery_section_height` brings its top down. Without a battery section it is
as tall as with a 6 mm one, and the plate gets a small housing over the
switch. It and the raised wall beside it follow the opening 1 mm out, over
its top and around its corners, with straight sides. Toward the south, both
of the housing's sides slant in, so it stays clear of the middle column's top
key.

**`trrs_diameter`** (`null` or a number)
`null` means no TRRS jack. Otherwise it is the width of the jack's opening on
the outside of the wall. 8 fits a normal plug. Larger values grow the opening
by the same amount on every side, for plugs with a thicker body. The round
hole around the jack itself stays the same. The minimum is 6.6.

**`fiveway`** (list)
The halves with a JS-5208 five-way switch, which get its hole and pocket:
`["left", "right"]`, `["left"]`, `["right"]` or `[]`.

**`utility_buttons`** (`true` / `false`)
The holes and pin pockets for the four B3F buttons.

## MCU cover

**`mcu_height`** (number)
How far the MCU cover stands above the top of the switch plate. It goes up
when the MCU sits higher, for example on taller sockets or with a battery
under it. The battery section uses the same height unless
`battery_section_height` says otherwise.

**`usb_cutout_height`** (number)
The centre of the USB opening, above the top of the PCB. For a MCU mounted
face down, 3 fits a KB2040 and 4.5 a nice!nano, whose USB port sits closer
to its own board. It goes up along with `mcu_height`. The opening is 8 mm
tall and crosses the seam between the top and the bottom, 3 mm above the
PCB. Above 6.5 it would no longer reach under the seam, so its bottom edge
stays at 2.5 and it grows taller downward instead. It has to be at least
-0.5, and the opening's top has to stay 1 mm under the top of the MCU cover.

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

The right half's window is mirrored automatically.

## Battery section

**`battery_section_height`** (`null` or a number)
How far the battery section stands above the top of the switch plate,
measured like `mcu_height`. `null` puts it level with the MCU cover, and it
can't go higher. Below the lowest it allows, the build stops and names that
value. It has no effect without a battery section. Going too low gives a
warning: the battery cover no longer clears the JST plug, so that's only for
a battery soldered straight to the PCB.

With `magnetic_case`, the closer runs over the battery section, `mcu_height`
minus `battery_section_height` thick in each half. Less than 2 mm gives a
warning, and the build uses `mcu_height` instead.

## Extras

**`magnetic_case`** (`true` / `false`)
Magnets in the tops of the walls, so the two halves close onto each other,
face to face, for carrying. The walls stop at the switch plate, which leaves a
gap, so the build also makes `magnetic_case_closer.stl`, which fills it. The
closer runs from magnet to magnet, all the way round from the magnet
north-west of the MCU cover to the one south of it, and ends in their bosses,
leaving a short gap before the MCU cover. With a battery section, its full
height also ends in the magnet south-west of the battery section. From there
it runs over the battery section, thinner (see `battery_section_height`),
along the section's walls and the north wall over the JST socket, and back to
full height past it. With the battery section level with the MCU cover, the
closer leaves it out and comes in two parts. Without a battery section and
with a power switch, the wall beside the switch's housing stands higher, and
the closer has a cutout of its shape. Every magnet hole is 4.4 mm deep, for
3×4 mm magnets plus room for glue.

To close the case, the 5-way switch cap comes off. It fits inside, beside the
5-way switch or above the battery section.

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
`models/wrist_rest/`. The minimum is 8. See
[Wrist rests](../wrist_rest) for the anchor and making a custom
holder.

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
- `switch_testing_top_plate`: `true` builds only the top plate, thicker and
  without the MCU cover, for trying out the key layout. See
  [switch_test_top](switch_test_top).

## Checking the fit in Bambu Studio

Before printing, a half's parts can go together in Bambu Studio, to see how
they fit:

1. All of the half's STLs go into Bambu Studio at once. It asks whether to
   load these files as a single object with multiple parts: yes.
2. In the Objects list on the left, each part can be selected and moved with
   the Move tool. Only up or down: every part is already in the right place
   along X and Y.
3. The top goes up 4.6 mm, until it is flush with the bottom's low walls, the
   ones that stop at the switch plate. The gap left under it is the room for
   the PCB.

The battery cover goes on top of the battery section's walls, the highest
point of the bottom, and the magnetic case closer on top of the low walls.
This doesn't work with `tilt_degrees`, which tilts the bottom.
