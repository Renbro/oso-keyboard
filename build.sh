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
    -o "cases/${variant}/top_${side}.stl" \
    openscad/top.scad
}

scad_bottom() {
  local variant="$1" side="$2"
  $SCAD --backend=Manifold \
    -D variant=\""$variant"\" -D side=\""$side"\" \
    -o "cases/${variant}/bottom_${side}.stl" \
    openscad/bottom.scad
}

build_top() {
  local variant="$1"
  local sides="${2:-left}"
  mkdir -p "cases/${variant}"
  jscad "output/cases/top_${variant}.jscad" "cases/${variant}/top_left_raw.stl"
  scad_top "$variant" left
  if [ "$sides" = "both" ]; then
    scad_top "$variant" right
  fi
}

build_bottom() {
  local variant="$1"
  local sides="${2:-left}"
  mkdir -p "cases/${variant}"
  jscad "output/cases/bottom_${variant}.jscad" "cases/${variant}/bottom_left_raw.stl"
  scad_bottom "$variant" left
  if [ "$sides" = "both" ]; then
    scad_bottom "$variant" right
  fi
}

cleanup_raw() {
  rm -f cases/*/top_left_raw.stl cases/*/bottom_left_raw.stl
}

case "$MODE" in
  all)
    for variant in both wireless wired; do
      build_top "$variant" both
      build_bottom "$variant" both
    done
    ;;
  top)
    build_top both left
    ;;
  bottom)
    build_bottom both left
    ;;
  cases)
    build_top both left
    build_bottom both left
    ;;
  *)
    echo "usage: $0 [all|ergogen|top|bottom|cases]"
    echo "  all       every variant, left and right (default)"
    echo "  ergogen   yaml only"
    echo "  top       left both top"
    echo "  bottom    left both bottom"
    echo "  cases     left both top + bottom"
    exit 1
    ;;
esac

cleanup_raw
