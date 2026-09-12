# oso-keyboard

A functional beast over a minimal beauty. Column stagger and splay kept aggressive on purpose — not flattened to make the outline prettier. Rather extra keys for the odd case than find they are missing when you would like to have them.

- Split ergo
- 4×6 and a 5-key thumb cluster per half (29 keys per side, 58 total)
- Choc v1 hotswap only
- T5 is a combo footprint: Choc or EC11 / EC12
- ZMK (wireless) and QMK / Vial (wired) on the same PCB
- 5-pin header: nice!view or 0.91" 128×32 SSD1306 I2C OLED
- Low profile: 3 mm floor, 2 mm wall, PCB on the case, cutouts for sockets and battery, recessed SJ-5076 feet

## Sandwich

Top to bottom:

- **FR4 switch plate** — 1.2 mm, keys only. Two hole maps: Choc-T5 or encoder-T5. Flip for the other hand.
- **M2 unthreaded spacer** — 1.0 mm nylon or 1.5 mm brass
- **PCB** — 1.6 mm. Choc sockets and diodes on the **bottom**. Window under the MCU for the 301230. PCB sits on the case.
- **3 mm printed case** — 2 mm wall, cutouts for sockets and the battery, M2 × 3 mm heat-set inserts, recessed SJ-5076 feet.

Plate screws: through plate + spacer + PCB into the insert — **M2 × 8**. Heads sit on the plate, so holes stay outside the keycaps.

MCU cover: 1.6 mm FR4 on 4× female–female standoffs. **M2 × 5** through the cover into the standoff, **M2 × 5** through the PCB into the other end.

MCU sockets: **Mill-Max 315** (or equivalent low-profile). The cell sits in the PCB window, not in the socket gap.

## Parts

### Both builds

- 2× PCB (left + right)
- 2× FR4 switch plate (Choc-T5 or encoder-T5; flip for the other hand)
- 2× FR4 MCU cover (solid, nice!view window, or OLED window)
- 2× 3D-printed bottom
- 58× Kailh Choc v1 hotswap sockets (CPG135001S30) — 2 less if both T5s are EC11 / EC12
- 58× 1N4148W SOD-123 — still 58 if the encoder click is used; 2 less only if you omit T5
- 4× 12-pin Mill-Max 315 (or equivalent) + matching pins
- 2× Alps SKHLLCA010
- M2 × 1.0 mm nylon unthreaded spacers **or** M2 × 1.5 mm brass unthreaded spacers (plate to PCB)
- 14× M2 × 3 mm heat-set inserts
- 14× M2 × 8 mm screws (plate)
- 8× M2 female–female standoffs (4 per cover)
- 16× M2 × 5 mm screws (cover)
- 16–20× 3M SJ-5076 (8.0 × 2.8 mm flat cylinder, black)
- Optional: 2× EC11 / EC12

### Wireless (recommended)

MCU: **nice!nano v2**

Use a **USB dongle**. Halves stay peripherals — better battery and a more stable link than pairing a half to the PC.

- Dongle without screen: **Seeed XIAO BLE** in a **Void** case
- Dongle with screen: still to be decided
- 2× power switch (MSK12C02 class)
- 2× LiPo 301230
- Optional: 2× JST PH 2.0 S2B-PH-K-S — recommended over soldering the leads into those holes
- 2× bottoms with power-switch slot

Cover standoffs:

- No screen on the half: **solid cover**, **10 mm**
- nice!view or 0.91" OLED on the half: **matching window cover**, **10 mm**

### Wired

MCU: **SparkFun Pro Micro**

- 2× PJ-320A
- 1× TRRS cable
- 2× bottoms with TRRS opening

Cover standoffs:

- No screen: **solid cover**, **12 mm**
- nice!view or 0.91" OLED on the half: **matching window cover**, **10 mm**

## Source

Layout generated with Ergogen 4.2.1. PCB edited in KiCad 10. Footprints from [ceoloide/ergogen-footprints](https://github.com/ceoloide/ergogen-footprints).

## License

See `LICENSE`.