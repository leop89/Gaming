#!/bin/sh
set -e
cd "$(dirname "$0")"
npm test
npm run build
(open dist/beast-wars.html || xdg-open dist/beast-wars.html) 2>/dev/null
