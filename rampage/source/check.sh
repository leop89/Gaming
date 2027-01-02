#!/bin/bash
# One click: build the game, then press every button, play it by finger and by robot, and run it in two browser engines.
cd "$(dirname "$0")"; set -e
bash build3.sh >/dev/null; cp game3/CREDITS.txt dist3/; mkdir -p /tmp/cap/phone
echo "== every button ==";        python3 tools/buttons.py
echo "== phone, by finger ==";    python3 tools/phone.py | tail -3
echo "== feet stay planted ==";   python3 tools/feet.py
echo "== Safari's engine ==";     LIBGL_ALWAYS_SOFTWARE=1 WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS=1 xvfb-run -a /usr/bin/python3.12 tools/webkit.py /tmp/webkit.png 2>/dev/null | grep RESULT
echo "== automatic games ==";     python3 tools/games.py "${1:-12}" 60
