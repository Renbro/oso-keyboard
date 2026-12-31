# Oso keyboard

![Both halves of the wireless Oso](images/wireless-pair.jpg)

- Wired and wireless split ergo
- Choc v1 hotswap
- 4×6 with 5-key thumb cluster
- Extra low profile due to hotswap and bumper cutouts
- 5-way navigation switch
- 2 utility buttons per half
- nice!view / OLED
- 400 mAh battery
- Aggressive splay on every finger
- Aggressive stagger on every column
- [Customizable Ergogen case](models/cases):
  - Magnetic case that closes for carrying
  - Magnetic wrist rests
  - Tenting
  - Battery section, and how tall it stands
  - MCU cover height and display window
  - Openings only for the parts fitted: power switch, TRRS, 5-way, utility buttons
- Alternative FR-4 switch plate

<img src="images/wireless-left.jpg" width="49%" alt="The wireless left half, with the nice!view, the 5-way switch and the battery cover"> <img src="images/wired-pair.jpg" width="49%" alt="Both halves of the wired Oso, with a TRRS cable between them">
<img src="images/wired-left.jpg" width="49%" alt="The wired left half, with the OLED and the 5-way switch"> <img src="images/wrist-rests.jpg" width="49%" alt="The wired Oso with Kensington wrist rests on magnetic anchors">
<img src="images/side-profile.jpg" width="49%" alt="The right half from the side, low profile, with the battery section"> <img src="images/ports-wired.jpg" width="49%" alt="The wired left half from the back, with the TRRS jack and the USB-C port">
<img src="images/ports-wireless.jpg" width="49%" alt="The wireless left half from the back, with the USB-C port and the power switch in the battery section"> <img src="images/reset-opening.jpg" width="49%" alt="The wireless left half from the inner side, with the reset button's opening and the 5-way switch">
<img src="images/pcbs.jpg" width="49%" alt="The left and right PCBs, before soldering"> <img src="images/battery-section.jpg" width="49%" alt="The 400 mAh battery in the battery section, next to the JST socket and the power switch">
<img src="images/magnetic-case-closed.jpg" width="49%" alt="The magnetic case closed, with both halves face to face"> <img src="images/magnetic-case-closer.jpg" width="49%" alt="The magnetic case closer, with its magnets">
<img src="images/fr4-switch-plate.jpg" width="49%" alt="A 3D-printed test of the FR-4 switch plate on the left PCB, without parts">

## Wired versus wireless

There are three ways to build the Oso: wired, wireless, and wireless with a dongle.

### Wired

The cheapest build. It leaves out the battery, its socket and the power switch, and the parts it does use are cheaper: a KB2040 and an OLED instead of a nice!nano and a nice!view. It's a plain USB keyboard, with no latency to speak of. The downside is obvious: wires, one to the computer and one between the halves.

### Wireless

Wireless is a bit more complex. In the standard wireless build, both halves use Bluetooth. The left half is the central: it talks to the computer. The right half is a peripheral: it only talks to the left half.

- **Battery:** the central uses a lot more power than the peripheral, because its radio keeps waking up to listen. The left half runs out first.
- **Latency:** every Bluetooth hop adds 3.75 ms on average. The left half has one hop to the computer, and the right half has two.

**With a dongle**, a third small board plugs into the computer by USB and becomes the central. Both halves are then peripherals, and to the computer the keyboard is just a USB keyboard. The halves can also leave out their screens (see the `wireless_no_display` case), with one screen on the dongle instead.

- **Battery:** both halves use as little power as a peripheral, so the left half lasts as long as the right.
- **Latency:** each half has one Bluetooth hop, to the dongle.
- The keyboard doesn't work without the dongle.
- I don't have firmware for a dongle setup, but any ZMK dongle works. Its firmware build has both halves as peripherals.

**The standard wireless build, without a dongle, can also use USB.** Plug a USB cable into the left half, and that half is a regular USB keyboard with effectively no latency. The left half is the one used for competitive gaming, so that's where latency matters. The right half stays wireless, and there it never really does.

I prefer this, because to me it's the best of both worlds: Bluetooth wireless, and USB with no latency as an option.

| Build | Left half | Right half |
| --- | --- | --- |
| Wired | instant | instant |
| Wireless, over Bluetooth | 3.75 ms | 7.5 ms |
| Wireless with a dongle | 3.75 ms | 3.75 ms |
| Wireless, left half plugged in | instant | 3.75 ms |

This is the average delay each connection adds compared with a wired keyboard, not the total time from key press to screen. The numbers come from ZMK's docs on [split keyboards](https://zmk.dev/docs/features/split-keyboards) and [dongles](https://zmk.dev/docs/hardware-integration/dongle): 3.75 ms per Bluetooth hop, and 7.5 ms at worst. USB counts as instant. Some computers pick a slower Bluetooth connection, which makes the hop to the computer up to twice as slow. That only matters without USB.

## Trying the layout first

The [switch test top](models/cases/switch_test_top) is there to try out the layout: just the top plate, made thicker and without the MCU cover. Printed on its own, with Choc switches pushed in, it's ready to type on, before ordering PCBs or printing a whole case.

