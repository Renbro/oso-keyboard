# oso-keyboard

Split ergo, 30 keys per half. Column stagger, pinky drop, splay, extra
middle-column key, 5-key thumb cluster. Kailh Choc v1, hotswap, MBK or
other Choc-spaced caps.

Same PCB for a wireless or wired build.
- Wireless: ZMK on nice!nano / SuperMini nRF, Seeed XIAO BLE dongle
- Wired: QMK / Vial on an RP2040 Pro Micro

Optional 5-pin header for a nice!view, or a 4-pin I2C OLED (leave CS open).
The screen can also live on the dongle.

## Parts (per keyboard)

| Part | Qty | Notes |
| --- | --- | --- |
| PCB left + right | 2 | Not reversible |
| FR4 switch plate | 2 | Switch cutouts only |
| FR4 MCU cover | 2 | Solid or display window |
| 3D-printed bottom | 2 | Wired (TRRS opening) or wireless (power-switch slot) |
| Kailh Choc v1 (PG1350) | 60 | Pitch `cx`×`cy`, extra spread on some columns |
| Choc-spaced 1u caps | 60 | MBK / CFX / etc. |
| Kailh Choc v1 hotswap | 60 | CPG135001S30 |
| 1N4148W SOD-123 | 60 | |
| MCU | 2 | nice!nano v2 or SuperMini nRF (wireless); RP2040 Pro Micro (wired) |
| 2.54 mm female headers | 4×12 pin | |
| E-Switch JS5208 | 2 | 12.4 mm 5-way SMT |
| Adafruit 4697 cap | 2 | Fits JS5208 |
| PJ-320A | 2 | Wired only |
| TRRS cable | 1 | Wired only |
| Reset | 2 | SMD side tact (SKHLLCA010 or equivalent) |
| Power switch | 2 | SMD slide (MSK12C02 class), wireless only |
| LiPo 301230 | 2 | 3×12×30 mm, 110 mAh, under the MCU |
| M2 standoffs + screws | 3 per side | |

## Source

Layout generated with Ergogen 4.2.1. PCB edited in KiCad 10. Footprints
from [ceoloide/ergogen-footprints](https://github.com/ceoloide/ergogen-footprints).

## License

See `LICENSE`.