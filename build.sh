#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

SCAD="flatpak run --env=QT_QPA_PLATFORM=xcb org.openscad.OpenSCAD//beta"
MODE="${1:-all}"

ergogen .
rm -f output/cases/top.jscad output/cases/bottom.jscad

[ "$MODE" = "ergogen" ] && exit 0

jscad() {
  local src="$1" dst="$2"
  npx --yes @jscad/cli@1 "$src" -of stla -o "$dst"
}

scad_top() {
  local variant="$1" side="$2"
  $SCAD --backend=Manifold \
    -D variant=\""$variant"\" -D side=\""$side"\" \
    -o "models/${variant}/top_${side}.stl" \
    openscad/top.scad
}

scad_bottom() {
  local variant="$1" side="$2"
  $SCAD --backend=Manifold \
    -D variant=\""$variant"\" -D side=\""$side"\" \
    -o "models/${variant}/bottom_${side}.stl" \
    openscad/bottom.scad
}

scad_battery_cover() {
  local side="$1"
  $SCAD --backend=Manifold \
    -D side=\""$side"\" \
    -o "models/battery_cover/cover_${side}.stl" \
    openscad/battery.scad
}

build_top() {
  local variant="$1"
  local sides="${2:-left}"
  mkdir -p "models/${variant}"
  jscad "output/cases/top_${variant}.jscad" "models/${variant}/top_left_raw.stl"
  scad_top "$variant" left
  if [ "$sides" = "both" ]; then
    scad_top "$variant" right
  fi
}

build_bottom() {
  local variant="$1"
  local sides="${2:-left}"
  mkdir -p "models/${variant}"
  jscad "output/cases/bottom_${variant}.jscad" "models/${variant}/bottom_left_raw.stl"
  scad_bottom "$variant" left
  if [ "$sides" = "both" ]; then
    scad_bottom "$variant" right
  fi
}

build_battery_cover() {
  local sides="${1:-left}"
  mkdir -p models/battery_cover
  jscad "output/cases/battery_cover.jscad" "models/battery_cover/cover_left_raw.stl"
  scad_battery_cover left
  if [ "$sides" = "both" ]; then
    scad_battery_cover right
  fi
}

cleanup_raw() {
  rm -f models/*/top_left_raw.stl models/*/bottom_left_raw.stl models/battery_cover/cover_left_raw.stl
}

case "$MODE" in
  all)
    for variant in unsafe_combined wireless wired; do
      build_top "$variant" both
      build_bottom "$variant" both
    done
    build_battery_cover both
    ;;
  top)
    build_top unsafe_combined left
    ;;
  bottom)
    build_bottom unsafe_combined left
    ;;
  models)
    build_top unsafe_combined left
    build_bottom unsafe_combined left
    build_battery_cover left
    ;;
  battery_cover)
    build_battery_cover left
    ;;
  *)
    echo "usage: $0 [all|ergogen|top|bottom|models|battery_cover]"
    echo "  all            every variant, left and right (default)"
    echo "  ergogen        yaml only"
    echo "  top            left unsafe_combined top"
    echo "  bottom         left unsafe_combined bottom"
    echo "  models         left unsafe_combined top + bottom + battery cover"
    echo "  battery_cover  left battery cover"
    exit 1
    ;;
esac

cleanup_raw
