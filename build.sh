#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

SCAD="flatpak run --env=QT_QPA_PLATFORM=xcb org.openscad.OpenSCAD//beta"

ergogen .

npx --yes @jscad/cli@1 output/cases/top.jscad -of stla -o cases/top_left_raw.stl
npx --yes @jscad/cli@1 output/cases/bottom.jscad -of stla -o cases/bottom_left_raw.stl

$SCAD --backend=Manifold -D side=\"left\"  -o cases/top_left.stl    openscad/top.scad
$SCAD --backend=Manifold -D side=\"left\"  -o cases/bottom_left.stl openscad/bottom.scad
$SCAD --backend=Manifold -D side=\"right\" -o cases/top_right.stl   openscad/top.scad
$SCAD --backend=Manifold -D side=\"right\" -o cases/bottom_right.stl openscad/bottom.scad

rm -f cases/top_left_raw.stl cases/bottom_left_raw.stl