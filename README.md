# oso-keyboard

A functional beast over a minimal beauty. Column stagger and splay kept aggressive on purpose — not flattened to make the outline prettier. Rather extra keys for the odd case than find they are missing when you would like to have them.

- Split ergo
- 4×6 and a 7-key thumb cluster per half (31 keys per side, 62 total)
- Choc v1 hotswap only
- ZMK (wireless) and QMK / Vial (wired) on the same PCB
- 5-pin header: nice!view or 0.91" 128×32 SSD1306 I2C OLED
- Low profile: 3 mm floor, 2 mm wall, PCB on the case, cutouts for sockets, battery, and 1.5 mm recessed SJ-5076 feet

## Sandwich

Top to bottom:

- **3D-printed top** — monoblock enclosing the switches and MCU.
- **PCB** — 1.6 mm. Choc sockets and diodes on the **bottom**. Window under the MCU for the 301230. PCB sits directly on the case.
- **3D-printed bottom** — 3 mm floor, 2 mm wall, cutouts for sockets and the battery, M2 × 3 mm heat-set inserts, 1.5 mm recessed SJ-5076 feet.

Plate screws: through top + PCB into the insert — **M2 × 8**.
MCU screws: **M2 × 12** (one per side).

MCU sockets: **Mill-Max 315** (or equivalent low-profile). The cell sits in the PCB window, not in the socket gap.

## Parts

### Both builds

- 2× PCB (left + right)
- 2× 3D-printed top
- 2× 3D-printed bottom
- 62× Kailh Choc v1 hotswap sockets (CPG135001S30) — less if using rotary encoders
- 62× 1N4148W SOD-123
- 4× 12-pin Mill-Max 315 (or equivalent) + matching pins
- 2× Alps SKHLLCA010
- 16× M2 × 3 mm heat-set inserts
- 14× M2 × 8 mm screws
- 2× M2 × 12 mm screws
- 24× 3M SJ-5076 (8.0 × 2.8 mm flat cylinder, black)
- Optional: 2× EC11 / EC12

### Wireless (recommended)

MCU: **nice!nano v2**

Use a **USB dongle**. Halves stay peripherals — better battery and a more stable link than pairing a half to the PC.

- Dongle without screen: **Seeed XIAO BLE** in a **Void** case
- Dongle with screen: still to be decided
- 2× power switch (MSK12C02 class)
- 2× LiPo 301230
- Optional: 2× JST PH 2.0 S2B-PH-K-S — recommended over soldering the leads into those holes

### Wired

MCU: **SparkFun Pro Micro**

- 2× PJ-320A
- 1× TRRS cable

## Source

Layout generated with Ergogen 4.2.1. PCB edited in KiCad 8. Footprints from [ceoloide/ergogen-footprints](https://github.com/ceoloide/ergogen-footprints).

## License

See `LICENSE`.