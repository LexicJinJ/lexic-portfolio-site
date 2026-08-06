#!/bin/bash
cd "$(dirname "$0")"
PORT=8000
python3 -m http.server "$PORT" >/tmp/lexic-character-v2.log 2>&1 &
sleep 1
open "http://localhost:$PORT/"
wait
