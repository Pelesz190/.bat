#!/bin/sh
# Undo the East Wing client-cue suppression and put the server back to client-drawn mode.
# Run both lines together — the halves must match or every enemy is drawn twice.
set -e
cd "$(dirname "$0")"
cp src/client/content/localhost/p/cbp/LevelsJC.swf.bak-20260724-034823 src/client/content/localhost/p/cbp/LevelsJC.swf
echo "LevelsJC.swf restored from backup."
echo "Now start the server with: EAST_WING_SERVER_DRAWN_ENEMIES=0 npm run dev:multiplayer"
