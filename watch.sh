#!/usr/bin/env bash
set -uo pipefail
cd "$(dirname "$0")"

MODE="${1:-cases}"

usage() {
  echo "usage: $0 [ergogen|top|bottom|cases]"
  echo "  cases    left unsafe_combined top + bottom (default)"
  echo "  top      left unsafe_combined top"
  echo "  bottom   left unsafe_combined bottom"
  echo "  ergogen  yaml only"
  exit 1
}

case "$MODE" in
  ergogen|top|bottom|cases) ;;
  -h|--help) usage ;;
  *) usage ;;
esac

while true; do
  inotifywait -e close_write config.yaml || true
  ./build.sh "$MODE" || true
done