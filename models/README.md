# Models

Everything to 3D print for the Oso.

## What to print

- **The case:** the STLs from one folder in `cases/`, one folder per case. A magnetic case also has its `magnetic_case_closer.stl` (the wireless one also runs over the battery section).
- **2× a 5-way switch cap** from `knob/`. [5-way switch caps](knob/README.md) says which one I use, and how to make a custom one.
- **Optional: wrist rests** from `wrist_rest/`. [Wrist rests](wrist_rest/README.md) explains the anchor and how to make a holder for another wrist rest.

[Checking the fit in Bambu Studio](cases/README.md#checking-the-fit-in-bambu-studio) shows how a case's parts fit before printing them.

## Printing

Where a part needs supports, they're painted on with the support painting tool, with a manual support type. I use Bambu Studio, but any slicer with support painting works. With auto supports, the slicer also fills places that should stay open, like the closer's magnet holes.

- **Top:** only the MCU cover needs supports. The painting tool's fill option works well for it. The rest, like the clips for the Choc switches, prints fine without.
- **Bottom:** nothing needs supports, apart from the wrist rest magnet holes below. The pockets for the rubber feet print fine without.
- **Battery cover:** upside down, of course.
- **Magnetic case closer:** with a battery section, the part that runs over it needs supports underneath.
- **Wrist rest magnet holes,** in the bottom's tubes and in the anchor: a little support is probably for the best. Painting the inside of each hole, with "On overhangs only" ticked, does the job. The holes are tight, so any imperfection makes the magnets really hard to get in. The heads-up under [Magnets](../README.md#magnets) is worth a read before going for the magnets at all.

## Generating the cases

The cases are generated entirely by Ergogen and the scripts in `scripts/`, with no manual post-processing. They're pre-built in `cases/`, and the same tool versions give the same cases. Everything starts from `config.yaml` in the repo's root. Each folder in `cases/` is one case, set up by its `config.json`. [Case settings](cases/README.md) explains every setting, and how to make a custom case.

### Requirements

- [Node.js](https://nodejs.org/), then `npm install` in the repo's root. That installs [Ergogen](https://github.com/ergogen/ergogen) 4.2.1. The first build also downloads the JSCAD CLI through `npx`.
- The [OpenSCAD](https://openscad.org/) development snapshot, for its Manifold backend. The scripts run the Flatpak from Flathub's beta channel:

  ```
  flatpak remote-add --user --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo
  flatpak remote-add --user --if-not-exists flathub-beta https://flathub.org/beta-repo/flathub-beta.flatpakrepo
  flatpak install --user flathub-beta org.openscad.OpenSCAD//beta
  ```

- `inotifywait`, from inotify-tools, only for watch.

### Build and watch

These run from the repo's root.

- **build** writes the STLs into `models/cases/`, for all case folders or just one.
- **watch** is for designing. It regenerates the PCB, and optionally a case from a `watch/` folder, every time `config.yaml` is saved, so a viewer kept open shows changes right away.

```
./models/build.sh                      # all folders
./models/build.sh wired                # one folder
./models/cases/wired/build.sh          # that folder

./watch/watch.sh                       # PCB only
./watch/watch.sh default               # PCB + both cases
./watch/watch.sh default top           # PCB + top
./watch/default/watch.sh               # that folder
./watch/cropped/watch.sh               # that folder
./watch/default/watch.sh top           # that folder, top only
```
