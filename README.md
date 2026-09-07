# oso-keyboard

A functional beast over a minimal beauty. Column stagger and splay kept aggressive on purpose — not flattened to make the outline prettier. Rather extra keys for the odd case than find they are missing when you would like to have them.

- Split ergo
- 4×6+1 and a 5-key thumb arc per half
- Choc v1 hotswap only
- ZMK (wireless) and QMK / Vial (wired) on the same PCB
- 5-pin header: nice!view or I2C OLED
- E-Switch JS5208 5-way (Adafruit 4697 cap)

## Parts

Both builds:

- 2× PCB (left + right)
- 2× FR4 switch plate
- 2× FR4 MCU cover
- 2× 3D-printed bottom
- 60× Kailh Choc v1 (PG1350)
- 60× Choc-spaced 1u caps
- 60× Kailh Choc v1 hotswap sockets
- 60× 1N4148W SOD-123
- 2× MCU, Pro Micro footprint
- 4× 12-pin 2.54 mm female headers
- 2× E-Switch JS5208
- 2× Adafruit 4697 cap
- 2× reset (SKHLLCA010 or equivalent)
- M2 standoffs and screws

Wireless:

- 2× nice!nano v2 or SuperMini nRF
- 2× power switch (MSK12C02 class)
- 2× LiPo 301230
- 1× Seeed XIAO BLE dongle
- 2× bottoms with power-switch slot

Wired:

- 2× RP2040 Pro Micro
- 2× PJ-320A
- 1× TRRS cable
- 2× bottoms with TRRS opening

## Source

Layout generated with Ergogen 4.2.1. PCB edited in KiCad 10. Footprints from [ceoloide/ergogen-footprints](https://github.com/ceoloide/ergogen-footprints).

## License

See `LICENSE`.