## Parts

| Name | Count | Notes |
| --- | --- | --- |
| Samtec BBL-112-T-E | 4 | For socketing the microcontroller |
| Mill-Max 315-43-112-41-003000 | 4 | For socketing the microcontroller |
| Kailh CPG135001S30 | 58 | Choc v1 hotswap sockets |
| 1N4148W | 58 | SOD-123 diodes |
| Panasonic EVQ-PUC02K | 2 | Reset buttons |
| E-Switch JS-5208 | 2 | 5-way switches |
| [Omron B3F-4000 series](https://omronfs.omron.com/en_US/ecb/products/pdf/en-b3f.pdf) | 4 | Utility buttons, without ground terminal. B3F-4050 recommended. |
| [Omron B32 cap](https://omronfs.omron.com/en_US/ecb/products/pdf/en-b32.pdf) | 4 | 12×12, for the utility buttons |

### Wireless

| Name | Count | Notes |
| --- | --- | --- |
| nice!nano | 2 | |
| nice!view | 2 | |
| 802030 LiPo battery | 2 | With a JST 2.0 plug |
| JST S2B-PH-K-S | 2 | Battery sockets |
| Alps Alpine SSSS811101 | 2 | Power switches |
| M2×3×3.5 heat-set insert | 18 | 3 mm tall, 3.5 mm wide |
| M2×6 countersunk screw | 8 | |
| M2×8 countersunk screw | 8 | |
| M2×10 countersunk screw | 2 | For the battery cover at the JST socket |
| 8 mm rubber feet | 26 | 3M SJ-5076 recommended |

### Wired

| Name | Count | Notes |
| --- | --- | --- |
| Pro Micro | 2 | I use the KB2040 |
| 0.91" 128×32 SSD1306 OLED | 2 | |
| Samtec CES-105-01-L-S | 2 | Display header sockets |
| PJ-320A | 2 | TRRS jacks |
| M2×3×3.5 heat-set insert | 14 | 3 mm tall, 3.5 mm wide |
| M2×6 countersunk screw | 10 | |
| M2×8 countersunk screw | 4 | |
| 8 mm rubber feet | 26 | 3M SJ-5076 recommended |

### Magnets

| Name | Count | Notes |
| --- | --- | --- |
| 3×4 mm N52 magnet disk | 32 | For the magnetic case (optional) |
| 3×4 mm N52 magnet disk | 24 | For the wrist rests (optional) |

A heads-up: most of the build is pretty easy, but the magnets are the exception. They can be tricky. The magnetic wrist rests are one of my favorite features, though. Given how tricky they are, a part will likely need a reprint, and plenty of spare magnets come in handy too. The [build guide](BUILD_GUIDE.md#magnets) covers how to handle them.

## Build guide

The [build guide](BUILD_GUIDE.md) covers soldering the PCB, flashing, and putting the case together. Its [Firmware](BUILD_GUIDE.md#firmware) section has the firmware files, and links to their source: my Vial and ZMK repos.

## Printed parts

- The case
- 2× a 5-way switch cap
- Optional: wrist rests

[Models](models) has what to print, and how the cases are generated, for making a custom one.

There's also an extra option for those who specifically don't want to 3D print a case: only the PCB with an [FR-4 switch plate](gerbers/FR4SwitchPlate) on top. I haven't built it myself, and with a 3D printer, the normal case is the one to go for.

## Designer notes

I used a [TOTEM](https://github.com/GEIGEIGEIST/TOTEM) for about two years, with Miryoku and Colemak-DH. I loved it and got pretty good on it, but it still caused too much friction. At work I kept hunting for special keys, and in games I missed a bunch of buttons. I built complex layers to make up for that. A display would have been nice to give feedback on what was actually going on.

So I wanted a split keyboard with more keys, so it would surely cover all my needs. The way I see it, extra keys don't hurt much: a mostly 5×3-style layout always works on a 6×4 board, but not the other way round. I also wanted aggressive column stagger and finger splay, and I couldn't find that. A short stint with the Calico came closest, but it has no case and no display. So I decided to just make my own.

I didn't really look at other keyboards. The goal was the ideal functional keyboard for me, one that hits the sweet spot on the keys and ergonomics I want. I chose that over a minimal, sleek design. I also considered things like trackpads, but in the end I decided to just keep it a keyboard.

I considered dropping the fifth thumb key, but it turned out surprisingly useful. So I stayed true to function over form and kept the full arc of five. Between the MCU and the thumb cluster there was still some space, and I weighed what to put there. I settled on a 5-way switch. It's compact and low profile, and works as five extra keys at worst, or as a D-pad for directional input. Two utility buttons fill the rest of the space.

I went a bit bananas on how much of the case is configurable. Partly for myself, but also to give back to the community, since that's how I got to use the TOTEM and the Calico.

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

For questions, or just to talk about the Oso, there's a [project thread](https://discord.com/channels/714176584269168732/1582423549069758749) for it on [Absolem Club](http://discord.ergogen.xyz), the Ergogen Discord server.

## License

See `LICENSE`.
