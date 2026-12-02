#!/usr/bin/env bash
# Build the Vial (QMK) firmware for both halves and both keymaps, and put the
# UF2 files in firmware/VIAL. It only compiles; flashing is done by hand.
#
# Each half gets its own file because handedness (EE_HANDS) is written into
# the UF2, so either half can be the master.
#
# Usage: scripts/firmware/build-vial.sh [path/to/vial-qmk]
# Default vial-qmk path: ../vial-qmk next to this repo, or $VIAL_QMK.

set -euo pipefail

repo="$(cd "$(dirname "$0")/../.." && pwd)"
vial_qmk="${1:-${VIAL_QMK:-$repo/../vial-qmk}}"
vial_qmk="$(cd "$vial_qmk" && pwd)"
out="$repo/firmware/VIAL"
version="1.0.1"

# keymap in vial-qmk : folder in firmware/VIAL
builds=("vial:default" "renbro:renbro")

cd "$vial_qmk"
for build in "${builds[@]}"; do
    keymap="${build%%:*}"
    folder="${build##*:}"
    mkdir -p "$out/$folder"
    for side in left right; do
        flag="INIT_EE_HANDS_${side^^}=yes"
        echo "==> oso:$keymap ($side)"
        qmk compile -kb oso -km "$keymap" -e "$flag" -j "$(nproc)"
        cp "oso_$keymap.uf2" "$out/$folder/oso_${keymap}_${version}_${side}.uf2"
    done
done

echo
echo "Done:"
ls -l "$out"/*/*.uf2
