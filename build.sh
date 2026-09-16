#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

SCAD="flatpak run --env=QT_QPA_PLATFORM=xcb org.openscad.OpenSCAD//beta"
MODE="${1:-all}"

ergogen .

# If mode is just ergogen, exit early
[ "$MODE" = "ergogen" ] && exit 0

if [ "$MODE" = "all" ] || [ "$MODE" = "top" ] || [ "$MODE" = "cases" ]; then
  npx --yes @jscad/cli@1 output/cases/top.jscad -of stla -o cases/top_left_raw.stl
  $SCAD --backend=Manifold -D side=\"left\" -o cases/top_left.stl openscad/top.scad
  if [ "$MODE" = "all" ]; then
    $SCAD --backend=Manifold -D side=\"right\" -o cases/top_right.stl openscad/top.scad
  fi
fi

if [ "$MODE" = "all" ] || [ "$MODE" = "bottom" ] || [ "$MODE" = "cases" ]; then
  npx --yes @jscad/cli@1 output/cases/bottom.jscad -of stla -o cases/bottom_left_raw.stl
  $SCAD --backend=Manifold -D side=\"left\" -o cases/bottom_left.stl openscad/bottom.scad
  if [ "$MODE" = "all" ]; then
    $SCAD --backend=Manifold -D side=\"right\" -o cases/bottom_right.stl openscad/bottom.scad
  fi
fi

rm -f cases/top_left_raw.stl cases/bottom_left_raw.stl