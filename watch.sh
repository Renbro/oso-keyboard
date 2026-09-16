#!/usr/bin/env bash
set -uo pipefail
cd "$(dirname "$0")"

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
  ./build.sh "$MODE" || true
done