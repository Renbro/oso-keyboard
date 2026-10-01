#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

MODE="${1:-}"

case "$MODE" in
  -h|--help|help)
    echo "usage: $0 [name]"
    echo "  (no name)  all folders"
    echo "  <name>     only that folder"
    ;;
  "")
    node scripts/js/case.js
    ;;
  *)
    node scripts/js/case.js "$MODE"
    ;;
esac
