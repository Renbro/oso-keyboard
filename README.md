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

- 2× nice!nano
- 4× BBL-112-T-E Samtec
- 4× 315-43-112-41-003000 Mill-Max
- 2× PJ-320A
- 58× Hotswap sockets (CPG135001S30)
- 58× 1N4148W SOD-123
- 2× 602030 LiPo with JST 2.0 Plug
- 2× S2B-PH-K-S
- 2× Alps Alpine SSSS811101 (power switch)
- 2× Panasonic EVQ-PUC02K (reset)
- 2× E-Switch JS-5208
- 4× [Standard: B3F-4000 Series](https://omronfs.omron.com/en_US/ecb/products/pdf/en-b3f.pdf) (without ground terminal) — 4050 recommended
- 4× 12×12 [B3F-4000 Series cap](https://omronfs.omron.com/en_US/ecb/products/pdf/en-b32.pdf) — B32-13x0 recommended
- 14× M2 × 3 mm heat-set inserts — +4 for wireless
- 14× M2 × 8 mm countersunk screws (DIN 7991, conical head) — +4 for wireless
- 26× 8mm rubber feet (3M SJ-5076 recommended) — +2 for wireless
- 22× 3×4 mm N52 magnet disks for the magnetic case — 7 per half (3 high wall + 4 low wall) and 4 in each closer

I recommend Ambients Silent switches and MBK keycaps.

## 3D printing

- Case STLs in `models/cases/`
- 2× any JS-5208 cap from `models/knob/`

```
./models/build.sh                      # all folders
./models/build.sh wired                # one folder
./models/cases/wired/build.sh          # that folder
./models/cases/wireless_magnetic_case/build.sh
./models/cases/wireless_no_display/build.sh
./watch/watch.sh                       # PCB only
./watch/watch.sh default               # PCB + both cases
./watch/watch.sh default top           # PCB + top
./watch/watch.sh cropped               # PCB + both cases
```

## To do

- Trackpad option
- Tenting bottom case with a 105080 battery pocket at the bottom of the case

## Credits

- [Ergogen](https://github.com/ergogen/ergogen) 4.2.1
- [KiCad](https://github.com/kicad) 8
- [ceoloide Ergogen footprints](https://github.com/ceoloide/ergogen-footprints)
- [TOTEM](https://github.com/GEIGEIGEIST/TOTEM)
- Lots of LLMs

## License

See `LICENSE`.
