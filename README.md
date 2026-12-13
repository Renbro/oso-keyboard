# Oso keyboard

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
- [Customizable case](models/cases/README.md):
  - Magnetic case that closes for carrying
  - Magnetic wrist rests
  - Tenting
  - Battery section, and how tall it stands
  - MCU cover height and display window
  - Openings for the parts you use: power switch, TRRS, 5-way, utility buttons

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
| Wireless, over Bluetooth | about 3.75 ms | about 7.5 ms |
| Wireless with a dongle | about 5 ms | about 5 ms |
| Wireless, left half plugged in | instant | about 5 ms |

These are averages added by the connection, from ZMK's docs on [split keyboards](https://zmk.dev/docs/features/split-keyboards) and [dongles](https://zmk.dev/docs/hardware-integration/dongle): about 3.75 ms per Bluetooth hop (7.5 ms at worst) and about 1 ms per USB hop. Some computers pick a slower Bluetooth connection, which makes the hop to the computer up to twice as slow. That only matters without USB.

## Parts

- 4× BBL-112-T-E Samtec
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
- 2× CES-105-01-L-S Samtec (display header socket)
- 2× PJ-320A
- 14× M2×3×3.5 heat-set inserts (3 mm height, 3.5 mm width)
- 10× M2 × 6 mm countersunk screws
- 4× M2 × 8 mm countersunk screws
- 26× 8mm rubber feet (3M SJ-5076 recommended)

### Magnets

For the magnetic case and the wrist rests, both optional:

- 32× 3×4 mm N52 magnet disks for the magnetic case
- 24× 3×4 mm N52 magnet disks for the wrist rests

A heads-up: most of the build is pretty easy, but the magnets are the exception. They can be tricky. The magnetic wrist rests are one of my favorite features, though. Given how tricky they are, you'll likely mess up a part and need to reprint it, so get plenty of spare magnets too. See the [build guide](BUILD_GUIDE.md#magnets) for how to handle them.

## Build guide

The [build guide](BUILD_GUIDE.md) covers soldering the PCB, flashing, and putting the case together. Its [Firmware](BUILD_GUIDE.md#firmware) section has the firmware files, and links to their source: my Vial and ZMK repos.

## Printed parts

- The case
- 2× a 5-way switch cap
- Optional: wrist rests

[Models](models/README.md) has what to print, and how the cases are generated so you can make your own.

## Designer notes

I used a [TOTEM](https://github.com/GEIGEIGEIST/TOTEM) for about two years, with Miryoku and Colemak-DH. I loved it and got pretty good on it, but it still caused too much friction. At work I kept hunting for special keys, and in games I missed a bunch of buttons. I built complex layers to make up for that, and a display would have been nice, to give me some feedback on what was actually going on.

So I wanted a split keyboard with more keys, for a more standard layout. The way I see it, extra keys don't hurt much: you can always use a mostly 5×3-style layout on a 6×4 board, but not the other way round. I also wanted aggressive column stagger and finger splay, and I couldn't find that. A short stint with the Calico came closest, but it has no case and no display. So I decided to just make my own.

I considered dropping the fifth thumb key, but it turned out surprisingly useful, and in the end I stayed true to function over form and kept the full arc of five. There was a gap left, and I didn't want regular keys there. So I added a 5-way switch, which works like the D-pad on a game controller: directions, but also five keys in one, comfortably reached past the thumb keys. Two utility buttons fill the rest of the space.

I went a bit bananas on how much of the case you can configure. Partly for myself, but also to give back to the community, since that's how I got to use the TOTEM and the Calico.

I didn't really look at other keyboards. The goal was the most functional keyboard I could make, not a minimal or sleek one: a strong, traditional keyboard, more or less.

## Credits

- [Ergogen](https://github.com/ergogen/ergogen) 4.2.1
- [KiCad](https://www.kicad.org/) 8
- [OpenSCAD](https://openscad.org/)
- [JSCAD](https://openjscad.xyz/)
- [ceoloide Ergogen footprints](https://github.com/ceoloide/ergogen-footprints)
- [SnapEDA](https://www.snapeda.com/), for the B3F-4050 and JS-5208 land patterns
- [TOTEM](https://github.com/GEIGEIGEIST/TOTEM)
- [QMK](https://qmk.fm/)
- [Vial](https://get.vial.today/)
- [ZMK](https://zmk.dev/)
- [Claude](https://claude.ai/)
- [Claude Code](https://claude.com/claude-code)
- [Cursor](https://cursor.com/)
- [Gemini](https://gemini.google.com/)
- [Grok](https://grok.com/)

## Get in touch

For questions, or if you just want to talk about the Oso, send me a message on Discord. You can find me in [Absolem Club](http://discord.ergogen.xyz), the Ergogen Discord server. I'm quiet there, but feel free to message me directly.

## License

See `LICENSE`.
