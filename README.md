# oso-keyboard

A functional beast over a minimal beauty. Column stagger and splay kept aggressive on purpose — not flattened to make the outline prettier. Rather extra keys for the odd case than find they are missing when you would like to have them.

- Split ergo
- 4×6 and a 7-key thumb cluster per half (31 keys per side, 62 total)
- Choc v1 hotswap
- One combo footprint: Choc or EC11 / EC12
- ZMK (wireless) and QMK / Vial (wired) on the same PCB
- 5-pin header: nice!view or 0.91" 128×32 I2C OLED
- Printed monoblock top + bottom, PCB on the case floor

## Parts

**Both**

- 2× PCB
- 62× Kailh Choc v1 hotswap sockets (CPG135001S30)
- 62× 1N4148W SOD-123
- 4× 12-pin 2.54 mm female headers
- 2× Alps SKHLLCA010
- 16× M2 × 3 mm heat-set inserts
- 16× M2 × 8 mm screws
- 20× 3M SJ-5076
- Optional: 2× EC11 / EC12

**Wireless** — nice!nano v2. Use a USB dongle (Seeed XIAO BLE in a Void case). Halves stay peripherals.

- 2× power switch (MSK12C02 class)
- 2× LiPo 301230 (under the MCU)
- Optional: 2× JST PH 2.0 S2B-PH-K-S

**Wired** — SparkFun Pro Micro

- 2× PJ-320A
- 1× TRRS cable

## Source

Ergogen 4.2.1, KiCad 8, [ceoloide/ergogen-footprints](https://github.com/ceoloide/ergogen-footprints).

## License

See `LICENSE`.