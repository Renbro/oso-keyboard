#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

SCAD="flatpak run --env=QT_QPA_PLATFORM=xcb org.openscad.OpenSCAD//beta"

for part in bottom top cover; do
  $SCAD --backend=Manifold \
    -D part=\""$part"\" \
    -o "${part}_left.stl" \
    print_test.scad
done
