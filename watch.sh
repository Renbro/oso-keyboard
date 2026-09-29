#!/usr/bin/env bash
set -uo pipefail
cd "$(dirname "$0")"

MODE="${1:-models}"

usage() {
  echo "usage: $0 [ergogen|top|bottom|models|battery_cover]"
  echo "  models         left unsafe_combined top + bottom + battery cover (default)"
  echo "  top            left unsafe_combined top"
  echo "  bottom         left unsafe_combined bottom"
  echo "  battery_cover  left battery cover"
  echo "  ergogen        yaml only"
  exit 1
}

case "$MODE" in
  ergogen|top|bottom|models|battery_cover) ;;
  -h|--help) usage ;;
  *) usage ;;
esac

while true; do
  inotifywait -e close_write config.yaml || true
  ./build.sh "$MODE" || true
done
