# FR-4 switch plate

For an Oso without a case: only the PCB, with a 1.2 mm FR-4 switch plate
screwed on top.

![The wireless switch plate on the left PCB, before any parts](../../images/fr4-switch-plate.jpg)

The photo shows my 3D-printed test of the `wireless` plate, not the FR-4 one.

**This is for those who specifically don't want to 3D print a case.** With a 3D
printer, the [normal case](../../models/cases) is the one to go for. This plate was a
small step from the case's switch plate, so I added it as an extra option.

The only printed parts left are the two [5-way switch caps](../../models/knob). I couldn't
find ready-made ones, but there are a few ways around printing them:

- A 3D printing service, like JLCPCB's, can print them.
- Something else can replace them. It's basically just something on a stick, so
  many things work.
- The switch also works fine without a cap, it's just not very nice to use.
- A `no_fiveway` version leaves the 5-way switch out.

**I haven't built this version.** I only 3D-printed the plate, to check the
fit. The spacing and the screw length below are calculated, so they're worth
checking before ordering the hardware.

## Versions

| Version | Power switch | Utility buttons | 5-way switch |
| --- | --- | --- | --- |
| `wireless` | open | open | open |
| `wireless_no_utility_buttons` | open | covered | open |
| `wireless_no_fiveway` | open | open | covered |
| `wireless_no_utility_buttons_no_fiveway` | open | covered | covered |
| `wired` | covered | open | open |
| `wired_no_utility_buttons` | covered | covered | open |
| `wired_no_fiveway` | covered | open | covered |
| `wired_no_utility_buttons_no_fiveway` | covered | covered | covered |

- All eight are open over the microcontroller, the display and the TRRS jack.
- What's covered has to stay off the PCB, because there's only 1 mm of room
  under the plate.
- That also goes for the JST socket, which every version covers. On the
  wireless ones, the battery goes under the nice!nano, soldered to the two
  holes there.
- Each plate fits both halves. For the right half, it's flipped over.

## Ordering

Each version has its own zip in this folder. The **PCB thickness has to be set
to 1.2 mm**. The Choc switches clip into 1.2 mm, not into the default 1.6 mm.

The same plates are in [models/switch_plate](../../models/switch_plate) as STLs,
only to be complete. For trying out the layout before ordering, there's the
[switch test top](../../models/cases/switch_test_top).

## Hardware

For both halves together, so half of it at each half's six screw holes:

| Name | Count | Notes |
| --- | --- | --- |
| M2×6 countersunk screw | 12 | No longer than 6 mm |
| M2 nylon washer, 1 mm thick | 12 | At most 5 mm wide |
| M2 nylon nut, 1.6 mm tall | 12 | Fully nylon, not a lock nut |

The screw goes in from the top: plate, washer, PCB, and the nut on the back.

### Height

| Part | Height |
| --- | --- |
| Screw head, above the plate | about 0.5 mm |
| Switch plate | 1.2 mm |
| Washer | 1 mm |
| PCB | 1.6 mm |
| Nut | 1.6 mm |
| **Total** | **about 5.9 mm** |

- **The washer sets the spacing.** With 1 mm between the PCB and the plate,
  the switches sit flat on the plate and all the way down on the PCB.
- **The screw and the nut can't be too long.** Without a case, they stick out
  under the PCB, and only the rubber feet keep them off the table. The 3M
  SJ-5076 feet are 2.8 mm tall. A 6 mm screw ends about 1.7 mm under the PCB,
  just past the nut. An 8 mm screw ends about 3.7 mm under it, and hits the
  table. Lock nuts are often too tall as well.

### Why nylon

I recommend nylon for all the nuts and washers. The nuts physically stick out
at the bottom, with no case around them, so it's better if they don't conduct
and don't scratch the table. The washers sit on tracks in some places. Nylon is
soft, so the screws only need to be tightened gently.

**Only on the wireless versions**, there's one more reason. On the left half,
the battery's + and − tracks run under the nut next to the power switch, on the
back of the PCB. A metal nut there could scratch through the solder mask and
short the battery.

## Building

`./models/switch_plate/build.sh` makes the STLs, the KiCad boards and the
Gerbers from `config.yaml`. On top of the [case requirements](../../models#requirements),
it needs [Podman](https://podman.io/), to run KiCad's command line tool.
