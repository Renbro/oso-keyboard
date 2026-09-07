# oso-keyboard

A functional beast over a minimal beauty. Column stagger and splay kept aggressive on purpose — not flattened to make the outline prettier. Rather extra keys for the odd case than find they are missing when you would like to have them.

- Split ergo
- 4×6+1 and a 5-key thumb cluster per half
- Choc v1 hotswap only
- ZMK (wireless) and QMK / Vial (wired) on the same PCB
- 5-pin header: nice!view or 0.91" 128×32 SSD1306 I2C OLED

## Parts

### Both builds

- 2× PCB (left + right)
- 2× FR4 switch plate
- 2× FR4 MCU cover (solid, nice!view window, or OLED window)
- 2× 3D-printed bottom
- 60× Ambients Silent Choc
- 60× Choc-spaced 1u caps
- 60× Kailh Choc v1 hotswap sockets (CPG135001S30)
- 60× 1N4148W SOD-123
- 4× 12-pin 2.54 mm female headers
- 2× reset (SKHLLCA010 or equivalent)
- M2 standoffs + screws

Do not use Mill-Max low-profile sockets. The 301230 will not fit under the MCU.

### Wireless (recommended)

MCU: **nice!nano v2**

Use a **USB dongle**. Halves stay peripherals — better battery and a more stable link than pairing a half to the PC.

- Dongle without screen: **Seeed XIAO BLE** in a **Void** case
- Dongle with screen: still to be decided
- 2× power switch (MSK12C02 class)
- 2× LiPo 301230
- 2× bottoms with power-switch slot

Cover and standoffs:

- No screen on the half: **solid cover**, **10 mm** standoffs
- nice!view or 0.91" OLED on the half: **matching window cover**, **10 mm** standoffs (the screen stacks on the MCU and passes through the window)

### Wired

MCU: **SparkFun Pro Micro**

- 2× PJ-320A
- 1× TRRS cable
- 2× bottoms with TRRS opening

Cover and standoffs:

- No screen: **solid cover**, **12 mm** standoffs (clears the SparkFun USB jack)
- nice!view or 0.91" OLED on the half: **matching window cover**, **10 mm** standoffs

## Source

Layout generated with Ergogen 4.2.1. PCB edited in KiCad 10. Footprints from [ceoloide/ergogen-footprints](https://github.com/ceoloide/ergogen-footprints).

## License

See `LICENSE`.