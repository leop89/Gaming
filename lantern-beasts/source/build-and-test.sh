#!/bin/sh
set -e
cd "$(dirname "$0")"
npm test
npm run build
(open dist/lantern-beasts.html || xdg-open dist/lantern-beasts.html) 2>/dev/null
