#!/usr/bin/env bash
# Builds the FR-4 switch plates from config.yaml: the STLs, the KiCad boards
# and the Gerbers. Needs the OpenSCAD Flatpak and Podman, which runs KiCad's
# command line tool from its image.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/../.."

NAMES=""
for kind in wireless wired; do
  for without in "" _no_utility_buttons _no_fiveway _no_utility_buttons_no_fiveway; do
    NAMES="$NAMES $kind$without"
  done
done
KICAD="docker.io/kicad/kicad:10.0"
SCAD="flatpak run --env=QT_QPA_PLATFORM=xcb org.openscad.OpenSCAD//beta"
THICKNESS=1.2
LAYERS=F.Cu,B.Cu,F.Mask,B.Mask,F.Silkscreen,B.Silkscreen,Edge.Cuts
WORK=output/switch_plate
BOARDS=pcb/switch_plate
ZIPS=gerbers/FR4SwitchPlate

git submodule update --init footprints/ceoloide
PATH="$PWD/node_modules/.bin:$PATH" ergogen . --output output

rm -rf "$WORK"
mkdir -p "$BOARDS" "$ZIPS"
for name in $NAMES; do
  board="oso_switch_plate_$name"
  mkdir -p "$WORK/$board"
  $SCAD --backend=Manifold -D "name=\"$name\"" -D "plate_h=$THICKNESS" \
    -o "models/switch_plate/switch_plate_$name.stl" scripts/openscad/switch_plate.scad
  sed "s/(thickness 1\.6)/(thickness $THICKNESS)/" \
    "output/pcbs/$board.kicad_pcb" > "$BOARDS/$board.kicad_pcb"
  # KiCad leaves a settings file next to the board, so it gets a copy.
  cp "$BOARDS/$board.kicad_pcb" "$WORK/"
done

podman run --rm --userns=keep-id --security-opt label=disable \
  -v "$PWD:/work" -w /work "$KICAD" sh -ec "
    for name in $NAMES; do
      board=oso_switch_plate_\$name
      kicad-cli pcb export gerbers --layers $LAYERS -o $WORK/\$board/ $WORK/\$board.kicad_pcb
      kicad-cli pcb export drill -o $WORK/\$board/ $WORK/\$board.kicad_pcb
    done"

for name in $NAMES; do
  board="oso_switch_plate_$name"
  zip="$PWD/$ZIPS/$board-gerbers.zip"
  rm -f "$zip"
  (cd "$WORK/$board" && zip -qX "$zip" ./*)
done
