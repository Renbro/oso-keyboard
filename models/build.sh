#!/usr/bin/env bash
set -euo pipefail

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

usage() {
  echo "usage: $0 [name]"
  echo "  (no name)  all folders, or this folder when run from models/cases/<name>/"
  echo "  <name>     only that folder"
}

MODE="${1:-}"

if [[ "$INVOKED_DIR" == "$REPO/models/cases/"* ]]; then
  NAME="$(basename "$INVOKED_DIR")"
  case "$MODE" in
    -h|--help|help)
      usage
      exit 0
      ;;
  esac
  exec node scripts/js/case.js "$NAME"
fi

case "$MODE" in
  -h|--help|help)
    usage
    ;;
  "")
    exec node scripts/js/case.js
    ;;
  *)
    exec node scripts/js/case.js "$MODE"
    ;;
esac
