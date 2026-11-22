# oso-keyboard

Not a sleek beauty, but a functional beast.

- Wired and wireless split ergo
- Choc v1 hotswap
- 4×6 with 5-key thumb cluster
- Very low profile due to hotswap and bumper cutouts
- 5-way navigation switch
- nice!view / OLED
- 400 mAh battery
- Aggressive splay on every finger
- Aggressive stagger on every column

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
- Ambients Silent switches and MBK keycaps recommended

### Wired

- Pro Micro (like KB2040)
- 2× 0.91" 128×32 SSD1306 OLED
- 2× PJ-320A
- 14× M2×3×3.5 heat-set inserts (3 mm height, 3.5 mm width)
- 10× M2 × 6 mm countersunk screws
- 4× M2 × 8 mm countersunk screws
- 26× 8mm rubber feet (3M SJ-5076 recommended)

### Wireless

- 2× nice!nano
- 2× nice!view
- 2× 602030 LiPo with JST 2.0 Plug
- 2× S2B-PH-K-S
- 2× Alps Alpine SSSS811101 (power switch)
- 18× M2×3×3.5 heat-set inserts (3 mm height, 3.5 mm width)
- 8× M2 × 6 mm countersunk screws
- 10× M2 × 8 mm countersunk screws
- 26× 8mm rubber feet (3M SJ-5076 recommended)

### Magnetic case

- 22× 3×4 mm N52 magnet disks

## 3D printing

- Case STLs in `models/cases/`
- 2× any JS-5208 cap from `models/knob/`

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
