# oso-keyboard

Not a sleek beauty, but a functional beast.

- Wired and wireless split ergo
- Choc v1 hotswap
- 4×6 with 5-key thumb cluster
- Extra low profile due to hotswap and bumper cutouts
- 5-way navigation switch
- nice!view / OLED
- 400 mAh battery
- Aggressive splay on every finger
- Aggressive stagger on every column

## Wired versus wireless

There are three ways to build the Oso: wired, wireless, and wireless with a dongle.

### Wired

The cheapest build. It leaves out the battery, its socket and the power switch, and the parts it does use are cheaper: a KB2040 and an OLED instead of a nice!nano and a nice!view. It's a plain USB keyboard, with no latency to speak of. The downside is obvious: wires, one to the computer and one between the halves.

### Wireless

Wireless is a bit more complex. In the standard wireless build, both halves use Bluetooth. The left half is the central: it talks to the computer. The right half is a peripheral: it only talks to the left half.

- **Battery:** the central uses a lot more power than the peripheral, because its radio keeps waking up to listen. The left half runs out first.
- **Latency:** every Bluetooth hop adds about 3.75 ms on average. The left half has one hop to the computer, and the right half has two.

**With a dongle**, a third small board plugs into the computer by USB and becomes the central. Both halves are then peripherals, and to the computer the keyboard is just a USB keyboard. The halves can also leave out their screens (see the `wireless_no_display` case), with one screen on the dongle instead.

- **Battery:** both halves use as little power as a peripheral, so the left half lasts as long as the right.
- **Latency:** each half has one Bluetooth hop to the dongle, plus about 1 ms for USB.
- The keyboard doesn't work without the dongle.

**I still prefer no dongle.** You can plug a USB cable into the left half, and that half is then a regular USB keyboard, with effectively no latency. It charges while you use it, too. The left half is usually the one used for gaming, where latency might matter. On the right half it never really does. So you get the best of both worlds, almost.

| Build | Left half | Right half |
| --- | --- | --- |
| Wired | about 1 ms | about 1 ms |
| Wireless, over Bluetooth | about 3.75 ms | about 7.5 ms |
| Wireless with a dongle | about 5 ms | about 5 ms |
| Wireless, left half plugged in | about 1 ms | about 5 ms |

These are averages added by the connection, from ZMK's docs on [split keyboards](https://zmk.dev/docs/features/split-keyboards) and [dongles](https://zmk.dev/docs/hardware-integration/dongle): about 3.75 ms per Bluetooth hop (7.5 ms at worst) and about 1 ms per USB hop. Some computers pick a slower Bluetooth connection, which makes the hop to the computer up to twice as slow. That only matters without USB.

## Parts

- 4× BBL-112-T-E Samtec
- 2× CES-105-01-L-S Samtec (display header socket)
- 4× 315-43-112-41-003000 Mill-Max
- 58× Hotswap sockets (CPG135001S30)
- 58× 1N4148W SOD-123
- 2× Panasonic EVQ-PUC02K (reset)
- 2× E-Switch JS-5208
- 4× [Standard: B3F-4000 Series](https://omronfs.omron.com/en_US/ecb/products/pdf/en-b3f.pdf) (without ground terminal) — 4050 recommended
- 4× 12×12 [B3F-4000 Series cap](https://omronfs.omron.com/en_US/ecb/products/pdf/en-b32.pdf)

### Wireless

- 2× nice!nano
- 2× nice!view
- 2× 802030 LiPo with JST 2.0 Plug
- 2× S2B-PH-K-S
- 2× Alps Alpine SSSS811101 (power switch)
- 18× M2×3×3.5 heat-set inserts (3 mm height, 3.5 mm width)
- 8× M2 × 6 mm countersunk screws
- 10× M2 × 8 mm countersunk screws
- 26× 8mm rubber feet (3M SJ-5076 recommended)

### Wired

- 2× Pro Micro (I use KB2040)
- 2× 0.91" 128×32 SSD1306 OLED
- 2× PJ-320A
- 14× M2×3×3.5 heat-set inserts (3 mm height, 3.5 mm width)
- 10× M2 × 6 mm countersunk screws
- 4× M2 × 8 mm countersunk screws
- 26× 8mm rubber feet (3M SJ-5076 recommended)

### Magnetic case

- 32× 3×4 mm N52 magnet disks

## Build guide

The [build guide](BUILD_GUIDE.md) covers soldering the PCB, flashing, and putting the case together.

## 3D printing

- Case STLs in `models/cases/`
- 2× any JS-5208 cap from `models/knob/`
- Optional: wrist rests from `models/wrist_rest/`
- Optional: magnetic case closer, `magnetic_case_closer.stl` in `models/cases/wireless_magnetic_case/` or `models/cases/wired_magnetic_case/` (the wireless one also runs over the battery section)

The case is generated from `config.yaml`, so you can change it and make your own. Each folder in `models/cases/` is one case, set up by its `config.json`. [Case settings](models/cases/README.md) explains every setting.

### Requirements

- [Node.js](https://nodejs.org/), then `npm install` in this folder. That installs [Ergogen](https://github.com/ergogen/ergogen) 4.2.1. The first build also downloads the JSCAD CLI through `npx`.
- The [OpenSCAD](https://openscad.org/) development snapshot, for its Manifold backend. The scripts run the Flatpak from Flathub's beta channel:

  ```
  flatpak remote-add --user --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo
  flatpak remote-add --user --if-not-exists flathub-beta https://flathub.org/beta-repo/flathub-beta.flatpakrepo
  flatpak install --user flathub-beta org.openscad.OpenSCAD//beta
  ```

- `inotifywait`, from inotify-tools, only for watch.

[KiCad](https://github.com/kicad) 8 is only needed to change the PCB itself.

### Build and watch

- **build** writes the STLs into `models/cases/`, for all case folders or just one.
- **watch** is for designing. It regenerates the PCB, and optionally a case from a `watch/` folder, every time you save `config.yaml`, so you can keep a viewer open and see changes right away.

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

## Credits

- [Ergogen](https://github.com/ergogen/ergogen) 4.2.1
- [KiCad](https://github.com/kicad) 8
- [ceoloide Ergogen footprints](https://github.com/ceoloide/ergogen-footprints)
- [TOTEM](https://github.com/GEIGEIGEIST/TOTEM)
- Lots of LLMs

## License

See `LICENSE`.
