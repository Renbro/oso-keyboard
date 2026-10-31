#!/usr/bin/env bash
set -uo pipefail

SOURCE="${BASH_SOURCE[0]}"
INVOKED_DIR="$(cd "$(dirname "$SOURCE")" && pwd)"

while [ -L "$SOURCE" ]; do
  DIR="$(cd "$(dirname "$SOURCE")" && pwd)"
  LINK="$(readlink "$SOURCE")"
  if [[ "$LINK" == /* ]]; then
    SOURCE="$LINK"
  else
    SOURCE="$DIR/$LINK"
  fi
done

PHYS_DIR="$(cd "$(dirname "$SOURCE")" && pwd)"
REPO="$(cd "$PHYS_DIR/.." && pwd)"
cd "$REPO"

is_part() {
  case "$1" in
    top|bottom) return 0 ;;
    *) return 1 ;;
  esac
}

usage() {
  echo "usage: $0"
  echo "       $0 <folder> [top|bottom]"
  echo "       watch/<folder>/watch.sh [top|bottom]"
  echo "  (no args)  PCB only"
  echo "  folder     PCB + both cases"
  echo "  top        PCB + top"
  echo "  bottom     PCB + bottom"
  echo "  in a watch folder, that folder is used"
  echo "examples:"
  echo "  $0"
  echo "  $0 default"
  echo "  $0 default top"
  echo "  watch/default/watch.sh"
  echo "  watch/cropped/watch.sh top"
  exit 1
}

if [ "${1:-}" = "-h" ] || [ "${1:-}" = "--help" ] || [ "${1:-}" = "help" ]; then
  usage
fi

FOLDER=""
PART=""

if [[ "$(dirname "$INVOKED_DIR")" == "$REPO/watch" ]]; then
  FOLDER="$(basename "$INVOKED_DIR")"
  if [ $# -gt 1 ]; then
    usage
  fi
  if [ $# -eq 1 ]; then
    PART="$1"
    if ! is_part "$PART"; then
      usage
    fi
  fi
elif [ $# -eq 0 ]; then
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
      config.yaml "watch/${FOLDER}/config.json" || true
  fi
  run_watch || true
done
