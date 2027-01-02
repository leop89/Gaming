#!/bin/sh
# Six pictures of each named track, joined into one sheet: sh test/tour.sh frost canyon
for t in "$@"; do PAGE=test/place.js node tools/look.mjs shots/t-$t.png "{\"track\":\"$t\",\"s\":150}" "{\"track\":\"$t\",\"s\":330}" "{\"track\":\"$t\",\"f\":0.42}" "{\"track\":\"$t\",\"lip\":-34}" "{\"track\":\"$t\",\"f\":0.86}" "{\"track\":\"$t\",\"sky\":1}" 2>&1 | grep -v "GPU stall\|404\|agent-proxy\|^- \|^If a\|^Allowed\|^Use the"; python3 tools/sheet.py shots/sheet-$t.jpg 2 shots/t-$t-?.png; done
