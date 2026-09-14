#!/usr/bin/env bash
set -uo pipefail
cd "$(dirname "$0")"

SCAD="flatpak run --env=QT_QPA_PLATFORM=xcb org.openscad.OpenSCAD//beta"
MODE="${1:-ergogen}"

usage() {
  echo "usage: $0 [ergogen|top|bottom|cases]"
  echo "  ergogen  yaml only (default)"
  echo "  top      ergogen + left top"
  echo "  bottom   ergogen + left bottom"
  echo "  cases    ergogen + left top + left bottom"
  exit 1
}

case "$MODE" in
  ergogen|top|bottom|cases) ;;
  -h|--help) usage ;;
  *) usage ;;
esac

while true; do
  inotifywait -e close_write config.yaml || true
  ergogen . || continue

  [ "$MODE" = "ergogen" ] && continue

  if [ "$MODE" = "top" ] || [ "$MODE" = "cases" ]; then
    npx --yes @jscad/cli@1 output/cases/top.jscad -of stla -o cases/top_left_raw.stl || continue
    $SCAD --backend=Manifold -D side=\"left\" -o cases/top_left.stl openscad/top.scad || true
  fi

  if [ "$MODE" = "bottom" ] || [ "$MODE" = "cases" ]; then
    npx --yes @jscad/cli@1 output/cases/bottom.jscad -of stla -o cases/bottom_left_raw.stl || continue
    $SCAD --backend=Manifold -D side=\"left\" -o cases/bottom_left.stl openscad/bottom.scad || true
  fi

  rm -f cases/top_left_raw.stl cases/bottom_left_raw.stl
done