#!/usr/bin/env bash
set -uo pipefail
cd "$(dirname "$0")"

is_part() {
  case "$1" in
    top|bottom) return 0 ;;
    *) return 1 ;;
  esac
}

usage() {
  echo "usage: $0"
  echo "       $0 <folder> [top|bottom]"
  echo "  (no args)  PCB only"
  echo "  folder     PCB + both cases"
  echo "  top        PCB + top"
  echo "  bottom     PCB + bottom"
  echo "examples:"
  echo "  $0"
  echo "  $0 default"
  echo "  $0 default top"
  exit 1
}

if [ "${1:-}" = "-h" ] || [ "${1:-}" = "--help" ]; then
  usage
fi

FOLDER=""
PART=""

if [ $# -eq 0 ]; then
  :
elif [ $# -eq 1 ]; then
  FOLDER="$1"
elif [ $# -eq 2 ]; then
  FOLDER="$1"
  PART="$2"
  if ! is_part "$PART"; then
    usage
  fi
else
  usage
fi

run_watch() {
  if [ -z "$FOLDER" ]; then
    node scripts/js/case.js --watch
  elif [ -n "$PART" ]; then
    node scripts/js/case.js --watch "$FOLDER" "$PART"
  else
    node scripts/js/case.js --watch "$FOLDER"
  fi
}

if [ -n "$FOLDER" ]; then
  node scripts/js/case.js --ensure-watch "$FOLDER"
fi

run_watch || true
while true; do
  if [ -z "$FOLDER" ]; then
    inotifywait -e close_write,moved_to,create,modify config.yaml || true
  else
    inotifywait -e close_write,moved_to,create,modify \
      config.yaml "models/watch/${FOLDER}/config.json" || true
  fi
  run_watch || true
done
